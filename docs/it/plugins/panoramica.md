# Architettura dei plugin

Oryven non include plugin integrati. Integrazioni di terze parti, formati di export, webhook ed estensioni dei metadati vivono in plugin esterni basati su **`@oryven/plugin-sdk` (`0.2.0`)**.

## Regola tra core e plugin

Il core Oryven non viene modificato per implementare una funzione specifica di un plugin. Se manca una capacità generica, si estende la Plugin API con un permesso dedicato. Le capacità disponibili includono:

- route HTTP con namespace `/api/v1/p/<pluginId>/*`, protette da `api.routes`;
- API host mediate che proteggono i segreti dell'istanza, ad esempio `tmdb.read`, che inserisce `TMDB_API_KEY` lato server;
- storage key-value isolato per plugin e ambito `global` o `user`;
- distribuzione server-side di eventi di dominio con `events.subscribe` e `eventHandler`;
- UI dichiarativa nativa e pagine plugin in iframe con tema Oryven.

## Installazione e aggiornamenti

Da **Amministrazione → Plugin** puoi installare da URL di repository GitHub (anche privato dopo aver collegato GitHub OAuth o configurato un Personal Access Token) oppure caricare uno ZIP che contenga `oryven-plugin.json` o `plugin.json` nella radice.

Per un repository senza branch o tag esplicito, Oryven risolve il branch predefinito o la release più recente prima di scaricare il bundle. Il manifest viene validato rispetto a `@oryven/plugin-sdk`; vengono verificati i file dichiarati in `routes`, `uiExtensions`, `clientScripts` e `eventHandler`, e l'installazione viene bloccata se il bundle non contiene file. Il plugin rimane inattivo finché un amministratore non esamina i permessi, compresi quelli sensibili, e seleziona **Approva e attiva**.

Per i plugin GitHub sono disponibili controlli aggiornamento automatici, badge di notifica e anteprima del changelog prima dell'applicazione.

## Modello di fiducia

I plugin non hanno accesso diretto a PostgreSQL: usano API mediate e token limitati revocabili (`oryven_plg_…`). Le estensioni UI incluse nel bundle vengono renderizzate in iframe same-origin; gli script `clientScripts` con permesso `ui.script` vengono eseguiti nel browser. Considera quindi ogni plugin installato codice attendibile approvato dall'amministratore e installa solo sorgenti di cui ti fidi.

## Licenze

`@oryven/plugin-sdk` è distribuito con licenza Apache-2.0; gli autori possono scegliere liberamente la licenza dei propri plugin. Il core Oryven e la documentazione sono distribuiti con licenza AGPL-3.0.
