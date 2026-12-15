# REST API & Personal API Keys

Oryven exposes a versioned, OpenAPI 3.1 documented REST API under `/api/v1`.

## OpenAPI Specification

Every running Oryven instance serves its live OpenAPI schema at:

```
GET /api/v1/openapi.json
```

## Authentication

### 1. Session Cookie (Browser / PWA)

Standard browser login sets an `HttpOnly`, `SameSite=Lax` session cookie (`oryven_session`) paired with CSRF origin checks on mutating requests.

### 2. Personal Scoped API Keys (`ory_pat_...`)

For scripts, Home Assistant, n8n, MCP servers, or custom integrations, create a scoped Personal API Key from **Settings → API Keys** (`POST /api/v1/api-keys`).

Send it in the `Authorization` header:

```bash
curl -H "Authorization: Bearer ory_pat_your_token_here" \
  https://oryven.example.com/api/v1/library
```

## Key Endpoint Groups

| Prefix | Description |
| --- | --- |
| `/api/v1/auth/*` | Local login, registration, OIDC PKCE, sessions, password reset |
| `/api/v1/library/*` | Personal media library entries, statuses, ratings, watchlists |
| `/api/v1/activity/*` | Watch logs, rewatches, episode progress, Next Up |
| `/api/v1/collections/*` | Custom & collaborative collections |
| `/api/v1/calendar/*` | Upcoming episodes & release calendar |
| `/api/v1/statistics/*` | Activity heatmap, hours watched, genre & yearly stats |
| `/api/v1/export/*` | Portable JSON export & restore |
| `/api/v1/admin/*` | Admin-only user management, invites, SMTP, plugins, and System/Audit Logs |
