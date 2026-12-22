# Installazione con Docker

Oryven è distribuito come immagini multi-architettura su GitHub Container Registry (`ghcr.io/imlollotv/oryven-*`) e si avvia con Docker Compose.

## Servizi

Lo stack di produzione `docker-compose.prod.yml` definisce cinque servizi su una rete bridge interna `oryven_internal`:

| Container | Immagine | Funzione |
| --- | --- | --- |
| `oryven_postgres` | `postgres:18-alpine` | Database PostgreSQL 18, persistito nel volume `postgres-data`. |
| `oryven_migrate` | `ghcr.io/imlollotv/oryven-api:${ORYVEN_VERSION:-1.1.0}` | Applica le migrazioni una volta, prima dell'API e del worker. |
| `oryven_api` | `ghcr.io/imlollotv/oryven-api:${ORYVEN_VERSION:-1.1.0}` | API REST e WebSocket Hono; monta `storage-data` su `/var/lib/oryven`. |
| `oryven_worker` | `ghcr.io/imlollotv/oryven-worker:${ORYVEN_VERSION:-1.1.0}` | Job in background, outbox, plugin e notifiche. |
| `oryven_web` | `ghcr.io/imlollotv/oryven-web:${ORYVEN_VERSION:-1.1.0}` | Frontend Nginx e reverse proxy verso API. |

::: info Migrazioni database
Le migrazioni vengono eseguite dal container one-shot `oryven_migrate` con le credenziali proprietarie (`POSTGRES_USER`), non all'avvio API. API e worker attendono che la migrazione termini correttamente e usano il ruolo non superuser `POSTGRES_APP_USER`, che applica PostgreSQL RLS.
:::

## Avvio rapido

1. Scarica Compose e il modello delle variabili:

```bash
mkdir -p oryven && cd oryven
curl -fsSLO https://raw.githubusercontent.com/imLolloTv/oryven/main/docker-compose.prod.yml
curl -fsSLO https://raw.githubusercontent.com/imLolloTv/oryven/main/.env.example
cp .env.example .env
```

2. Modifica `.env` e imposta almeno `ORYVEN_VERSION=1.1.0`, password casuali robuste per `POSTGRES_PASSWORD` e `POSTGRES_APP_PASSWORD`, `APP_URL` e `CORS_ORIGIN` sull'origine HTTPS pubblica. `TMDB_API_KEY` è facoltativa ma consigliata per ricerca e metadati.

3. Avvia i servizi:

```bash
docker compose -f docker-compose.prod.yml up -d
```

4. Verifica lo stato:

```bash
docker compose -f docker-compose.prod.yml ps
```

`oryven_migrate` deve terminare con `Exited (0)`; PostgreSQL, API, worker e web devono risultare `healthy`.

## Indirizzo di rete e reverse proxy

Per impostazione predefinita `oryven_web` si espone su `${ORYVEN_BIND_ADDRESS:-127.0.0.1}:${ORYVEN_PORT:-8080}`. Se il reverse proxy è sullo stesso host, mantieni `ORYVEN_BIND_ADDRESS=127.0.0.1` e inoltra verso `http://127.0.0.1:8080`. Per accesso LAN o proxy su un altro host, usa `0.0.0.0` o l'indirizzo LAN specifico.

### WebSocket

Per gli aggiornamenti live il proxy deve inoltrare gli header `Upgrade` e `Connection` sulla route `/api/v1/realtime/ws`.

Esempio Nginx:

```nginx
location /api/v1/realtime/ws {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_read_timeout 3600s;
    proxy_buffering off;
}
```

Caddy gestisce automaticamente l'upgrade WebSocket:

```caddyfile
oryven.example.com {
    reverse_proxy 127.0.0.1:8080
}
```

## Endpoint di stato

`oryven_web` inoltra all'API:

- `GET /health`: processo attivo, versione e stato (`200 OK`).
- `GET /ready`: pronto a servire richieste quando PostgreSQL è raggiungibile.

```bash
curl -fsS http://127.0.0.1:8080/health
curl -fsS http://127.0.0.1:8080/ready
```

## Volumi persistenti

- `postgres-data` (`/var/lib/postgresql`): dati PostgreSQL.
- `storage-data` (`/var/lib/oryven` su API e worker): token di configurazione iniziale, rimosso dopo il bootstrap, e bundle plugin installati in `/var/lib/oryven/plugins/`.

Dopo l'avvio, completa la [configurazione iniziale](/it/guide/primo-avvio).
