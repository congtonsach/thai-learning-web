import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
  createEmailUser,
  createGoogleUser,
  findUserByEmail,
  findUserById,
  initDb,
  listUsers,
  sanitizeUser,
  updateUserMembership,
  updateUserRole
} from './db.js';

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const FREE_LESSON_LIMIT = Number(process.env.FREE_LESSON_LIMIT || 3);

app.use(cors({
  origin: process.env.WEB_ORIGIN || true,
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

app.use(async (_req, res, next) => {
  try {
    await initDb();
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Khong the khoi tao database.' });
  }
});

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role, membership: user.membership },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

async function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';

  if (!token) {
    return res.status(401).json({ message: 'Chua dang nhap.' });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await findUserById(payload.sub);
    if (!user) return res.status(401).json({ message: 'Tai khoan khong ton tai.' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Phien dang nhap khong hop le.' });
  }
}

function adminRequired(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Can quyen admin.' });
  }
  next();
}

function userResponse(user) {
  return { token: signToken(user), user: sanitizeUser(user), freeLessonLimit: FREE_LESSON_LIMIT };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'thai-learning-api',
    database: process.env.DATABASE_URL ? 'postgres' : 'sqlite'
  });
});

app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!name || !email || password.length < 6) {
    return res.status(400).json({ message: 'Nhap ten, email va mat khau toi thieu 6 ky tu.' });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return res.status(409).json({ message: 'Email nay da co tai khoan. Hay dang nhap.' });
  }

  const passwordHash = bcrypt.hashSync(password, 12);
  const user = await createEmailUser({ name, email, passwordHash });
  res.status(201).json(userResponse(user));
});

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const user = await findUserByEmail(email);

  if (!user || !user.password_hash || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ message: 'Email hoac mat khau khong dung.' });
  }

  res.json(userResponse(user));
});

app.post('/api/auth/google', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const nameFromEmail = email.split('@')[0]?.replace(/[._-]+/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  const name = String(req.body.name || nameFromEmail || 'Google User').trim();

  if (!email || !email.includes('@')) {
    return res.status(400).json({ message: 'Nhap email Google hop le.' });
  }

  let user = await findUserByEmail(email);
  if (!user) {
    user = await createGoogleUser({ name, email });
  }

  res.json(userResponse(user));
});

app.get('/api/auth/me', authRequired, (req, res) => {
  res.json({ user: sanitizeUser(req.user), freeLessonLimit: FREE_LESSON_LIMIT });
});

app.get('/api/admin/users', authRequired, adminRequired, async (_req, res) => {
  const users = await listUsers();
  res.json({ users: users.map(sanitizeUser) });
});

app.patch('/api/admin/users/:id/membership', authRequired, adminRequired, async (req, res) => {
  const userId = Number(req.params.id);
  const membership = String(req.body.membership || '').toLowerCase();

  if (!['free', 'vip'].includes(membership)) {
    return res.status(400).json({ message: 'membership phai la free hoac vip.' });
  }

  const user = await updateUserMembership(userId, membership);
  if (!user) {
    return res.status(404).json({ message: 'Khong tim thay user.' });
  }

  res.json({ user: sanitizeUser(user) });
});

app.patch('/api/admin/users/:id/role', authRequired, adminRequired, async (req, res) => {
  const userId = Number(req.params.id);
  const role = String(req.body.role || '').toLowerCase();

  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ message: 'role phai la user hoac admin.' });
  }

  const user = await updateUserRole(userId, role);
  if (!user) {
    return res.status(404).json({ message: 'Khong tim thay user.' });
  }

  res.json({ user: sanitizeUser(user) });
});

export default app;
