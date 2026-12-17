# Azad Khan Fitness — Backend (Gym Management API)

Node.js + Express 5 + MongoDB (Mongoose). Powers the admin panel at `/admin` on the website.

## Run locally

```bash
cd backend
npm install
cp .env.example .env      # then fill in MONGODB_URI and JWT_SECRET
npm run dev               # http://localhost:5000
```

In the website folder, `.env.local` must contain `VITE_API_URL=http://localhost:5000`.
Then run `npm run dev` in the website folder and open http://localhost:5173/admin.

**First signup becomes the owner.** After that, signup is closed unless `ADMIN_SIGNUP_KEY` is set;
the owner can also add admins from Admin → Settings.

Forgot the password? `npm run reset-password -- owner@email.com NewPassword123`

## Environment variables

| Name | Required | Example |
| --- | --- | --- |
| `MONGODB_URI` | yes | `mongodb+srv://user:pass@cluster0.xxx.mongodb.net/azad_khan_fitness` |
| `JWT_SECRET` | yes | 64+ random characters |
| `JWT_EXPIRES_IN` | no | `7d` |
| `ADMIN_SIGNUP_KEY` | no | secret key for extra admins to sign up |
| `CLIENT_ORIGIN` | yes in prod | `https://www.akfitnes.com,https://akfitnes.com` |
| `PORT` | no | `5000` (hosts set this automatically) |
| `NODE_ENV` | prod | `production` |

## Deploy (Render — free)

1. Push the repo to GitHub.
2. Render → **New → Web Service** → pick the repo.
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
3. Add the environment variables above (`NODE_ENV=production`).
4. In MongoDB Atlas → **Network Access**, allow `0.0.0.0/0` (Render has no fixed IP on the free plan).
5. After deploy, open `https://<your-service>.onrender.com/api/health` → should show `"db":"connected"`.
6. On the website host (Vercel/Netlify) set `VITE_API_URL=https://<your-service>.onrender.com` and redeploy.

> Render's free plan sleeps after 15 min idle; the first request after that takes ~30–50 s.

## API

All routes are under `/api`. Admin routes need `Authorization: Bearer <token>`.

| Area | Routes |
| --- | --- |
| Public | `GET /public/plans` · `POST /public/enquiries` |
| Auth | `GET /auth/setup` · `POST /auth/signup` · `POST /auth/login` · `GET/PATCH /auth/me` · `POST /auth/password` · `GET/POST /auth/admins` · `DELETE /auth/admins/:id` (owner) |
| Dashboard | `GET /dashboard` |
| Members | `GET /members?q&status&sort&page` · `POST /members` · `GET/PATCH/DELETE /members/:id` · `POST /members/:id/renew` |
| Payments | `GET /payments?from&to&method&member&page` · `POST /payments` · `DELETE /payments/:id` |
| Plans | `GET /plans` · `POST /plans` · `PATCH/DELETE /plans/:id` |
| Enquiries | `GET /enquiries?status&q&page` · `PATCH/DELETE /enquiries/:id` |
| Health | `GET /api/health` |
