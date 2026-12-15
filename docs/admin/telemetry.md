# Anonymous Telemetry

Oryven includes an optional, privacy-first anonymous heartbeat to help maintainers understand active versions and deployment sizes.

## What May Be Sent

- Random anonymous instance UUID (stored locally in `ORYVEN_DATA_DIR/telemetry-instance-id`)
- Oryven version string
- Aggregate coarse counts (e.g. approximate user tier)

## What Is NEVER Sent

- Usernames, emails, IP addresses, or hostnames
- Watched titles, ratings, reviews, collections, or notes
- Credentials, tokens, API keys, or plugin secrets

## Opting Out

Telemetry can be disabled at any time via:

1. **Admin Console → System → Anonymous Telemetry** toggle (takes effect immediately, persisted in the database), or
2. Setting `TELEMETRY_ENABLED=false` in `.env`.
