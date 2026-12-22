# API REST e chiavi API

L'API REST versionata di Oryven è disponibile sotto `/api/v1`. La specifica OpenAPI 3.1 live si trova nell'istanza in esecuzione:

```text
GET /api/v1/openapi.json
```

Gli endpoint di stato sono alla radice: `GET /health` e `GET /ready`.

## Autenticazione

Oryven distingue tre meccanismi:

| Meccanismo | Prefisso / header | Uso |
| --- | --- | --- |
| Cookie di sessione | `oryven_session` (`HttpOnly`) | Sessioni interattive browser e PWA. |
| Chiave API personale | `ory_pat_…` (`Authorization: Bearer …` o `?token=…` per feed ICS) | Automazioni per utente, calendari e script. Si crea in **Impostazioni → Chiavi API e app** assegnando scope espliciti, ad esempio `library:read` o `calendar:read`. |
| Token plugin | `oryven_plg_…` | Rilasciato al plugin attivato dopo l'approvazione amministrativa dei permessi; revocato alla disattivazione o disinstallazione. |

## Gruppi di route

| Gruppo | Base path | Contenuto |
| --- | --- | --- |
| Bootstrap e auth | `/api/v1/bootstrap/*`, `/api/v1/auth/*` | Token iniziale, login e registrazione locale, OIDC e sessioni. |
| Utenti e chiavi API | `/api/v1/users/me/*`, `/api/v1/admin/users/*` | Profilo, privacy, chiavi personali, gestione amministrativa di utenti e inviti. |
| Catalogo e ricerca | `/api/v1/discover/*`, `/api/v1/catalog/*`, `/api/v1/movies/*`, `/api/v1/tv/*`, `/api/v1/anime/*` | Ricerca TMDB/AniList, dettagli e sincronizzazione stagioni/episodi. |
| Libreria e attività | `/api/v1/library/*`, `/api/v1/activity/*`, `/api/v1/watches/*` | Tracciamento personale, valutazioni, note, cronologia append-only e avanzamento visione. |
| Raccolte | `/api/v1/collections/*` | Raccolte private, condivise e collaborative con ruoli viewer/editor. |
| Calendario | `/api/v1/calendar` | Calendario integrato e promemoria. I feed `.ics` sono forniti solo dal plugin `oryven-plugin-ics-calendar`. |
| Statistiche ed export | `/api/v1/statistics/*`, `/api/v1/export/*` | Heatmap, streak, obiettivi e export JSON portabile con ripristino idempotente. |
| Community e moderazione | `/api/v1/community/*`, `/api/v1/moderation/*` | Profili pubblici, follow, block, mute, recensioni, commenti, reazioni, segnalazioni e ricorsi. |
| Notifiche e push | `/api/v1/notifications/*`, `/api/v1/email/*` | Notifiche in-app, iscrizioni Web Push, preferenze, SMTP e relay. |
| WebSocket realtime | `/api/v1/realtime/ws`, `/api/v1/realtime/status` | Eventi live alle schede browser connesse. |
| Plugin e importazioni | `/api/v1/plugins/*`, `/api/v1/admin/plugins/*`, `/api/v1/p/:pluginId/*`, `/api/v1/imports/*` | Registro plugin SDK `0.2.0`, estensioni UI, OAuth/PAT GitHub, aggiornamenti, route plugin e job d'importazione. |
| Aggiornamenti e audit | `/api/v1/admin/updates/*`, `/api/v1/admin/logs/*` | Verifica release GitHub, changelog, webhook e log di audit. |
