# OCD Self-Help Backend (Express + Mongoose)

Quickstart:

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run:
   ```bash
   npm run dev
   ```
4. Default server: http://localhost:4000

Endpoints:
- `POST /api/auth/register`  { email, password } -> { token, user }
- `POST /api/auth/login`     { email, password } -> { token, user }
- `GET  /api/auth/me`        (protected) -> { user }
- `POST /api/wellness`       (protected) -> create entry
- `GET  /api/wellness`       (protected) -> list entries
- `GET  /api/wellness/:id`   (protected) -> single entry
- `PUT  /api/wellness/:id`   (protected) -> update entry
- `DELETE /api/wellness/:id` (protected) -> delete entry

Notes:
- This project uses JWT auth. Send header `Authorization: Bearer <token>`.
- Passwords are hashed with bcrypt.
- Feel free to split further into controllers/services as needed.
