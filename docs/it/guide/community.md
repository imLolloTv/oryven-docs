# Community, privacy e moderazione

Oryven è **privato per impostazione predefinita**. Ogni utente decide autonomamente se partecipare alle funzioni community dell'istanza.

## Privacy per sezione

Apri **Impostazioni → Privacy** per configurare la visibilità del profilo e delle sue sezioni:

- **Profilo**: privato, visibile ai membri dell'istanza oppure visibile ai follower approvati.
- **Sezioni**: imposta separatamente chi può vedere **Libreria**, **Cronologia / Attività**, **Statistiche** e **Raccolte**.
- **Profilo pubblico (`/u/:username`)**: mostra agli altri solo le sezioni consentite dalle tue impostazioni.

## Seguire, bloccare e silenziare

Da **Community** o dal profilo di un membro puoi:

- **Seguire** un utente per vedere le sue recensioni pubbliche e le attività nel feed.
- **Silenziare** un membro per nasconderne post e attività dal feed senza avvisarlo. La regola è applicata anche dal database tramite RLS su `user_mutes`.
- **Bloccare** un membro per impedirgli di vedere il tuo profilo, commentare le tue recensioni o interagire con i tuoi contenuti. Il backend filtra blocchi, commenti e reazioni.

## Recensioni e raccolte collaborative

- **Recensioni**: pubblica recensioni di film e serie, con indicazione spoiler. Gli altri membri possono commentare o reagire quando le impostazioni privacy lo consentono.
- **Raccolte collaborative**: invita membri dalle **Raccolte** come **Visualizzatori** (sola lettura) o **Editor** (possono aggiungere, rimuovere e riordinare titoli). Il server controlla l'appartenenza a ogni raccolta.

## Moderazione e ricorsi

Gli amministratori e i moderatori dispongono dell'area **Amministrazione → Moderazione**:

- Gli utenti possono segnalare recensioni, commenti o profili, ad esempio per spam, molestie o spoiler.
- I moderatori possono esaminare le segnalazioni, nascondere o rimuovere contenuti e applicare provvedimenti agli account. Ogni decisione viene registrata nel log di audit.
- Può presentare ricorso solo l'utente interessato dal provvedimento; non è possibile fare ricorso per conto di altri.
