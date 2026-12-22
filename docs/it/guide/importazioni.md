# Importazioni e backup portabili

Oryven separa i **dati personali** — elementi della libreria, valutazioni, cronologia, raccolte e obiettivi — dai **metadati condivisi** del catalogo TMDB/AniList. Puoi quindi esportare e ripristinare il tuo archivio senza duplicare i dati del catalogo.

## Esportazione e ripristino JSON

Apri **Impostazioni → Account → Esportazione e ripristino dati**:

1. **Esporta dati personali (JSON)** per scaricare libreria, cronologia, raccolte e obiettivi di visione.
2. **Ripristina da backup JSON** per caricare un file esportato da Oryven. Prima dell'applicazione viene mostrata un'anteprima; il ripristino è idempotente e non duplica eventi di visione o elementi della libreria già presenti.

## Importazioni e cronologia

Apri **Plugin e importazioni** (`/plugins`) per consultare la tabella **Cronologia importazioni**:

- Ogni processo è isolato per utente tramite PostgreSQL Row-Level Security sulle tabelle `import_jobs` e `import_errors`.
- Le righe mostrano origine, stato (`pending`, `running`, `completed`, `failed`), modalità anteprima e conteggi di elementi importati, ignorati o non riusciti.
- Le integrazioni con tracker esterni sono plugin indipendenti basati sulla Plugin API, non funzionalità specifiche incorporate nel core.
