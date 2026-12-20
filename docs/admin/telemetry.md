# Anonymous Telemetry

Oryven includes an **opt-out, strictly anonymous** heartbeat to help maintainers understand how many instances are running and which versions are in use.

## Endpoints & Opt-Out

- **Primary endpoint**: `https://oryven.dpdns.org/v1/heartbeat`
- **Fallback endpoint**: `https://collector-oryven.nloreee.it/v1/heartbeat`
- **Custom override**: Set `TELEMETRY_ENDPOINT` in `.env` to send heartbeats to your own collector.
- **Opt-out**: Set `TELEMETRY_ENABLED=false` in `.env`, **or** toggle **Anonymous Telemetry** off in **Admin → System**.

Telemetry delivery is always non-blocking and fail-silent: if collectors are unreachable, Oryven continues operating normally without errors.

## Exact Payload Sent

Oryven enforces a strict key allowlist before sending any heartbeat. Only these 5 fields are ever transmitted:

```json
{
  "schemaVersion": 1,
  "instanceId": "randomly-generated-anonymous-uuid",
  "appVersion": "1.0.0",
  "activeMediaTypes": ["movie", "tv_show"],
  "timestamp": "2026-12-20T12:00:00.000Z"
}
```

## What Is NEVER Sent

- Usernames, emails, display names, or user counts
- Movie/TV titles, watch history, ratings, notes, or collections
- Hostnames, domains, IP addresses (beyond standard transport), or `.env` secrets
- Installed plugins or custom routes
