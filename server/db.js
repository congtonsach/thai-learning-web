import bcrypt from 'bcryptjs';
import { Pool } from 'pg';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const usePostgres = Boolean(process.env.DATABASE_URL);
let pool;
let sqliteDb;
let initPromise;

const sqliteSchema = `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT,
    provider TEXT NOT NULL DEFAULT 'email',
    membership TEXT NOT NULL DEFAULT 'free' CHECK (membership IN ('free', 'vip')),
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
`;

const postgresSchema = `
  CREATE TABLE IF NOT EXISTS public.users (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT,
    provider TEXT NOT NULL DEFAULT 'email',
    membership TEXT NOT NULL DEFAULT 'free' CHECK (membership IN ('free', 'vip')),
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
`;

async function getSqliteDb() {
  if (sqliteDb) return sqliteDb;

  const { default: Database } = await import('better-sqlite3');
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const dataDir = path.join(__dirname, '..', 'data');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  sqliteDb = new Database(path.join(dataDir, 'thai_learning.sqlite'));
  sqliteDb.pragma('journal_mode = WAL');
  sqliteDb.pragma('foreign_keys = ON');
  sqliteDb.exec(sqliteSchema);
  return sqliteDb;
}

function getPool() {
  if (pool) return pool;

  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false }
  });
  return pool;
}

export async function initDb() {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    if (usePostgres) {
      await getPool().query(postgresSchema);
    } else {
      await getSqliteDb();
    }
    await seedAdminUser();
  })();

  return initPromise;
}

export function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    provider: user.provider,
    membership: user.membership,
    role: user.role,
    createdAt: user.created_at,
    updatedAt: user.updated_at
  };
}

async function getOne(sql, params = []) {
  await initDb();
  if (usePostgres) {
    const result = await getPool().query(sql, params);
    return result.rows[0] || null;
  }
  const db = await getSqliteDb();
  return db.prepare(sql.replace(/\$(\d+)/g, '?')).get(...params) || null;
}

async function getMany(sql, params = []) {
  await initDb();
  if (usePostgres) {
    const result = await getPool().query(sql, params);
    return result.rows;
  }
  const db = await getSqliteDb();
  return db.prepare(sql.replace(/\$(\d+)/g, '?')).all(...params);
}

async function run(sql, params = []) {
  await initDb();
  if (usePostgres) {
    return getPool().query(sql, params);
  }
  const db = await getSqliteDb();
  return db.prepare(sql.replace(/\$(\d+)/g, '?')).run(...params);
}

export async function findUserById(id) {
  return getOne('SELECT * FROM users WHERE id = $1', [id]);
}

export async function findUserByEmail(email) {
  return getOne('SELECT * FROM users WHERE email = $1', [email]);
}

export async function createEmailUser({ name, email, passwordHash }) {
  if (usePostgres) {
    const result = await getPool().query(`
      INSERT INTO users (name, email, password_hash, provider, membership, role)
      VALUES ($1, $2, $3, 'email', 'free', 'user')
      RETURNING *
    `, [name, email, passwordHash]);
    return result.rows[0];
  }

  const result = await run(`
    INSERT INTO users (name, email, password_hash, provider, membership, role)
    VALUES ($1, $2, $3, 'email', 'free', 'user')
  `, [name, email, passwordHash]);
  return findUserById(result.lastInsertRowid);
}

export async function createGoogleUser({ name, email }) {
  if (usePostgres) {
    const result = await getPool().query(`
      INSERT INTO users (name, email, provider, membership, role)
      VALUES ($1, $2, 'google', 'free', 'user')
      RETURNING *
    `, [name, email]);
    return result.rows[0];
  }

  const result = await run(`
    INSERT INTO users (name, email, provider, membership, role)
    VALUES ($1, $2, 'google', 'free', 'user')
  `, [name, email]);
  return findUserById(result.lastInsertRowid);
}

export async function listUsers() {
  return getMany(`
    SELECT id, name, email, provider, membership, role, created_at, updated_at
    FROM users
    ORDER BY created_at DESC
  `);
}

export async function updateUserMembership(userId, membership) {
  if (usePostgres) {
    const result = await getPool().query(`
      UPDATE users
      SET membership = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `, [membership, userId]);
    return result.rows[0] || null;
  }

  const result = await run(`
    UPDATE users
    SET membership = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
  `, [membership, userId]);
  return result.changes ? findUserById(userId) : null;
}

export async function updateUserRole(userId, role) {
  if (usePostgres) {
    const result = await getPool().query(`
      UPDATE users
      SET role = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `, [role, userId]);
    return result.rows[0] || null;
  }

  const result = await run(`
    UPDATE users
    SET role = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
  `, [role, userId]);
  return result.changes ? findUserById(userId) : null;
}

export async function seedAdminUser() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@thai.local').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123456';
  let existing;

  if (usePostgres) {
    const existingResult = await getPool().query('SELECT id FROM users WHERE email = $1', [adminEmail]);
    existing = existingResult.rows[0];
  } else {
    const db = await getSqliteDb();
    existing = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  }

  if (existing) return;

  const passwordHash = bcrypt.hashSync(adminPassword, 12);

  if (usePostgres) {
    await getPool().query(`
      INSERT INTO users (name, email, password_hash, provider, membership, role)
      VALUES ($1, $2, $3, 'email', 'vip', 'admin')
    `, ['Admin', adminEmail, passwordHash]);
    return;
  }

  const db = await getSqliteDb();
  db.prepare(`
    INSERT INTO users (name, email, password_hash, provider, membership, role)
    VALUES (?, ?, ?, 'email', 'vip', 'admin')
  `).run('Admin', adminEmail, passwordHash);
}
