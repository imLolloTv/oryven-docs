# System & Audit Logs

Oryven includes a persistent, searchable **System & Audit Log** console in **Admin → Logs**.

## Complete API Coverage

A global audit middleware automatically records:

- **Every API mutation** (`POST`, `PUT`, `PATCH`, `DELETE`) across the entire platform.
- **Denied accesses**, including `401 Unauthorized`, `403 Forbidden`, and authenticated `404 Not Found` probes.
- Explicit domain events (logins, registrations, invite redemptions, role changes, plugin installs/updates, moderation actions, and system updates).

## Log Categories

Logs are classified into **14 categories**:

| Category | Covers |
| --- | --- |
| `auth` | Sign-ins, logouts, registrations, OIDC callbacks, password resets |
| `users` | User profile updates, role changes, activations/deactivations, API keys |
| `invites` | Registration invite creation, redemption, and revocation |
| `instance` | Instance settings, default locale, legal/system config, core updates |
| `email` | SMTP / HTTP relay configuration and test sends |
| `plugins` | Plugin install, activation, deactivation, update, uninstall, GitHub OAuth/PAT |
| `moderation` | Reports, moderation actions, and appeals |
| `community` | Follows, blocks, mutes, reviews, comments, reactions |
| `library` | Library additions, status changes, ratings, notes |
| `activity` | Logged watches, rewatches, playback progress updates |
| `collections` | Collection creation, edits, collaborator changes |
| `calendar` | Calendar reminders and schedule operations |
| `import` | Import jobs and portable JSON restores |
| `system` | Startup events, background maintenance, system errors |

## Retention & Automatic Pruning

- **Default retention**: **90 days**.
- **Configurable range**: **7 to 3,650 days** via `AUDIT_LOG_RETENTION_DAYS` in `.env`.
- Expired rows are pruned automatically on a daily cadence.

## Automatic Secret Redaction

Before any log entry is persisted to PostgreSQL, Oryven recursively redacts sensitive keys (`password`, `secret`, `token`, `apiKey`, `authorization`, `cookie`, `session`, `hash`, `credential`, `privateKey`, `smtpPassword`, `relayApiKey`, `accessToken`, `refreshToken`, `clientSecret`) to `[REDACTED]`.
