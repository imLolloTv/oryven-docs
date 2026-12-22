# Aggiornamenti e backup

## Backup

Prima di aggiornare salva tutti e tre gli elementi: dump PostgreSQL, volume `storage-data` e file `.env`. Conserva una copia cifrata fuori dal server. Le istruzioni per creare e ripristinare questi backup sono nella [guida completa](/guide/upgrading).

## Aggiornamento a v1.1.0

Imposta `ORYVEN_VERSION=1.1.0` nel file `.env`, quindi scarica le immagini e ricrea i servizi:

```bash
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

Il container `oryven_migrate` applica automaticamente le migrazioni prima dell'avvio dell'API e del worker. Controlla che termini correttamente e verifica i container con `docker compose -f docker-compose.prod.yml ps`. Mantieni il backup fino a quando l'istanza non è stata verificata.

Le note complete della versione sono nel [changelog del progetto](https://github.com/imLolloTv/oryven/blob/main/CHANGELOG.md).
