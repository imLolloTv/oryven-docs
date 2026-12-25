# Architecture & Row-Level Security (RLS)

## Monorepo Structure

Oryven is a Bun + TypeScript monorepo organized into apps and shared packages:

- **`apps/api`**: Hono + Zod OpenAPI REST & WebSocket server, plugin host (`/api/v1/p/:pluginId/*`), global audit middleware, and core update manager.
- **`apps/worker`**: Background processor consuming `event_outbox` and `job_queue` for plugin events, scheduled jobs, and notifications.
- **`apps/web`**: React + Vite + Tailwind CSS PWA served by Nginx (`oryven_web`) with dynamic Docker DNS upstream resolution.
- **`packages/database`**: Drizzle ORM schema, SQL migrations, and PostgreSQL RLS policies.
- **`packages/plugin-sdk`**: Plugin manifest schema, 22 dot-notation permissions (10 sensitive), 18 core event types, 6 UI extension points, declarative UI schema, and TypeScript types (Apache-2.0, `0.2.0`).
- **`packages/create-oryven-plugin`**: CLI scaffolding generator producing valid SDK `0.2.0` plugins.
- **`packages/shared`**, **`packages/config`**, **`packages/api-client`**, **`packages/ui`**: Shared Zod contracts, env validation, typed API client, and design system components.

## Realtime & Outbox Flow

Core mutations write domain records and an `event_outbox` row inside the same PostgreSQL transaction. The WebSocket `realtimeHub` (`/api/v1/realtime/ws`) pushes live invalidations (including playback progress, TV ignores, and social notifications) to connected clients while enforcing `adminOnly` filtering on the replay buffer, and `oryven_worker` dispatches persisted outbox events to subscribed plugins (`eventHandler`) and background jobs.

## PostgreSQL Row-Level Security (18 Enforced Tables)

`oryven_api` and `oryven_worker` connect using the non-superuser `POSTGRES_APP_USER` role. Every user-scoped transaction sets `app.current_user_id`, and PostgreSQL enforces Row-Level Security on **18 personal tables**:

1. `user_media`
2. `user_sessions`
3. `media_activity`
4. `collections`
5. `collection_items`
6. `user_goals`
7. `user_mutes`
8. `import_jobs`
9. `import_errors`
10. `user_api_keys`
11. `notification_channels`
12. `media_reminders`
13. `user_push_subscriptions`
14. `user_notification_preferences`
15. `user_playback_progress`
16. `user_terms_acceptances`
17. `user_notifications`
18. `user_tv_ignores`

Shared catalog tables (movies, TV shows, seasons, episodes) remain globally readable so metadata is cached once per instance rather than duplicated per user. Cross-user collaborative reads/writes (such as collaborative collections) use explicit server-side membership checks before elevating via `withSystemBypassRls`.
