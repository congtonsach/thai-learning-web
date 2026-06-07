# Deploy Thai Learning Web with GitHub, Supabase, and Vercel

## 1. Push source code to GitHub

```bash
git init
git add .
git commit -m "Prepare Supabase and Vercel deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## 2. Create Supabase database

1. Create a new project at https://supabase.com.
2. Open `SQL Editor`.
3. Run the SQL in `supabase/schema.sql`.
4. Open `Project Settings -> Database`.
5. Copy the pooled Postgres connection string.

Use the pooled connection string on Vercel because Vercel Functions are serverless.

## 3. Configure Vercel

1. Import the GitHub repository into https://vercel.com.
2. Framework Preset: `Vite`.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Add Environment Variables:

```env
DATABASE_URL=postgresql://postgres.project-ref:password@aws-0-region.pooler.supabase.com:6543/postgres
DATABASE_SSL=true
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_EMAIL=admin@thai.local
ADMIN_PASSWORD=replace-this-password
FREE_LESSON_LIMIT=3
```

Do not add `VITE_API_BASE_URL` when frontend and API are deployed on the same Vercel project. The app calls `/api` by default.

## 4. Local development options

Run frontend only:

```bash
npm run dev
```

Run local API and frontend together:

```bash
npm run dev:full
```

Run API only:

```bash
npm run api
```

If `DATABASE_URL` is not set locally, the API uses SQLite fallback in `data/thai_learning.sqlite`.

## 5. Roles and access

- `free`: can open only the first 3 lessons.
- `vip`: can open all lessons.
- `admin`: can open all lessons and manage user memberships on the home page.

The first admin account is seeded from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
