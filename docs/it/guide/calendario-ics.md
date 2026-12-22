# Calendario delle uscite e feed ICS

La sezione **Calendario** mostra i prossimi episodi delle serie TV e degli anime che segui e le prossime uscite cinematografiche. Puoi usare la vista **Agenda**, **Mese** e i **Promemoria** personali.

## Abbonarsi da un'app calendario

I feed `.ics` RFC 5545 per Google Calendar, Apple Calendar, Outlook, Thunderbird e Nextcloud sono forniti esclusivamente dal plugin ufficiale [ICS Calendar](https://github.com/imLolloTv/oryven-plugin-ics-calendar).

::: warning Aggiornamento dalla versione 1.0.0-rc.1 o 1.0.0-rc.2
L'endpoint core `GET /api/v1/calendar/feed.ics` è stato rimosso con la versione 1.0.0 e restituisce `410 Gone`. Installa il plugin ICS Calendar e aggiorna l'URL dell'abbonamento:
`/api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=ory_pat_…`.
:::

### 1. Installa e attiva il plugin

1. Apri **Amministrazione → Plugin**.
2. Installa `https://github.com/imLolloTv/oryven-plugin-ics-calendar` oppure carica lo ZIP della release.
3. Approva i permessi e seleziona **Approva e attiva**.
4. Se necessario configura `calendarName` (predefinito `Oryven Releases`) e `horizonDays` (predefinito `90`, intervallo `7–365`).

### 2. Crea una chiave API personale

1. Apri **Impostazioni → Chiavi API e app**.
2. Crea una chiave, assegnale un'etichetta (per esempio `Apple Calendar`) e concedi lo scope `calendar:read`.
3. Copia la chiave `ory_pat_…`: viene mostrata una sola volta.

### 3. Aggiungi il calendario

Usa l'URL del feed con la chiave personale. Puoi copiare il link anche dalla pagina del plugin ICS Calendar:

```text
https://<dominio-oryven>/api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=ory_pat_...
```

- **Apple Calendar**: **File → Nuovo abbonamento calendario…** oppure **Impostazioni → Calendario → Account → Aggiungi calendario sottoscritto**.
- **Google Calendar**: **Altri calendari → + → Da URL**.
- **Outlook**: **Aggiungi calendario → Sottoscrivi dal Web**.

## Revocare l'accesso

Puoi revocare subito la sottoscrizione eliminando la chiave da **Impostazioni → Chiavi API e app**. La revoca non influisce sulla password né sulle sessioni attive.
