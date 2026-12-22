# Configurazione

Oryven legge la configurazione dal file `.env` usato da Docker Compose. Parti da `.env.example` e cambia almeno le credenziali PostgreSQL e i segreti dell'applicazione prima di esporre l'istanza.

Le integrazioni facoltative includono TMDB, OIDC, SMTP, notifiche push e telemetria anonima. Configura solo i servizi che intendi usare; alcune funzionalità mostrano una configurazione incompleta nella console di amministrazione.

Consulta la [referenza completa delle variabili in inglese](/guide/configuration) per nomi, valori predefiniti e vincoli aggiornati.
