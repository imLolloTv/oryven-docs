# Plugin: architettura e permessi

I plugin estendono Oryven senza incorporare la loro logica specifica nel core. Ogni plugin dichiara i permessi nel manifest; un amministratore li approva prima dell'attivazione. I plugin vengono eseguiti fuori processo e usano token revocabili.

Il Plugin SDK espone capacità generiche, tra cui route HTTP con namespace, storage isolato, eventi, accesso mediato a TMDB e componenti UI dichiarativi. Le route di un plugin sono disponibili sotto `/api/v1/p/<pluginId>/`.

La versione 1.1.0 aggiunge il permesso `auth.session` e `ctx.auth` per integrare sessioni e sincronizzare lo stato di autenticazione con provider esterni. Vedi la guida di [sviluppo plugin](./sviluppo) e la [documentazione completa in inglese](/plugins/overview).
