# Plugin ufficiali

Oryven mantiene quattro plugin pubblici ufficiali. Non sono preinstallati: installa solo quelli necessari da **Amministrazione → Plugin**, usando l'URL GitHub o lo ZIP della release. Tutti usano Plugin SDK `0.2.0` e richiedono Oryven `>= 0.1.0`.

## 1. Oryven Wrapped (`v1.2.0`)

[Repository](https://github.com/imLolloTv/oryven-plugin-wrapped). Genera poster Wrapped condivisibili in SVG e PNG con statistiche annuali, ore viste, generi preferiti e streak. La pagina è disponibile nella sidebar. Permessi: `activity.read`, `library.read`, `ui.register`. Accento facoltativo: `cobalt`, `emerald`, `amber` o `crimson`.

## 2. ICS Calendar Export (`v2.0.1`)

[Repository](https://github.com/imLolloTv/oryven-plugin-ics-calendar). Aggiunge una pagina laterale e un feed RFC 5545 personalizzabile in `/api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=<ory_pat_…>`. Permessi: `api.routes` (sensibile), `calendar.read`, `library.read`, `media.read`, `ui.register`. Configurazione: `calendarName` (predefinito `Oryven Releases`) e `horizonDays` (predefinito `90`, intervallo `7–365`). Dalla versione 1.0.0 è il solo modo integrato di creare feed ICS sottoscrivibili; l'endpoint core precedente restituisce `410 Gone`. Vedi [Calendario e feed ICS](/it/guide/calendario-ics).

## 3. Discord Webhooks (`v2.1.0`)

[Repository](https://github.com/imLolloTv/oryven-plugin-discord). Invia embed Discord dal server quando vengono guardati o valutati film ed episodi. Offre una pagina di configurazione amministrativa e un endpoint di test. Permessi: `activity.read`, `library.read`, `events.subscribe`, `api.routes`, `network.fetch` (consentito solo verso `discord.com` e `discordapp.com`), `ui.register`. Configurazione: URL webhook cifrato lato server, nome bot, lingua (`auto`, `it`, `en`), avatar e tipi di evento da notificare.

## 4. Watch Providers (`v2.2.0`)

[Repository](https://github.com/imLolloTv/oryven-plugin-watch-providers). Mostra nei dettagli di film e serie dove vedere, noleggiare o acquistare i contenuti, con link alle piattaforme per regione. Usa l'API mediata `tmdb.read`, quindi non richiede una chiave TMDB nel plugin. Permessi: `api.routes`, `tmdb.read`, `media.read`, `library.read`, `ui.register`. Regione predefinita configurabile, tra cui `IT`, `US`, `GB`, `DE`, `FR`, `ES`, `CA` e `JP`.
