# Architecture & PostgreSQL RLS

Oryven is architected as a **TypeScript Modular Monolith** powered by:

- **Runtime**: [Bun](https://bun.sh/)
- **Backend API**: [Hono](https://hono.dev/) + `@hono/zod-openapi`
- **Database**: PostgreSQL 18 + [Drizzle ORM](https://orm.drizzle.team/)
- **Frontend**: React 19 + Vite + Tailwind CSS v4 + `@oryven/ui`

## Monorepo Layout

```text
apps/
  api/        # Hono + OpenAPI REST server
  web/        # React PWA frontend
  worker/     # Background jobs, reminders & scheduled tasks
packages/
  shared/     # Shared Zod schemas, DTOs, and domain helpers
  database/   # Drizzle schema, migrations, and RLS helpers
  api-client/ # Typed API client
  ui/         # Shared Oryven dark-cinema design system components
  config/     # Env parsing & structured logger with secret redaction
  plugin-sdk/ # Manifest validation & plugin types
```

## PostgreSQL Row-Level Security (RLS)

All user-owned tables (`library_entries`, `watch_activities`, `collections`, `user_api_keys`, `notifications`, `user_push_subscriptions`, etc.) enforce **Row-Level Security (`FORCE ROW LEVEL SECURITY`)** using the restricted `oryven_app` database role.

Every authenticated request executes inside `withUserContext(db, userId, tx => ...)` which sets `SET LOCAL app.current_user_id = '<uuid>'`, guaranteeing at the database engine level that one user can never read or modify another user's private records.
