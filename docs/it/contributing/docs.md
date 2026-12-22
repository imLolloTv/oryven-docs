# Contribuire alla documentazione

La documentazione è open source e si trova nel repository GitHub [`imLolloTv/oryven-docs`](https://github.com/imLolloTv/oryven-docs).

La documentazione è disponibile in inglese e italiano. Quando aggiorni una pagina, aggiorna entrambe le versioni se esistono. Mantieni invariati identificatori tecnici, comandi e nomi API.

## Modificare dal browser

1. Apri la pagina da correggere.
2. Seleziona **Modifica questa pagina su GitHub** in fondo alla pagina.
3. Modifica il Markdown e apri una pull request verso `main`.
4. Dopo il merge, GitHub Actions compila e pubblica il sito su GitHub Pages.

## Lavorare in locale

```bash
git clone https://github.com/imLolloTv/oryven-docs.git
cd oryven-docs
bun install
bun run docs:dev
```

Apri `http://localhost:5173/` per vedere le modifiche durante lo sviluppo.

## Aggiungere una pagina

1. Crea un file `.md` in `docs/` e la relativa versione sotto `docs/it/`.
2. Registra le pagine nella sidebar di `docs/.vitepress/config.mts`.
3. Verifica la compilazione di produzione:

```bash
bun run docs:build
```

4. Apri una pull request verso `main`.
