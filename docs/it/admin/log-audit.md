# Log di sistema e audit

Oryven include una console persistente e ricercabile in **Amministrazione → Log**.

## Copertura API

Il middleware di audit registra automaticamente:

- tutte le mutazioni API (`POST`, `PUT`, `PATCH`, `DELETE`);
- gli accessi negati, inclusi `401`, `403` e i `404` autenticati;
- eventi di dominio come accessi, registrazioni, uso degli inviti, cambi ruolo, installazioni e aggiornamenti plugin, azioni di moderazione e aggiornamenti di sistema.

## Categorie

I log sono classificati in 14 categorie: `auth`, `users`, `invites`, `instance`, `email`, `plugins`, `moderation`, `community`, `library`, `activity`, `collections`, `calendar`, `import` e `system`. Coprono rispettivamente autenticazione, account e ruoli, inviti, impostazioni istanza, email, plugin, moderazione, relazioni community, libreria, visioni, raccolte, calendario, importazioni e operazioni di sistema.

## Conservazione e pulizia

La conservazione predefinita è di **90 giorni**. Puoi impostarla tra 7 e 3.650 giorni con `AUDIT_LOG_RETENTION_DAYS` in `.env`. Le righe scadute vengono eliminate automaticamente ogni giorno.

## Redazione dei segreti

Prima della scrittura su PostgreSQL, Oryven oscura ricorsivamente chiavi sensibili come `password`, `secret`, `token`, `apiKey`, `authorization`, `cookie`, `session`, `credential`, `privateKey`, `smtpPassword`, `relayApiKey`, `accessToken`, `refreshToken` e `clientSecret`, sostituendole con `[REDACTED]`.
