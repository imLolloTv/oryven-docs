# Configuration (`.env`)

All runtime configuration is provided via environment variables (typically in a `.env` file next to `docker-compose.prod.yml`).

::: info Email / SMTP is NOT configured via `.env`
SMTP and HTTP email relay credentials are configured in the Admin UI (**Admin → System → Email & Notifications**) and stored encrypted/server-side. See [Email & SMTP](/admin/email-smtp).
:::

## General & Networking

| Variable | Default | Description |
| --- | --- | --- |
| `ORYVEN_VERSION` | `1.1.0` | Docker image tag to pull from GHCR (`1.1.0`, `latest`, or `develop`). |
| `APP_VERSION` | `1.1.0` | Version reported by the API, UI, and update checker (set from `ORYVEN_VERSION` in compose). |
| `NODE_ENV` | `development` (`production` in compose) | Runtime environment (`development`, `test`, `production`). |
| `LOG_LEVEL` | `info` | Structured log verbosity (`debug`, `info`, `warn`, `error`). |
| `ORYVEN_BIND_ADDRESS` | `127.0.0.1` | Host interface bound by `oryven_web`. Change to `0.0.0.0` for LAN access. |
| `ORYVEN_PORT` | `8080` | Host port exposed by `oryven_web`. |
| `APP_URL` | `http://localhost:8080` | Canonical public URL of your Oryven instance (used in OIDC callbacks, emails, and invite links). |
| `CORS_ORIGIN` | `http://localhost:8080` (`http://localhost:5173` for local Vite dev) | Allowed browser origin for API CORS headers. Matches `APP_URL` in Docker Compose and production. |
| `LEGAL_CONTROLLER_NAME` | *(empty)* | Public name of this instance's data controller, displayed on `/legal`. |
| `LEGAL_CONTACT_EMAIL` | *(empty)* | Public contact email for privacy and legal requests, displayed on `/legal`. |

## PostgreSQL & Storage

| Variable | Default | Description |
| --- | --- | --- |
| `POSTGRES_DB` | `oryven` | PostgreSQL database name. |
| `POSTGRES_USER` | `oryven` | Owner/migrator role used exclusively by `oryven_postgres` and `oryven_migrate`. |
| `POSTGRES_PASSWORD` | *(required)* | Strong password for `POSTGRES_USER`. |
| `POSTGRES_APP_USER` | `oryven_app` | Non-superuser runtime role used by `oryven_api` and `oryven_worker` so PostgreSQL RLS is enforced. |
| `POSTGRES_APP_PASSWORD` | *(required)* | Strong password for `POSTGRES_APP_USER`. |
| `DATABASE_URL` | *(composed in Docker)* | Connection string used by API/worker when running outside Docker Compose. |
| `ORYVEN_DATA_DIR` | `./storage` (`/var/lib/oryven` in Docker) | Persistent directory for `setup-token.txt` and installed plugins. |

## Bootstrap, Registration & Sessions

| Variable | Default | Description |
| --- | --- | --- |
| `ORYVEN_SETUP_TOKEN` | *(empty — auto-generated)* | Optional pre-seeded one-time bootstrap token (**minimum 24 characters**). When omitted, Oryven generates a random token at `${ORYVEN_DATA_DIR}/setup-token.txt` (`0600`). |
| `PUBLIC_REGISTRATION_ENABLED` | `false` | Initial fallback registration mode before configured in Admin UI (`false` → `invite_only`, `true` → `open`). |
| `SESSION_COOKIE_NAME` | `oryven_session` | Name of the HTTP-only session cookie. |
| `SESSION_TTL_SECONDS` | `604800` (7 days) | Session lifetime in seconds (`300`–`2592000`). |
| `SESSION_COOKIE_SECURE` | *(follows `NODE_ENV=production`)* | Force `Secure` cookie flag (`true` / `false`). Set `false` only for local HTTP testing. |

## Rate Limiting & Audit Retention

| Variable | Default | Description |
| --- | --- | --- |
| `AUTH_RATE_LIMIT_MAX` | `20` | Max authentication requests per window per IP. |
| `RATE_LIMIT_MAX` | `300` (`120` in `.env.example`) | Max general API requests per window per IP. |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate limit sliding window in milliseconds. |
| `AUDIT_LOG_RETENTION_DAYS` | `90` | Number of days to retain System & Audit Logs (`7`–`3650`). Older entries are pruned automatically. |

