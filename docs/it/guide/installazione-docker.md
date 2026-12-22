# Installazione con Docker

## Avvio rapido

Clona il repository, crea il file di configurazione e avvia i servizi:

```bash
git clone https://github.com/imLolloTv/oryven.git
cd oryven
cp .env.example .env
docker compose -f docker-compose.prod.yml up -d
```

Prima dell'avvio, imposta nel file `.env` password sicure e i parametri richiesti per l'istanza. L'API e il worker attendono che PostgreSQL e le migrazioni siano pronti.

Per configurazioni dettagliate, reverse proxy, TLS e Portainer consulta la [guida Docker in inglese](/guide/docker-deployment).
