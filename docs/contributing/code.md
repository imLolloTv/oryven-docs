# Contributing to Oryven

We welcome bug reports, feature requests, translations, plugins, and code contributions on [`imLolloTv/oryven`](https://github.com/imLolloTv/oryven).

## Local Development Setup

```bash
git clone https://github.com/imLolloTv/oryven.git
cd oryven
bun install
cp .env.example .env
```

Start PostgreSQL (via `docker compose -f docker-compose.dev.yml up -d postgres`), run migrations, and launch the dev servers:

```bash
bun run db:migrate
bun run dev:api
bun run dev:web
```

## Quality Checks

Before opening a Pull Request against `develop`, run:

```bash
bun run lint
bun run i18n:check
bun run typecheck
bun run test
bun run build
```

## Internationalization (i18n)

Oryven ships with complete **English (`en`)** and **Italian (`it`)** translations in `apps/web/src/i18n/`. Run `bun run i18n:check` to ensure all translation keys stay in sync across locales.
