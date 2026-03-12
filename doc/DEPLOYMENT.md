# MoneyFlow Backend – Deployment & HTTPS

## Production API access (HTTPS-only)

- **Vercel**: All deployments are served over HTTPS. Do not disable TLS.
- **Custom domains**: Use Vercel’s SSL (automatic). Ensure `VERCEL_URL` / production URL is used only over `https://`.
- **Client**: Configure the mobile app `API_BASE_URL` to use `https://` in production (e.g. `https://your-api.vercel.app`). Do not use `http://` for production API calls.
- **Redirect HTTP → HTTPS**: Vercel handles this by default for `*.vercel.app` and custom domains.

## Environment variables (Vercel dashboard)

Set in Project → Settings → Environment Variables:

| Variable        | Description                    | Example / notes                          |
|----------------|--------------------------------|------------------------------------------|
| `DATABASE_URL` | Neon PostgreSQL connection URL | From Neon dashboard, use serverless URL  |
| `JWT_SECRET`   | Secret for signing JWTs        | Long random string; rotate in production |
| `UPLOAD_DIR`   | (Optional) File upload path    | Default: `backend/uploads`               |

## Neon connection

- Use the **connection string** from Neon (Postgres) for the branch you deploy.
- Prefer **serverless driver** / HTTP when using `@neondatabase/serverless` with Vercel serverless functions.
- For multiple environments (e.g. staging/production), use different Neon branches or projects and set `DATABASE_URL` per Vercel environment.
