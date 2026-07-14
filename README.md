# PRE MEDIA 未來序

Production site: https://premierbiz.com.tw

## Repository layout

| Directory | Description |
|-----------|-------------|
| `premedia-backend/` | Node.js API (Fastify + Prisma), admin SPA, deploy scripts |
| `future-media-pulse/` | Public frontend (Vite + React) |

## Quick start

### Backend + Admin

```bash
cd premedia-backend
npm run db:up
cp .env.example .env
npm install
cd admin && npm install && cd ..
npx prisma migrate deploy
npm run db:seed   # first time only
npm run build:admin
npm run dev       # API http://localhost:3000, admin /admin
```

### Frontend

```bash
cd future-media-pulse
npm install
npm run dev       # http://localhost:5173
```

## Deploy

```bash
cd premedia-backend
./deploy/deploy.sh
```

Deploy builds the frontend from the sibling `future-media-pulse/` directory inside this monorepo.

See `premedia-backend/README.md` for API details.

> **Workspace note:** Use this monorepo (`Desktop/premedia`) as the single source of truth. Older standalone folders on Desktop were archived as `*.archive`.
