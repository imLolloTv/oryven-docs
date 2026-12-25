# Docker Deployment

Oryven is distributed as multi-architecture container images on GitHub Container Registry (`ghcr.io/imlollotv/oryven-*`) and runs cleanly with Docker Compose.

## Services Overview

The production `docker-compose.prod.yml` defines five services on an internal bridge network (`oryven_internal`):

| Service / Container | Image | Purpose |
| --- | --- | --- |
| `oryven_postgres` | `postgres:18-alpine` | Primary PostgreSQL 18 database (`postgres-data` volume) |
| `oryven_migrate` | `ghcr.io/imlollotv/oryven-api:${ORYVEN_VERSION:-1.2.0}` | One-shot migration runner (`bun ./dist/migrate.js`); runs before API and worker start |
| `oryven_api` | `ghcr.io/imlollotv/oryven-api:${ORYVEN_VERSION:-1.2.0}` | Hono REST + WebSocket API server (`storage-data` mounted at `/var/lib/oryven`) |
| `oryven_worker` | `ghcr.io/imlollotv/oryven-worker:${ORYVEN_VERSION:-1.2.0}` | Background worker for outbox events, plugin jobs, and notifications |
| `oryven_web` | `ghcr.io/imlollotv/oryven-web:${ORYVEN_VERSION:-1.2.0}` | Nginx static frontend + reverse proxy to `oryven_api` |

::: info Database Migrations
Database migrations run exclusively in the dedicated one-shot `oryven_migrate` container using the owner credentials (`POSTGRES_USER`), **not** on API startup. Both `oryven_api` and `oryven_worker` depend on `oryven_migrate` (`condition: service_completed_successfully`) and connect using the non-superuser `POSTGRES_APP_USER` role that enforces PostgreSQL Row-Level Security.
:::

## Quick Start

1. Download the production compose file and environment template:

```bash
mkdir -p oryven && cd oryven
curl -fsSLO https://raw.githubusercontent.com/imLolloTv/oryven/main/docker-compose.prod.yml
curl -fsSLO https://raw.githubusercontent.com/imLolloTv/oryven/main/.env.example
cp .env.example .env
```

2. Edit `.env` and set at least:
   - `ORYVEN_VERSION=1.2.0` (or `latest`)
   - `POSTGRES_PASSWORD` and `POSTGRES_APP_PASSWORD` (strong random passwords)
   - `APP_URL` and `CORS_ORIGIN` (e.g. `https://oryven.example.com`)
   - `TMDB_API_KEY` (optional, recommended for movie/TV search and metadata)

3. Start the stack:

```bash
docker compose -f docker-compose.prod.yml up -d
```

4. Verify all services are healthy:

```bash
docker compose -f docker-compose.prod.yml ps
```

`oryven_migrate` will show `Exited (0)` once migrations finish; `oryven_postgres`, `oryven_api`, `oryven_worker`, and `oryven_web` should report `healthy`.

## Network Binding & Reverse Proxy

By default, `oryven_web` binds to **`${ORYVEN_BIND_ADDRESS:-127.0.0.1}:${ORYVEN_PORT:-8080}`** (`127.0.0.1:8080`).

- If your reverse proxy runs on the **same host**, keep `ORYVEN_BIND_ADDRESS=127.0.0.1` and proxy to `http://127.0.0.1:8080`.
- If your reverse proxy runs on **another host** or you want direct LAN access, set `ORYVEN_BIND_ADDRESS=0.0.0.0` (or a specific LAN interface IP) in `.env`.

### WebSocket Upgrade Required

Oryven uses WebSockets at `/api/v1/realtime/ws` for live UI updates without page refreshes. Your external reverse proxy **must** forward `Upgrade` and `Connection` headers.

#### Nginx Example

```nginx
server {
    listen 443 ssl http2;
    server_name oryven.example.com;

    location /api/v1/realtime/ws {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_buffering off;
    }

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Caddy Example

Caddy handles WebSocket upgrades automatically:

```caddyfile
oryven.example.com {
    reverse_proxy 127.0.0.1:8080
}
```

## Health Endpoints

`oryven_web` proxies both health endpoints directly to `oryven_api`:

- `GET /health` — liveness probe (`200 OK` with version and status)
- `GET /ready` — readiness probe (`200 OK` when PostgreSQL connectivity is healthy)

```bash
curl -fsS http://127.0.0.1:8080/health
curl -fsS http://127.0.0.1:8080/ready
```

## Persistent Volumes

- `postgres-data` (`/var/lib/postgresql` in `oryven_postgres`): All database state.
- `storage-data` (`/var/lib/oryven` in `oryven_api` and `oryven_worker`): One-time `setup-token.txt` (removed after bootstrap) and installed plugin bundles (`/var/lib/oryven/plugins/`).

Proceed to [First-Time Setup](/guide/first-setup) once the stack is running.
