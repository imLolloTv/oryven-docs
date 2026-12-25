# REST API & API Keys

Oryven exposes a versioned REST API under `/api/v1` with a live OpenAPI 3.1 specification served directly from your running instance:

```text
GET /api/v1/openapi.json
```

Health & readiness endpoints are served at the root:

- `GET /health`
- `GET /ready`

## Authentication & Token Types

Oryven distinguishes between **three** authentication mechanisms:

| Mechanism | Prefix / Header | Purpose |
| --- | --- | --- |
| **Session Cookie** | `oryven_session` (`HttpOnly`) | Browser / PWA interactive sessions. |
| **Personal API Key** | `ory_pat_…` (`Authorization: Bearer …` or `?token=…` on ICS feeds) | User-scoped automation, calendar subscriptions, and scripts. Created in **Settings → API Keys & Apps** with explicit colon-delimited scopes (e.g. `library:read`, `calendar:read`). |
| **Plugin Scoped Token** | `oryven_plg_…` | Issued internally to an activated plugin after admin permission approval; revoked on deactivation/uninstall. |

## API Route Groups

| Group | Base Path | Description |
| --- | --- | --- |
| **Bootstrap & Auth** | `/api/v1/bootstrap/*`, `/api/v1/auth/*` | One-time setup token bootstrap, local login/register, OIDC login/callback, sessions. |
| **Users & API Keys** | `/api/v1/users/me/*`, `/api/v1/admin/users/*`, `/api/v1/admin/locale` | Profile, custom avatar upload, locale & privacy settings, terms acceptance, personal API keys, admin user/invite & default locale management. |
| **Catalog & Discover** | `/api/v1/discover/*`, `/api/v1/catalog/*`, `/api/v1/movies/*`, `/api/v1/tv/*`, `/api/v1/anime/*` | Unified TMDB/AniList search, movie/TV/anime details, season/episode sync, and TV season/episode ignores. |
| **Library & Activity** | `/api/v1/library/*`, `/api/v1/activity/*`, `/api/v1/watches/*` | Personal tracking, localized title search, ratings, notes, append-only watch history, batch watches, playback progress. |
| **Collections** | `/api/v1/collections/*` | Private, friends, public/community, and collaborative collections with viewer/editor roles. |
| **Calendar & Reminders** | `/api/v1/calendar` | In-app release schedule (with date-range validation and ignored/watched filtering) and personal reminders (subscribable `.ics` feeds are provided exclusively by `oryven-plugin-ics-calendar` at `/api/v1/p/oryven-plugin-ics-calendar/feed.ics`). |
| **Statistics & Export** | `/api/v1/statistics/*`, `/api/v1/export/*` | Heatmaps, streaks, viewing goals, portable JSON export & idempotent restore (including activity, ignores, and playback progress). |
| **Community & Moderation** | `/api/v1/community/*`, `/api/v1/moderation/*` | Public/protected profiles, follow/friends/block/mute, reviews, comments, reactions, reports & self-service appeals. |
| **Notifications & Push** | `/api/v1/notifications/*`, `/api/v1/email/*` | Real-time in-app social notifications inbox, Web Push VAPID subscriptions, preferences, admin SMTP/relay. |
| **Realtime WebSocket** | `/api/v1/realtime/ws`, `/api/v1/realtime/status` | Live event push to connected browser tabs (with `adminOnly` replay buffer enforcement). |
| **Plugins, i18n & Imports** | `/api/v1/plugins/*`, `/api/v1/admin/plugins/*`, `/api/v1/p/:pluginId/*`, `/api/v1/i18n/packs/*`, `/api/v1/imports/*` | Plugin registry (`sdkVersion: "0.2.0"`), UI extensions, data-only language packs, GitHub OAuth/PAT, update checks, namespaced custom plugin routes, and import jobs. |
| **Updates & Audit Logs** | `/api/v1/admin/updates/*`, `/api/v1/admin/logs/*` | Core GitHub release checks, changelog cache, webhook update trigger, and searchable audit logs. |
