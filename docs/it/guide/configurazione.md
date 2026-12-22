# Configurazione (`.env`)

La configurazione di runtime usa variabili d'ambiente, normalmente in un file `.env` accanto a `docker-compose.prod.yml`.

::: info Email e SMTP non si configurano in `.env`
Le credenziali SMTP e del relay HTTP si configurano dall'interfaccia (**Amministrazione → Sistema → Email e notifiche**) e restano salvate lato server. Consulta [Email e SMTP](/it/admin/email-smtp).
:::

## Generali e rete

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `ORYVEN_VERSION` | `1.1.0` | Tag immagine Docker da GHCR (`1.1.0`, `latest` o `develop`). |
| `APP_VERSION` | `1.1.0` | Versione mostrata da API, interfaccia e controllo aggiornamenti; in Compose deriva da `ORYVEN_VERSION`. |
| `NODE_ENV` | `development` (`production` in Compose) | Ambiente (`development`, `test`, `production`). |
| `LOG_LEVEL` | `info` | Livello dei log (`debug`, `info`, `warn`, `error`). |
| `ORYVEN_BIND_ADDRESS` | `127.0.0.1` | Interfaccia host su cui si espone `oryven_web`. Usa `0.0.0.0` per l'accesso LAN. |
| `ORYVEN_PORT` | `8080` | Porta host esposta da `oryven_web`. |
| `APP_URL` | `http://localhost:8080` | URL pubblico canonico, usato per callback OIDC, email e inviti. |
| `CORS_ORIGIN` | `http://localhost:8080` (`http://localhost:5173` con Vite locale) | Origine browser autorizzata per CORS. In produzione coincide con `APP_URL`. |

## PostgreSQL e storage

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `POSTGRES_DB` | `oryven` | Nome del database PostgreSQL. |
| `POSTGRES_USER` | `oryven` | Ruolo proprietario usato solo da `oryven_postgres` e `oryven_migrate`. |
| `POSTGRES_PASSWORD` | *(obbligatoria)* | Password robusta per `POSTGRES_USER`. |
| `POSTGRES_APP_USER` | `oryven_app` | Ruolo runtime non superuser usato da API e worker, che applica PostgreSQL RLS. |
| `POSTGRES_APP_PASSWORD` | *(obbligatoria)* | Password robusta per `POSTGRES_APP_USER`. |
| `DATABASE_URL` | *(composta in Docker)* | Stringa di connessione per API/worker eseguiti fuori da Docker Compose. |
| `ORYVEN_DATA_DIR` | `./storage` (`/var/lib/oryven` in Docker) | Directory persistente per `setup-token.txt` e bundle plugin installati. |

## Bootstrap, registrazione e sessioni

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `ORYVEN_SETUP_TOKEN` | *(vuota; generato automaticamente)* | Token bootstrap monouso facoltativo, di almeno 24 caratteri. Se omesso viene creato in `${ORYVEN_DATA_DIR}/setup-token.txt` con permessi `0600`. |
| `PUBLIC_REGISTRATION_ENABLED` | `false` | Modalità iniziale di fallback prima della configurazione dall'interfaccia (`false` → `invite_only`, `true` → `open`). |
| `SESSION_COOKIE_NAME` | `oryven_session` | Nome del cookie HTTP-only di sessione. |
| `SESSION_TTL_SECONDS` | `604800` (7 giorni) | Durata della sessione in secondi (`300`–`2592000`). |
| `SESSION_COOKIE_SECURE` | *(segue `NODE_ENV=production`)* | Forza il flag `Secure` del cookie. Usa `false` solo per test HTTP locali. |

## Limiti di frequenza e conservazione audit

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `AUTH_RATE_LIMIT_MAX` | `20` | Richieste di autenticazione massime per finestra e indirizzo IP. |
| `RATE_LIMIT_MAX` | `300` (`120` in `.env.example`) | Richieste API generali massime per finestra e IP. |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Finestra scorrevole in millisecondi. |
| `AUDIT_LOG_RETENTION_DAYS` | `90` | Giorni di conservazione dei log (`7`–`3650`); le righe più vecchie vengono eliminate. |

