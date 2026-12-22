# Notifiche push e PWA

Oryven è una **Progressive Web App (PWA)** installabile e supporta notifiche push web facoltative e preferenze di notifica nell'app.

## Installare la PWA

L'istanza deve essere servita tramite HTTPS:

- **iOS / Safari**: tocca **Condividi → Aggiungi alla schermata Home**.
- **Android / Chrome**: apri il menu del browser e scegli **Installa app** oppure accetta la richiesta di installazione.
- **Chrome / Edge desktop**: seleziona l'icona di installazione nella barra degli indirizzi.

## Attivare le notifiche push

L'amministratore deve configurare una coppia di chiavi VAPID nel file `.env`.

1. Genera le chiavi:

```bash
npx web-push generate-vapid-keys
```

2. Inseriscile nel file `.env`:

```env
VAPID_PUBLIC_KEY=your_public_key_here
VAPID_PRIVATE_KEY=your_private_key_here
VAPID_SUBJECT=mailto:admin@example.com
```

3. Ricrea API e worker:

```bash
docker compose -f docker-compose.prod.yml up -d
```

## Preferenze personali

Ogni utente gestisce canali ed eventi da **Impostazioni → Notifiche**:

- Può attivare o disattivare le sottoscrizioni push del browser/PWA su ogni dispositivo. Le sottoscrizioni sono salvate per utente in `user_push_subscriptions` e protette da RLS.
- Può scegliere quali eventi generano notifiche, tra cui promemoria di nuove uscite, attività community e avvisi di sistema.

## Canali di notifica dell'istanza

Gli amministratori configurano email e canali dell'istanza in **Amministrazione → Sistema → Email e notifiche**, inclusi SMTP, relay HTTP e invio di prova.
