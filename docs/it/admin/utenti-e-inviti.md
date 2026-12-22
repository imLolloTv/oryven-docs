# Utenti, ruoli e inviti

Gestisci account, ruoli, registrazioni e inviti da **Amministrazione → Utenti e inviti**.

## Ruoli

| Ruolo | Capacità |
| --- | --- |
| `OWNER` | Assegnato al primo amministratore creato durante la configurazione. Controllo completo su impostazioni, ruoli, plugin e moderazione. |
| `ADMIN` | Accesso amministrativo a utenti, inviti, plugin, moderazione, aggiornamenti e log. |
| `MODERATOR` | Accesso alla coda di moderazione e alle segnalazioni della community. |
| `USER` | Membro standard con libreria, cronologia, raccolte e chiavi API personali isolate. |

## Modalità di registrazione

Scegli una delle tre modalità supportate:

- **`invite_only`** (predefinita): per creare un account è necessario un invito valido.
- **`approval_required`**: chiunque può inviare una richiesta, ma l'account resta `pending` finché un amministratore non l'approva o la rifiuta.
- **`open`**: chiunque raggiunga l'istanza può registrarsi e accedere subito.

## Inviti e scadenza

Quando crei un invito puoi impostare il numero massimo di utilizzi e la scadenza (`expiresInDays` / `expiresAt`). Puoi revocare subito un invito; non vengono modificati gli account che lo hanno già usato. Se SMTP o un relay email HTTP è configurato, Oryven può spedire direttamente il link d'invito.

## Gestione account

- Approva o rifiuta le richieste in attesa con `approval_required`.
- Disattiva o riattiva gli account. Gli account disattivati non possono accedere né usare chiavi API.
- Avvia un ripristino password. Se l'email non è configurata, l'interfaccia amministrativa mostra un link monouso valido 30 minuti.
