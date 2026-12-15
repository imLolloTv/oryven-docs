# Contributing to the Documentation

This documentation site is completely open source and lives in the [`imLolloTv/oryven-docs`](https://github.com/imLolloTv/oryven-docs) GitHub repository!

Anyone can fix typos, improve guides, add reverse-proxy examples, or document new features via Pull Requests.

## Quick Edit in Your Browser (No Setup Needed)

1. Navigate to the page you want to improve.
2. Click **"Edit this page on GitHub"** at the bottom of the page.
3. Make your changes in Markdown and propose a Pull Request.
4. Once merged into `main`, GitHub Actions automatically rebuilds and publishes the site to GitHub Pages!

## Editing Locally

```bash
git clone https://github.com/imLolloTv/oryven-docs.git
cd oryven-docs
bun install
bun run docs:dev
```

Open `http://localhost:5173/` to preview your changes live with hot reload.

## Adding a New Page

1. Create a new `.md` file inside `docs/` (for example `docs/guide/reverse-proxy-caddy.md`).
2. Add it to the `sidebar` array in `docs/.vitepress/config.mts`.
3. Verify the production build passes:

```bash
bun run docs:build
```

4. Open a Pull Request!
