# Telemetria anonima

Oryven include un heartbeat **anonimo e disattivabile** per aiutare i manutentori a stimare quante istanze sono attive e quali versioni vengono usate.

## Endpoint e disattivazione

- **Endpoint primario**: `https://oryven.dpdns.org/v1/heartbeat`
- **Endpoint di fallback**: `https://collector-oryven.nloreee.it/v1/heartbeat`
- **Override personalizzato**: imposta `TELEMETRY_ENDPOINT` in `.env` per usare un collector proprio.
- **Disattivazione**: imposta `TELEMETRY_ENABLED=false` in `.env` oppure disattiva **Telemetria anonima** in **Amministrazione → Sistema**.

L'invio non blocca il servizio e non genera errori se il collector non è raggiungibile.

## Dati inviati

Prima dell'invio viene applicata una allowlist rigorosa. Il payload contiene solo cinque campi:

```json
{
  "schemaVersion": 1,
  "instanceId": "randomly-generated-anonymous-uuid",
  "appVersion": "1.1.0",
  "activeMediaTypes": ["movie", "tv_show"],
  "timestamp": "2026-12-20T12:00:00.000Z"
}
```

Non vengono inviati nomi utente, email, numero di utenti, titoli, cronologia, valutazioni, note, raccolte, host, domini, IP (oltre ai normali dati di trasporto), segreti `.env`, plugin installati o route personalizzate.
