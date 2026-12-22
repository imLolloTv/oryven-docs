# Contribuire a Oryven

Sono benvenute segnalazioni di bug, richieste di funzionalità, traduzioni, plugin e contributi al codice nel repository [`imLolloTv/oryven`](https://github.com/imLolloTv/oryven).

## Branch e pull request

- Apri le pull request verso `develop`.
- `main` contiene le release stabili (`v1.1.0` e successive); `develop` raccoglie il lavoro per la prossima versione minore.
- `develop` richiede i check CI: lint, typecheck, migrazioni, test RLS e build, verifica migrazione da database vuoto e Playwright E2E web.

## Core e plugin

Non aggiungere al core una funzionalità specifica di un plugin. Se manca una capacità della piattaforma, estendi `@oryven/plugin-sdk` e il runtime con un'API generica protetta da permessi; la logica di prodotto deve restare nel plugin.

## Setup locale

```bash
git clone https://github.com/imLolloTv/oryven.git
cd oryven
bun install
cp .env.example .env
```

Avvia PostgreSQL, applica le migrazioni e avvia API e web:

```bash
docker compose -f docker-compose.dev.yml up -d postgres
bun run db:migrate
bun run dev:api
bun run dev:web
```

## Formattazione e controlli

Formatta solo i file modificati con Biome:

```bash
bunx biome check --write <file-modificati>
```

Prima di aprire una PR verso `develop`, esegui:

```bash
bun run i18n:check
bun run typecheck
bun run test
bun run build
```

L'interfaccia web include traduzioni complete inglesi (`en`) e italiane (`it`) in `apps/web/src/i18n/`. `bun run i18n:check` verifica che le chiavi siano presenti in entrambe le lingue.
