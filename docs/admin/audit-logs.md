# System & Audit Logs

Oryven includes a persistent **System Log & Audit Log** accessible exclusively to administrators under **Admin Console → Logs** (`/admin/logs`).

## What Is Recorded

### Audit Log (`logType = "audit"`)

- **Authentication & Account**: local login, registration, logout, logout-all, password reset requested/completed, personal API key created/revoked.
- **User Administration**: account approval/rejection, role changes, suspension/reactivation, account deletion, admin-initiated password reset.
- **Invites**: invite created, invite emailed, invite redeemed, invite revoked, invite deleted.
- **Instance Configuration**: registration mode changes, default instance language changes, telemetry toggle, SMTP/relay settings updated, test emails sent.
- **Plugins**: plugin enabled/permissions approved, disabled, uninstalled.

### System Log (`logType = "system"`)

- Instance startup events (version, environment, OIDC status)
- Email/SMTP delivery failures
- Unhandled internal server errors (`5xx`)

## Filtering & Search

The Admin Logs console supports filtering by:

- **Log type** (`All`, `Audit`, `System`)
- **Severity** (`info`, `warn`, `error`, `critical`)
- **Category** (`auth`, `users`, `invites`, `instance`, `email`, `plugins`, `moderation`, `system`)
- **Actor username**
- **Date range** (`from` / `to`)
- **Free-text search** across message, action, actor, and target ID

## Privacy & Secret Redaction

Every log entry passes through `sanitizeLogMetadata()` before reaching PostgreSQL. Keys matching `password`, `secret`, `token`, `apiKey`, `authorization`, `cookie`, `hash`, `smtpPassword`, `relayApiKey`, or `clientSecret` are recursively redacted to `[REDACTED]`.
