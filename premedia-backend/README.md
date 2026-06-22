# PRE MEDIA Backend

Node.js + Fastify + Prisma + PostgreSQL API for PRE MEDIA 未來序.

## Quick start

```bash
npm run db:up          # Docker PostgreSQL on port 5433
cp .env.example .env
npm install
cd admin && npm install && cd ..
npx prisma migrate deploy
npm run db:seed
npm run build:admin    # build admin panel
npm run dev            # API + admin at /admin
```

- API: http://localhost:3000
- Admin: http://localhost:3000/admin
- Admin dev (hot reload): `npm run dev:admin` → http://localhost:5174/admin

## Database

Docker Postgres uses **host port 5433** (local Homebrew Postgres often uses 5432).

```
DATABASE_URL="postgresql://premedia:premedia@127.0.0.1:5433/premedia"
```

## Default admin

- Email: `admin@premedia.local`
- Password: `admin123456`