## OIDC / SSO (facoltativo)

Il login locale con password funziona anche senza OIDC. Per aggiungere l'accesso PKCE configura:

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `OIDC_ISSUER_URL` | *(vuota)* | URL issuer OIDC HTTPS, ad esempio `https://accounts.google.com`. È obbligatorio lo schema `https://`. |
| `OIDC_CLIENT_ID` | *(vuota)* | Identificatore client OIDC. |
| `OIDC_CLIENT_SECRET` | *(vuota)* | Segreto client; omettilo per client PKCE pubblici se il provider ammette `none`. |
| `OIDC_REDIRECT_URI` | `${APP_URL}/api/v1/auth/callback` | Callback registrata nel provider. |
| `OIDC_SCOPES` | `openid profile email` | Scope OIDC separati da spazi. |
| `OIDC_TOKEN_AUTH_METHOD` | *(rilevato automaticamente)* | Override facoltativo: `client_secret_basic`, `client_secret_post` oppure `none`. |

## Provider metadati TMDB

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `TMDB_API_KEY` | *(vuota)* | Token TMDB v4 Read Access o chiave API v3. Rimane solo sul server. |
| `TMDB_API_BASE_URL` | `https://api.themoviedb.org/3` | URL base API TMDB. |
| `TMDB_IMAGE_BASE_URL` | `https://image.tmdb.org/t/p` | URL base per poster e immagini di sfondo. |
| `TMDB_REQUEST_TIMEOUT_MS` | `8000` | Timeout HTTP TMDB in millisecondi (`1000`–`30000`). |

## Plugin GitHub e aggiornamenti core

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `GITHUB_OAUTH_CLIENT_ID` | *(vuota)* | Client ID OAuth GitHub facoltativo per repository plugin privati; configurabile anche da Amministrazione → Plugin. |
| `GITHUB_OAUTH_CLIENT_SECRET` | *(vuota)* | Client secret dell'app OAuth GitHub. |
| `PLUGIN_UPDATE_CHECK_INTERVAL_MINUTES` | `360` (6 ore) | Intervallo di controllo aggiornamenti plugin (`0` disabilita; massimo `10080`). |
| `ORYVEN_UPDATES_REPO` | `imLolloTv/oryven` | Repository GitHub (`owner/repo`) da cui verificare le release core. |
| `ORYVEN_AUTO_UPDATE_WEBHOOK_URL` | *(vuota)* | Webhook facoltativo per aggiornamenti manuali o automatici non-breaking consentiti. |
| `ORYVEN_AUTO_UPDATE_WEBHOOK_TOKEN` | *(vuota)* | Token Bearer inviato al webhook tramite `Authorization`. |

## Notifiche Web Push / PWA (facoltativo)

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `VAPID_PUBLIC_KEY` | *(vuota)* | Chiave pubblica VAPID in formato Base64url. |
| `VAPID_PRIVATE_KEY` | *(vuota)* | Chiave privata VAPID in formato Base64url. |
| `VAPID_SUBJECT` | *(vuota)* | URI di contatto, ad esempio `mailto:admin@example.com`. |

Puoi generare le chiavi VAPID con la CLI `web-push`:

```bash
npx web-push generate-vapid-keys
```

## Telemetria anonima

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `TELEMETRY_ENABLED` | `true` | Imposta `false` per disattivare gli heartbeat anonimi; è modificabile anche da Amministrazione → Sistema. |
| `TELEMETRY_ENDPOINT` | *(vuota; collector ufficiali)* | Override URL del collector. Vedi [Telemetria anonima](/it/admin/telemetria). |

## Worker in background

| Variabile | Predefinito | Descrizione |
| --- | --- | --- |
| `WORKER_ID` | `oryven-worker-1` | Identificatore univoco del processo worker. |
| `WORKER_POLL_INTERVAL_MS` | `2000` | Intervallo di polling di outbox e job in millisecondi. |
| `WORKER_CONCURRENCY` | `2` | Numero massimo di job concorrenti (`1`–`32`). |
| `WORKER_SHUTDOWN_TIMEOUT_MS` | `15000` | Timeout per l'arresto ordinato del worker. |
