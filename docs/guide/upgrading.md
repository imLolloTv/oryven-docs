# Upgrading & Backups

## Safe Upgrade Procedure

1. **Back up your PostgreSQL database** before pulling new images:

```bash
docker compose exec postgres pg_dump -U oryven oryven > oryven-backup-$(date +%F).sql
```

2. **Pull the latest images and restart**:

```bash
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

Drizzle migrations run automatically during API startup and are idempotent.

## User-Level Portable Backup & Restore

Every user can export their complete personal data at any time from **Settings → Export & Backup** (or via `GET /api/v1/export`):

- Library entries, statuses, ratings, notes, and watchlists
- Full watch history & rewatches
- Custom collections & items
- Goals & preferences

Exports are portable JSON bundles that can be restored directly via **Settings → Import / Restore** (`POST /api/v1/export/restore`).