## OIDC / SSO (Optional)

Local password login always works without OIDC. Configure these variables to enable OIDC PKCE sign-in alongside local login:

| Variable | Default | Description |
| --- | --- | --- |
| `OIDC_ISSUER_URL` | *(empty)* | HTTPS OIDC issuer URL (e.g. `https://accounts.google.com` or `https://auth.example.com`). Must use `https://`. |
| `OIDC_CLIENT_ID` | *(empty)* | OIDC client identifier. |
| `OIDC_CLIENT_SECRET` | *(empty)* | OIDC client secret (omit for public PKCE clients if your provider allows `none`). |
| `OIDC_REDIRECT_URI` | `${APP_URL}/api/v1/auth/callback` | Callback URL registered with your identity provider. |
| `OIDC_SCOPES` | `openid profile email` | Space-separated OIDC scopes. |
| `OIDC_TOKEN_AUTH_METHOD` | *(auto-detected)* | Optional override for token endpoint auth (`client_secret_basic`, `client_secret_post`, `none`). |

## Metadata Provider (TMDB)

| Variable | Default | Description |
| --- | --- | --- |
| `TMDB_API_KEY` | *(empty)* | TMDB v4 Read Access Token or v3 API key. Kept server-side only. |
| `TMDB_API_BASE_URL` | `https://api.themoviedb.org/3` | TMDB API base URL. |
| `TMDB_IMAGE_BASE_URL` | `https://image.tmdb.org/t/p` | TMDB poster/backdrop base URL. |
| `TMDB_REQUEST_TIMEOUT_MS` | `8000` | Outbound TMDB HTTP timeout in milliseconds (`1000`–`30000`). |

## GitHub Plugin Integration & Core Updates

| Variable | Default | Description |
| --- | --- | --- |
| `GITHUB_OAUTH_CLIENT_ID` | *(empty)* | Optional GitHub OAuth App Client ID for private plugin repositories (can also be configured in **Admin → Plugins**). |
| `GITHUB_OAUTH_CLIENT_SECRET` | *(empty)* | Optional GitHub OAuth App Client Secret. |
| `PLUGIN_UPDATE_CHECK_INTERVAL_MINUTES` | `360` (6 hours) | Interval between automatic GitHub plugin update checks (`0` disables automatic checks; max `10080`). |
| `ORYVEN_UPDATES_REPO` | `imLolloTv/oryven` | GitHub repository (`owner/repo`) queried for core Oryven releases. |
| `ORYVEN_AUTO_UPDATE_WEBHOOK_URL` | *(empty)* | Optional webhook URL called when an admin triggers a core update or when opt-in non-breaking auto-update runs. |
| `ORYVEN_AUTO_UPDATE_WEBHOOK_TOKEN` | *(empty)* | Optional Bearer token sent in `Authorization: Bearer <token>` to `ORYVEN_AUTO_UPDATE_WEBHOOK_URL`. |

## Web Push / PWA Notifications (Optional)

| Variable | Default | Description |
| --- | --- | --- |
| `VAPID_PUBLIC_KEY` | *(empty)* | Base64url-encoded VAPID public key for Web Push subscriptions. |
| `VAPID_PRIVATE_KEY` | *(empty)* | Base64url-encoded VAPID private key. |
| `VAPID_SUBJECT` | *(empty)* | Contact URI for push services (e.g. `mailto:admin@example.com`). |

You can generate a standard VAPID key pair using the `web-push` CLI:

```bash
npx web-push generate-vapid-keys
```

## Privacy & Telemetry

Oryven Core sends **zero telemetry** — no telemetry environment variables exist. See [Privacy, Legal & Sub-Processors](/admin/privacy-and-legal) for controller configuration and external provider disclosures.

## Background Worker

| Variable | Default | Description |
| --- | --- | --- |
| `WORKER_ID` | `oryven-worker-1` | Unique identifier for the worker process. |
| `WORKER_POLL_INTERVAL_MS` | `2000` | Outbox/job polling interval in milliseconds. |
| `WORKER_CONCURRENCY` | `2` | Maximum concurrent background jobs (`1`–`32`). |
| `WORKER_SHUTDOWN_TIMEOUT_MS` | `15000` | Graceful shutdown timeout in milliseconds. |
