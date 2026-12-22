# Sviluppare un plugin

I plugin sono repository indipendenti e devono rispettare il manifest del Plugin SDK. Definisci ID, versione, SDK richiesto e permessi minimi; includi tutti i file dichiarati nel bundle.

Le installazioni da GitHub e ZIP controllano ora i file obbligatori del bundle. Per l'autenticazione esterna, dichiara `auth.session` e usa `ctx.auth` solo per la capacità richiesta. I segreti dell'istanza devono restare mediati dal runtime Oryven.

Consulta la [guida tecnica completa in inglese](/plugins/developing) per struttura, API e procedure di test.
