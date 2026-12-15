# Docker Deployment

Oryven ships as a production-ready Docker Compose stack consisting of:

- `oryven-web` — Static React PWA served by Nginx (also proxies `/api/*` to the API)
- `oryven-api` — Bun + Hono REST & OpenAPI backend
- `oryven-worker` — Background worker for scheduled jobs, notifications, and imports
- `oryven_postgres` — PostgreSQL 18 (`postgres:18-alpine`) with Row-Level Security (RLS)

## Quick Start

```bash
git clone https://github.com/imLolloTv/oryven.git
cd oryven
cp .env.example .env
```

Edit `.env` and set at least:

1. `APP_URL` — Public URL where Oryven will be reachable (e.g. `https://oryven.example.com`)
2. `POSTGRES_PASSWORD` & `POSTGRES_APP_PASSWORD` — Strong random passwords
3. `TMDB_API_KEY` — Your free TMDB v3 API key (for movie/TV metadata & posters)

Then start the stack:

```bash
docker compose -f docker-compose.prod.yml up -d
```

Database migrations run automatically on startup.

## Reverse Proxy

Place Oryven behind any HTTPS reverse proxy (**Pangolin**, **Traefik**, **Caddy**, or **Nginx Proxy Manager**) forwarding to the `oryven-web` port (default `8080`).

Ensure your proxy forwards the standard headers:

```nginx
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
```

::: tip HTTPS & Cookies
When serving over HTTPS in production, keep `SESSION_COOKIE_SECURE=true` and set `APP_URL` and `CORS_ORIGIN` to your exact `https://` origin.
:::

## Health Checks

| Service | Endpoint | Purpose |
| --- | --- | --- |
| `oryven-api` | `GET /health` | Process liveness probe |
| `oryven-api` | `GET /ready` | PostgreSQL connectivity readiness probe |
| `oryven-worker` | `GET /health` | Worker loop status |
| `oryven-web` | `GET /` | Static SPA availability |
