# Aggiornamenti e backup

## Backup di database, storage e `.env`

Un backup completo di Oryven comprende tre elementi:

1. dump PostgreSQL dal container `oryven_postgres`;
2. volume `storage-data`, che include i plugin installati in `/var/lib/oryven/plugins/`;
3. file `.env` con password, chiave TMDB e configurazione OIDC/VAPID.

### Creare un backup completo

```bash
mkdir -p backups

# 1. Dump PostgreSQL
docker compose -f docker-compose.prod.yml exec -T oryven_postgres \
  pg_dump -U "${POSTGRES_USER:-oryven}" -d "${POSTGRES_DB:-oryven}" --clean --if-exists \
  > backups/oryven-db-$(date +%Y%m%d-%H%M%S).sql

# 2. Volume storage (plugin installati)
docker compose -f docker-compose.prod.yml exec -T oryven_api \
  tar -czf - -C /var/lib/oryven . \
  > backups/oryven-storage-$(date +%Y%m%d-%H%M%S).tar.gz

# 3. Copia .env in modo sicuro e conserva il backup cifrato fuori dal server
cp .env backups/.env.backup
```

### Ripristinare un backup

1. Ferma API, worker e web, mantenendo attivo PostgreSQL:

```bash
docker compose -f docker-compose.prod.yml stop oryven_web oryven_api oryven_worker
```

2. Ripristina il dump PostgreSQL:

```bash
cat backups/oryven-db-YYYYMMDD-HHMMSS.sql | \
  docker compose -f docker-compose.prod.yml exec -T oryven_postgres \
  psql -U "${POSTGRES_USER:-oryven}" -d "${POSTGRES_DB:-oryven}"
```

3. Ripristina l'archivio `storage-data`:

```bash
cat backups/oryven-storage-YYYYMMDD-HHMMSS.tar.gz | \
  docker compose -f docker-compose.prod.yml run --rm -T --no-deps oryven_api \
  tar -xzf - -C /var/lib/oryven
```

4. Riavvia lo stack:

```bash
docker compose -f docker-compose.prod.yml up -d
```

## Aggiornamenti core dall'interfaccia

Gli amministratori possono controllare e avviare gli aggiornamenti da **Amministrazione → Sistema → Aggiornamenti**:

- **Controllo release**: Oryven verifica le GitHub Releases (repository predefinito `imLolloTv/oryven`) ogni 24 ore e salva localmente changelog e note.
- **Anteprima changelog**: mostra le note complete e segnala gli aggiornamenti major o breaking.
- **Aggiornamento via webhook**: se hai configurato `ORYVEN_AUTO_UPDATE_WEBHOOK_URL` e, facoltativamente, `ORYVEN_AUTO_UPDATE_WEBHOOK_TOKEN`, puoi avviare il webhook di deploy dall'interfaccia.
- **Aggiornamento automatico facoltativo**: gli amministratori possono abilitare release non-breaking in una finestra di manutenzione UTC configurabile. Le release major o breaking richiedono sempre conferma esplicita e non vengono applicate automaticamente.

## Aggiornamento manuale con Docker Compose

1. Crea un backup completo seguendo le istruzioni sopra.
2. Imposta `ORYVEN_VERSION` in `.env`, ad esempio `ORYVEN_VERSION=1.1.0`.
3. Scarica le immagini e ricrea lo stack:

```bash
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

Il container `oryven_migrate` applica le migrazioni SQL pendenti prima dell'avvio di `oryven_api` e `oryven_worker`. La versione corrente è v1.1.0: consulta le [note di rilascio](https://github.com/imLolloTv/oryven/releases/tag/v1.1.0) e conserva il backup finché non hai verificato lo stack aggiornato.

## Aggiornamenti plugin

I plugin installati da GitHub supportano il controllo aggiornamenti in **Amministrazione → Plugin**:

- I controlli automatici seguono l'intervallo configurato in **Connessione GitHub e aggiornamenti automatici** (predefinito 6 ore; modificabile dall'interfaccia o con `PLUGIN_UPDATE_CHECK_INTERVAL_MINUTES`).
- Quando è disponibile un aggiornamento, compare un badge sull'area **Amministrazione** e una notifica nell'app.
- **Changelog** e **Aggiorna ora** mostrano le note da `CHANGELOG.md`, manifest o GitHub Releases prima dell'aggiornamento e includono il link al repository.
- Se il plugin aggiornato richiede nuovi permessi, l'attivazione si ferma finché un amministratore non li approva di nuovo.
