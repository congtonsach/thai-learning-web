import 'dotenv/config';
import app from './app.js';
import { initDb } from './db.js';

const PORT = Number(process.env.API_PORT || 4000);

await initDb();

app.listen(PORT, () => {
  console.log(`Thai learning API running at http://127.0.0.1:${PORT}`);
  console.log(`Database: ${process.env.DATABASE_URL ? 'Supabase/Postgres' : 'local SQLite fallback'}`);
  console.log(`Default admin: ${process.env.ADMIN_EMAIL || 'admin@thai.local'} / ${process.env.ADMIN_PASSWORD || 'admin123456'}`);
});
