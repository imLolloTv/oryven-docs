# Security Best Practices for Admins

Oryven is designed for self-hosted, multi-user deployments with defense-in-depth defaults.

## PostgreSQL Row-Level Security (RLS)

In plain terms, **RLS** means the PostgreSQL database itself enforces who can read or modify personal rows — not just application code:

- `oryven_migrate` uses the owner role (`POSTGRES_USER`) solely to run schema migrations.
- `oryven_api` and `oryven_worker` connect using the non-superuser role (`POSTGRES_APP_USER`), which **cannot bypass RLS**.
- Every user-scoped database query sets the current user context inside the transaction, isolating **18 personal tables** (`user_media`, `media_activity`, `collections`, `user_sessions`, `user_api_keys`, `user_notifications`, `user_tv_ignores`, `user_terms_acceptances`, etc.).

## Tokens & API Keys

Oryven uses distinct, prefixed, SHA-256-hashed tokens for different purposes:

- **Session cookies** (`oryven_session`): `HttpOnly`, `SameSite=Lax`, and `Secure` in production.
- **Personal API Keys** (`ory_pat_…`): Created by users in **Settings → API Keys & Apps** with explicit scopes (`library:read`, `calendar:read`, etc.) and revocable at any time.
- **Plugin Scoped Tokens** (`oryven_plg_…`): Issued only when an administrator explicitly approves a plugin's requested permissions and activates it; revoked immediately on deactivation or uninstall.

## Reverse Proxy & SSO

- Keep `ORYVEN_BIND_ADDRESS=127.0.0.1` when running a reverse proxy on the same host so Oryven is not exposed directly over plain HTTP.
- Terminate TLS at your reverse proxy (Nginx, Caddy, Traefik, or a Zero Trust tunnel/proxy) and set `APP_URL` and `CORS_ORIGIN` to your `https://` origin.
- If you enable OIDC SSO, always use an **`https://`** `OIDC_ISSUER_URL` (Oryven rejects non-HTTPS issuers with an explicit configuration error).
- If you place an external authentication proxy in front of Oryven, ensure token-authenticated plugin routes (such as `/api/v1/p/oryven-plugin-ics-calendar/feed.ics`) remain reachable if you use external calendar apps.

## Plugin Trust Model & Runtime Hardening

- Plugins are **never** pre-installed or auto-trusted.
- Before activating a plugin, review its requested permissions in **Admin → Plugins** — especially the **10 sensitive permissions** highlighted with a warning badge (`api.routes`, `network.fetch`, `ui.script`, `media.write`, `library.write`, `activity.write`, `collections.write`, `events.emit`, `notifications.write`, `auth.session`).
- **Defense-in-depth runtime checks**:
  - **Version & asset validation**: Manifests are checked against host `oryvenVersion` and `sdkVersion`, and declared bundle assets are verified before activation.
  - **Event spoofing guard**: `ctx.events.emit()` is restricted to `plugin.event` and `plugin.<pluginId>.*` namespaces so plugins cannot forge core domain events.
  - **Secret masking & CSP**: `type: "secret"` config values are masked on reads and never returned to browsers; plugin UI assets are served with strict Content-Security-Policy headers.
  - **`adminOnly` isolation**: Admin-only UI extensions and realtime replay buffer events are strictly filtered server-side for non-admin sessions.
- Bundled plugin UI pages run inside same-origin iframes (and optional `ui.script` extensions execute in the browser): treat installed plugins as **trusted code approved by the administrator**.

## Zero Telemetry & Privacy

Oryven Core sends zero telemetry. Configure `LEGAL_CONTROLLER_NAME` and `LEGAL_CONTACT_EMAIL` in `.env` and review external sub-processors in [Privacy, Legal & Sub-Processors](/admin/privacy-and-legal).

## Full Backups

Regularly back up **both** PostgreSQL (`oryven_postgres`) and the `storage-data` volume (`/var/lib/oryven`), plus an encrypted copy of `.env`. Always verify a backup by restoring it to a test stack — see [Upgrading, Updates & Backups](/guide/upgrading).
