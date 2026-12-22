# Sviluppare un plugin

Questa guida descrive il contratto di **Oryven Plugin SDK `0.2.0`** applicato dal core.

## Creare lo scheletro

Puoi generare un plugin minimo valido con la CLI:

```bash
bunx @oryven/create-oryven-plugin oryven-plugin-hello "Hello Plugin"
```

Il generatore crea `oryven-plugin.json`, `package.json`, `ui/index.html` e un README con istruzioni d'installazione da GitHub o ZIP. Il manifest include SDK `0.2.0`, autore come oggetto e permessi a notazione puntata.

## Manifest `oryven-plugin.json`

Il file deve trovarsi nella radice del repository o dello ZIP. `plugin.json` è accettato come fallback, ma si consiglia `oryven-plugin.json`.

Campi obbligatori: `id` slug minuscolo (`^[a-z][a-z0-9-]{2,63}$`), `name`, `description`, versione SemVer esatta, `author` come oggetto `{ "name": "..." }`, `sdkVersion: "0.2.0"`, e i permessi richiesti. `oryvenVersion` può specificare `{ "min": "0.1.0" }` e un massimo opzionale.

Esempio:

```json
{
  "id": "oryven-plugin-example",
  "name": "Example Plugin",
  "description": "Esempio di plugin per Oryven SDK 0.2.0.",
  "version": "1.0.0",
  "repositoryUrl": "https://github.com/example/oryven-plugin-example",
  "author": { "name": "Example Author" },
  "oryvenVersion": { "min": "0.1.0" },
  "sdkVersion": "0.2.0",
  "permissions": ["library.read", "ui.register"],
  "configSchema": [],
  "events": [],
  "jobs": [],
  "routes": [],
  "allowedDomains": [],
  "uiExtensions": [],
  "clientScripts": [],
  "dependencies": []
}
```

## Permessi

Tutti i permessi usano la notazione `dominio.azione`. L'amministratore vede un avviso per quelli sensibili prima dell'attivazione.

| Permesso | Sensibile | Capacità |
| --- | --- | --- |
| `media.read` | No | Legge metadati di film, serie, stagioni ed episodi. |
| `media.write` | Sì | Crea o aggiorna record del catalogo. |
| `library.read` | No | Legge gli elementi della libreria utente e il loro stato. |
| `library.write` | Sì | Aggiunge, modifica o rimuove elementi dalla libreria. |
| `activity.read` | No | Legge cronologia, avanzamento parziale e valutazioni. |
| `activity.write` | Sì | Registra visioni o modifica attività e avanzamento. |
| `collections.read` | No | Legge raccolte personali e condivise. |
| `collections.write` | Sì | Crea e modifica raccolte e relativi elementi. |
| `calendar.read` | No | Legge date di uscita di film ed episodi per un utente. |
| `tmdb.read` | No | Esegue GET TMDB v3 usando la chiave dell'istanza, senza esporla. |
| `users.read` | No | Legge username, lingua e ruolo. |
| `storage.read` | No | Legge dati KV nel namespace isolato del plugin. |
| `storage.write` | No | Scrive o elimina dati KV del plugin. |
| `events.subscribe` | No | Riceve notifiche degli eventi core sottoscritti. |
| `events.emit` | Sì | Pubblica aggiornamenti realtime sull'event bus Oryven. |
| `jobs.schedule` | No | Registra job periodici con limiti di esecuzione. |
| `api.routes` | Sì | Espone route sotto `/api/v1/p/<plugin-id>/*`. |
| `network.fetch` | Sì | Esegue richieste HTTP verso domini dichiarati in `allowedDomains`. |
| `notifications.write` | Sì | Crea notifiche in-app per gli utenti. |
| `ui.register` | No | Aggiunge pagine, impostazioni o sezioni dei dettagli media. |
| `ui.script` | Sì | Carica JavaScript nel browser, previa verifica amministrativa. |
| `auth.session` | Sì | Legge header proxy/SSO filtrati, risolve identità esterne e crea sessioni Oryven. |

## Configurazione e segreti

Definisci le impostazioni utente o amministratore in `configSchema`, con tipi `string`, `number`, `boolean`, `secret`, `url` o `select` (con `options`). I campi `secret` sono salvati lato server e non vengono mai restituiti in chiaro al browser. Gli handler leggono valori non segreti da `ctx.config` e i segreti tramite `await ctx.getSecret("key")`.

