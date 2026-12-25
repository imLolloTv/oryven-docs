# Contributing to Oryven

We welcome bug reports, feature requests, translations, plugins, and code contributions on [`imLolloTv/oryven`](https://github.com/imLolloTv/oryven).

## Branching Model

- Open all Pull Requests against **`develop`**.
- `main` tracks stable releases (`v1.1.0`, etc.); `develop` receives ongoing work for the next minor release.
- Branch protection on `develop` requires passing CI checks (`Lint, Typecheck, Migrations, RLS & Tests, Build` — including fresh empty-database migration verification — and `Playwright E2E (Web)`).

## Core vs. Plugin Rule

Never modify Oryven Core to implement a plugin-specific feature. If a plugin needs a capability that core does not yet expose, add a **generic, permission-gated capability** to `@oryven/plugin-sdk` and the plugin runtime instead.

## Local Development Setup

```bash
git clone https://github.com/imLolloTv/oryven.git
cd oryven
bun install
cp .env.example .env
```

Start PostgreSQL, run migrations, and launch the dev servers:

```bash
docker compose -f docker-compose.dev.yml up -d postgres
bun run db:migrate
bun run dev:api
bun run dev:web
```

## Formatting & Quality Checks

Format only the files you modified with Biome:

```bash
bunx biome check --write <modified-files>
```

Before opening a Pull Request against `develop`, run:

```bash
bun run i18n:check
bun run typecheck
bun run test
bun run build
```

## Internationalization (i18n) & Language Packs

Oryven's web interface ships with lazy-loaded **English (`en`)** and **Italian (`it`)** dictionaries in `apps/web/src/i18n/`, using `Intl` formatting for dates, numbers, and plurals (`Intl.PluralRules`) plus localized API error formatting (`formatApiError`). Run `bun run i18n:check` to keep translation keys in sync across built-in locales.

Additional languages can also be packaged as **data-only Community Language Pack plugins** without modifying core — generate a starter dictionary with:

```bash
bun scripts/generate-language-pack.ts --locale fr --out ./locales/fr.json
```

See [Localized Manifests & Community Language Packs](/plugins/developing#localized-manifests-community-language-packs) for details.
