# Buone pratiche di sicurezza

Oryven è progettato per installazioni self-hosted multiutente e applica più livelli di protezione.

## Row-Level Security di PostgreSQL

Con RLS è PostgreSQL stesso a controllare chi può leggere o modificare le righe personali:

- `oryven_migrate` usa il ruolo proprietario (`POSTGRES_USER`) solo per applicare le migrazioni.
- `oryven_api` e `oryven_worker` si collegano con il ruolo non superuser `POSTGRES_APP_USER`, che non può ignorare RLS.
- Ogni query utente imposta il contesto dell'utente nella transazione; PostgreSQL isola 15 tabelle personali come `user_media`, `media_activity`, `collections`, `user_sessions` e `user_api_keys`.

## Sessioni e chiavi API

Oryven usa token distinti, con prefisso e hash SHA-256:

- **Cookie di sessione** (`oryven_session`): `HttpOnly`, `SameSite=Lax` e `Secure` in produzione.
- **Chiavi API personali** (`ory_pat_…`): si creano da **Impostazioni → Chiavi API e app**, si limitano tramite scope (`library:read`, `calendar:read` ecc.) e si possono revocare in ogni momento.
- **Token plugin** (`oryven_plg_…`): rilasciati solo quando un amministratore approva i permessi e attiva il plugin; revocati alla disattivazione o disinstallazione.

## Reverse proxy e SSO

- Se il reverse proxy è sullo stesso host, mantieni `ORYVEN_BIND_ADDRESS=127.0.0.1` per non esporre Oryven direttamente in HTTP.
- Termina TLS sul reverse proxy (Nginx, Caddy, Traefik o proxy Zero Trust) e imposta `APP_URL` e `CORS_ORIGIN` sull'origine `https://`.
- Per OIDC usa sempre `OIDC_ISSUER_URL` con schema `https://`; Oryven rifiuta issuer non HTTPS.
- Se usi un proxy di autenticazione esterno, verifica che restino raggiungibili le route dei plugin autenticate con token, come il feed ICS.

## Fiducia nei plugin

I plugin non vengono installati né considerati attendibili automaticamente. Prima di attivarne uno controlla i permessi richiesti in **Amministrazione → Plugin**, in particolare quelli segnalati come sensibili. Le pagine UI dei bundle girano in iframe same-origin e le estensioni `ui.script` eseguono codice nel browser: installa solo plugin di cui ti fidi.

## Backup completi

Esegui regolarmente il backup di PostgreSQL, del volume `storage-data` (`/var/lib/oryven`) e di una copia cifrata di `.env`. Verifica i backup ripristinandoli su uno stack di prova; consulta la [guida a backup e aggiornamenti](/it/guide/aggiornamenti).
