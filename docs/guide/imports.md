# Imports & Portable Backups

Oryven separates **personal user data** (library entries, ratings, watch history, ignored TV seasons/episodes, playback progress, collections, and goals) from **shared catalog metadata** (TMDB/AniList titles) so you can export and restore your archive cleanly.

## Portable JSON Export & Restore

Open **Settings → Account → Portable Data Export & Restore**:

1. **Export personal data (JSON)**: Downloads a portable JSON snapshot of your library, watch history, ignored TV seasons/episodes, playback progress, collections (including collection visibility), and viewing goals.
2. **Restore from JSON backup**: Upload a previously exported Oryven JSON file. Oryven previews the contents before applying and runs an **idempotent restore** that restores activity, TV ignores, playback progress, and collections without creating duplicate watch events or library items.

## Import Jobs & History

Open **Plugins & Import** (`/plugins`) to inspect the **Import History** table:

- Every import job is isolated per user under PostgreSQL Row-Level Security (`import_jobs` and `import_errors` tables).
- Each row shows the import **source**, **status** (`pending`, `running`, `completed`, `failed`), **dry-run** badge (when previewing without writing), and counts for **imported**, **skipped**, and **failed** items.
- Third-party tracker importers are implemented as external plugins using the Oryven Plugin API rather than being hardcoded into core.
