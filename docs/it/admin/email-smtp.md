# Email e SMTP

Configura l'email in uscita da **Amministrazione → Sistema → Email e notifiche** per abilitare email di ripristino password, inviti alla registrazione, benvenuto e approvazione o rifiuto degli account.

I template sono localizzati nella lingua preferita dal destinatario, con fallback alla lingua predefinita dell'istanza. L'intestazione usa l'icona Oryven tramite HTTPS, con monogramma HTML/CSS di fallback.

Se l'email è attiva, gli utenti possono richiedere dalla pagina di accesso un link monouso per entrare senza password. La modifica dell'indirizzo email invia un link di conferma all'indirizzo nuovo e una notifica di sicurezza a quello precedente. I link scadono e hanno limiti di frequenza; per gli account con password locale è necessario verificare la password corrente.

## Provider

### SMTP (consigliato)

- **TLS implicito (SMTPS)**: porta `465`, attiva **Secure / TLS** (`smtpSecure = true`).
- **STARTTLS**: porta `587`, lascia **Secure / TLS** disattivato (`smtpSecure = false`); Oryven negozia STARTTLS automaticamente.

### Relay email HTTP

Puoi inviare un payload JSON a un relay HTTP personalizzato, autenticato con una chiave API Bearer.

## Verifica e sicurezza

- Usa **Invia email di prova** per verificare la consegna.
- Le password SMTP e le chiavi del relay restano solo sul server; non vengono inviate al browser né registrate nei log di sistema o audit.
- Se l'invio non è configurato, il ripristino password amministrativo mostra un link monouso, valido 30 minuti, nell'interfaccia.
