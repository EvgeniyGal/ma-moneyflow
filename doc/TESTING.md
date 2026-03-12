# MoneyFlow – Manual verification checklist

Use this checklist to verify core flows (auth, CRUD, analytics, attachments) before release or after changes.

## Auth

- [ ] **Register**: POST `/auth/register` with valid `email` and `password` (min 8 chars) returns 201.
- [ ] **Register validation**: Invalid email or short password returns 400 with validation details.
- [ ] **Login**: POST `/auth/login` with correct credentials returns 200 and a `token` in the body.
- [ ] **Login failure**: Wrong email or password returns 401 with `invalid_credentials`.
- [ ] **Rate limiting**: Many failed login attempts (e.g. >20 in 15 min) return 429 or rate-limit response.

## Transactions CRUD

- [ ] **List**: GET `/transactions` with valid `Authorization: Bearer <token>` returns 200 and `items` array.
- [ ] **List unauthenticated**: Request without token returns 401.
- [ ] **Create**: POST `/transactions` with valid body (`type`, `amountCents`, `currency`, etc.) and token returns 201.
- [ ] **Create validation**: Invalid `type` or missing required fields return 400.
- [ ] **Update**: PUT `/transactions/:id` with valid body and token returns 200 (ownership enforced when DB wired).
- [ ] **Delete**: DELETE `/transactions/:id` with token returns 204 (ownership enforced when DB wired).

## Analytics

- [ ] **Daily**: GET `/analytics/daily` with valid token returns 200 and expected shape (e.g. `buckets`).
- [ ] **Weekly**: GET `/analytics/weekly` with valid token returns 200.
- [ ] **Monthly**: GET `/analytics/monthly` with valid token returns 200.

## File attachments

- [ ] **Upload**: POST `/files/upload` with multipart file and valid token returns 201 and file metadata.
- [ ] **Download**: GET `/files/:id` with valid token returns file or 501 until implemented.

## Deployment

- [ ] Production API is accessed only over HTTPS.
- [ ] `DATABASE_URL` and `JWT_SECRET` are set in Vercel (or deployment env) and not committed.
