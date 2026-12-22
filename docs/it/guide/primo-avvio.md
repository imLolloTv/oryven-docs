# Configurazione iniziale

Al primo avvio su un database vuoto, Oryven entra nello stato **`UNINITIALIZED`**. La creazione iniziale dell'amministratore è protetta da un **token di configurazione monouso**.

## 1. Recupera il token

Per sicurezza Oryven non scrive il token in chiaro nei log dei container. Lo salva nel file `setup-token.txt`, con permessi `0600`, dentro `ORYVEN_DATA_DIR` (`/var/lib/oryven` in Docker, persistito nel volume `storage-data`) e conserva in PostgreSQL solo l'hash SHA-256.

Leggilo dal container API:

```bash
docker compose -f docker-compose.prod.yml exec oryven_api cat /var/lib/oryven/setup-token.txt
```

::: tip Token preimpostato per deploy automatizzati
Puoi impostare `ORYVEN_SETUP_TOKEN` in `.env` prima del primo avvio. Deve contenere almeno 24 caratteri. Oryven ne salva l'hash nel database e non crea `setup-token.txt`.
:::

## 2. Crea il primo amministratore (`OWNER`)

1. Apri l'URL di Oryven nel browser, ad esempio `http://localhost:8080` o `https://oryven.example.com`; verrai reindirizzato a `/setup`.
2. Inserisci il token monouso.
3. Scegli un account amministratore locale (nome utente, email e password) oppure il bootstrap OIDC, disponibile se `OIDC_ISSUER_URL` e `OIDC_CLIENT_ID` sono già configurati.
4. Invia il modulo. Oryven crea il primo amministratore con ruolo `OWNER`, imposta l'istanza su `INITIALIZED`, invalida il token in PostgreSQL e rimuove `setup-token.txt`.

## 3. Scegli la modalità di registrazione

Apri **Amministrazione → Utenti e inviti**. Sono disponibili tre modalità:

| Modalità | Comportamento |
| --- | --- |
| `invite_only` (predefinita) | Ci si registra con un invito valido, non revocato e non scaduto, creato da un amministratore. |
| `approval_required` | Chiunque può inviare una richiesta; l'account resta `pending` finché un amministratore non lo approva o rifiuta. |
| `open` | Chiunque raggiunga l'URL dell'istanza può creare un account e accedere subito. |

## 4. Passaggi consigliati

- **Metadati**: configura `TMDB_API_KEY` in `.env` per caricare poster, cast e guide degli episodi nella ricerca e nei dettagli.
- **Email / SMTP**: configura l'invio in **Amministrazione → Sistema → Email e notifiche** per ripristino password e inviti.
- **Plugin**: da **Amministrazione → Plugin** puoi installare plugin ufficiali o della community da GitHub o archivio `.zip`.
- **Backup**: pianifica backup di PostgreSQL e `storage-data`; consulta [Aggiornamenti e backup](/it/guide/aggiornamenti).
