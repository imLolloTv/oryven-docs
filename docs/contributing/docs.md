# Contributing to the Documentation

This documentation site is open source and lives in the [`imLolloTv/oryven-docs`](https://github.com/imLolloTv/oryven-docs) GitHub repository.

::: info Language Policy
English is the canonical language for Oryven documentation. Readers can translate any page on demand using the language menu in the top navigation bar, powered by **Google Translate** (loaded lazily only when a non-English language is selected; code blocks, CLI commands, environment variables, and API paths are automatically preserved in English).
:::

## Quick Edit in Your Browser

1. Navigate to the page you want to improve.
2. Click **"Edit this page on GitHub"** at the bottom of the page.
3. Make your changes in Markdown and open a Pull Request against `main`.
4. Once merged into `main`, GitHub Actions automatically builds and publishes the site to GitHub Pages.

## Editing Locally

```bash
git clone https://github.com/imLolloTv/oryven-docs.git
cd oryven-docs
bun install
bun run docs:dev
```

Open `http://localhost:5173/` to preview changes with hot reload.

## Adding a New Page

1. Create a `.md` file inside `docs/`.
2. Register it in `docs/.vitepress/config.mts`.
3. Verify the production build passes with zero broken links:

```bash
bun run docs:build
```

4. Open a Pull Request against `main`.
