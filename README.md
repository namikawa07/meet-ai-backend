# NestJS + Prisma + PostgreSQL (Docker) Backend

完璧な toB 向け NestJS バックエンドのスターターです。Prisma・JWT 認証・RBAC・Redis キャッシュ・Swagger・Healthcheck を同梱。

## Quick Start

```bash
docker compose up -d
npm ci
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate --name init
npm run seed
npm run start:dev
# Swagger: http://localhost:3000/docs
# Health:  http://localhost:3000/health
```