## Route API personalizzate

Per dichiarare route sotto `/api/v1/p/<pluginId>/*` serve `api.routes`. Ogni elemento in `routes` specifica metodo (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), sottopercorso che inizia con `/`, handler JS/MJS incluso nel bundle o `upstreamPath`, e `rateLimitPerMinute` da 1 a 600 (predefinito 60).

I livelli di autenticazione sono:

- `user`: sessione Oryven oppure chiave API personale;
- `admin`: ruolo `ADMIN` o `OWNER`;
- `token`: chiave personale in `?token=ory_pat_…` o `Authorization: Bearer …`;
- `public`: senza autenticazione, solo dopo approvazione esplicita dell'amministratore.

Gli handler ricevono `(req, ctx)`. Il contesto espone `ctx.config`, `ctx.getSecret`, `ctx.storage` (`get`, `set`, `delete`, `list`, con ambito `global` o `user`), `ctx.data` (calendario, libreria, attività e raccolte), `ctx.tmdb`, `ctx.auth`, `ctx.fetch` e `ctx.events.emit`. Ogni API richiede il permesso corrispondente; `ctx.fetch` applica la allowlist `allowedDomains` e blocca SSRF.

## Plugin di autenticazione e sessione (`auth.session`)

Un plugin con `auth.session`, approvato dall'amministratore, può integrare identità di reverse proxy o gateway SSO senza modificare il core:

- Oryven passa gli header HTTP non credenziali, ma rimuove sempre `cookie`, `authorization` e `proxy-authorization`.
- Le identità sono isolate nel namespace issuer `plugin:<pluginId>` oppure `plugin:<pluginId>:<issuerSuffix>`.
- `ctx.auth.resolveOrProvisionIdentity(...)` non collega automaticamente account tramite email. Se trova un'email esistente restituisce `binding_required`, così l'utente può autenticarsi e usare `bindIdentityToCurrentUser(...)`.
- Quando l'identità viene risolta, il core crea il record sessione e imposta il cookie `HttpOnly`; il plugin non riceve il token sessione grezzo.
- Gli script client possono inviare `oryven:auth-changed` dopo aver creato la sessione e ascoltare `oryven:auth-logout`.

## Eventi core e job

Oryven pubblica 18 tipi di evento: `media.created`, `media.updated`, `library.item.added`, `library.item.updated`, `library.item.removed`, `activity.created`, `activity.updated`, `activity.deleted`, `playback.progress`, `collection.created`, `collection.updated`, `notification.created`, `user.created`, `plugin.activated`, `plugin.deactivated`, `plugin.updated`, `plugin.event` e `system.update.available`. Dichiarali in `events` e indica un modulo server `eventHandler`; serve `events.subscribe`. Non esistono eventi distinti `rating.created` o `review.created`: per cambi valutazione e note sottoscrivi `library.item.updated`.

I job ricorrenti si dichiarano in `jobs` con `id`, `description`, `schedule`, `timeoutMs` e `maxRetries`; richiedono `jobs.schedule`.

## Estensioni UI

Le estensioni `uiExtensions` richiedono `ui.register` e possono usare questi punti:

| Punto | Posizione |
| --- | --- |
| `settings.page` | Pagina autonoma in `/plugins`, con `adminOnly: true` facoltativo. |
| `navigation.item` | Voce sidebar e pagina Plugin. |
| `media.detail.section` | Sezione nei dettagli di film e serie. |
| `dashboard.widget` | Widget della Home. |
| `media.context.action` | Azione contestuale sui contenuti. |

Per una pagina HTML inclusa nel bundle, imposta `entryPath` (per esempio `ui/index.html`) e includi `/api/v1/plugins/theme.css` per ereditare i token di design. Il runtime inietta anche `ui-kit.js` con controlli stilizzati e ridimensionamento iframe.

In alternativa puoi dichiarare UI nativa con `declarativeUi` / `uiSchemaPath` (`schemaVersion: 1`) e nodi `page`, `card`, `stack`, `input`, `select`, `toggle` e `button`, con azioni `route`, `saveConfig`, `copy` e `link`. Gli script browser `clientScripts` richiedono il permesso sensibile `ui.script`.
