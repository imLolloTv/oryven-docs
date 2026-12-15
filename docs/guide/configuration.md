# Configuration (`.env`)

All runtime configuration is provided via environment variables (typically in `.env`).

## Core Application

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `APP_URL` | Yes | `http://localhost:5173` | Public base URL of your Oryven instance |
| `CORS_ORIGIN` | Yes | `http://localhost:5173` | Comma-separated list of allowed origins |
| `NODE_ENV` | No | `production` | Runtime environment (`development` \| `production`) |
| `LOG_LEVEL` | No | `info` | Structured log level (`debug` \| `info` \| `warn` \| `error`) |
| `ORYVEN_DATA_DIR` | No | `/data` | Persistent directory for plugins, setup token, and instance ID |
| `ORYVEN_SETUP_TOKEN` | No | *(auto-generated)* | Optional predefined bootstrap token for first-time setup |

## Database & Security

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | — | PostgreSQL runtime connection string (uses `oryven_app` RLS role) |
| `DATABASE_MIGRATE_URL` | Yes | — | PostgreSQL owner connection string used only during migrations |
| `SESSION_COOKIE_NAME` | No | `oryven_session` | Name of the HTTP-only session cookie |
| `SESSION_COOKIE_SECURE` | No | `true` (prod) | Require HTTPS for session cookies |
| `SESSION_TTL_SECONDS` | No | `604800` | Session lifetime in seconds (default: 7 days) |

## Metadata Providers

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `TMDB_API_KEY` | Recommended | — | TMDB API key for movie & TV search, metadata, episodes, and artwork |
| `TMDB_REQUEST_TIMEOUT_MS` | No | `8000` | Timeout for upstream TMDB requests |

## OIDC / SSO (Optional)

| Variable | Required | Description |
| --- | --- | --- |
| `OIDC_ISSUER_URL` | No | OIDC provider discovery issuer URL |
| `OIDC_CLIENT_ID` | No | OAuth2 / OIDC client ID |
| `OIDC_CLIENT_SECRET` | No | OAuth2 / OIDC client secret |
| `OIDC_REDIRECT_URI` | No | Defaults to `${APP_URL}/api/v1/auth/callback` |
| `OIDC_SCOPES` | No | Defaults to `openid profile email` |

## Registration & Telemetry Defaults

| Variable | Default | Description |
| --- | --- | --- |
| `PUBLIC_REGISTRATION_ENABLED` | `false` | Initial fallback registration mode before admin configures it in UI |
| `TELEMETRY_ENABLED` | `true` | Initial anonymous heartbeat setting (can be toggled anytime in Admin Console) |
