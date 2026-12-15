# Email & SMTP Configuration

Configure outgoing email in **Admin Console → System → Email & Notifications** to enable:

- Self-service and admin-initiated **Password Reset** emails
- **Registration Invite** emails
- **Welcome** and **Account Approval / Rejection** notifications

All email templates are automatically localized to the recipient's preferred language (falling back to the instance's **Default Language**) and include the Oryven brand mark as an inline MIME CID attachment.

## Providers

### 1. SMTP (Recommended)

Supports both standard transport modes:

- **Implicit TLS (SMTPS)**: Port `465`, enable **Secure / TLS** (`smtpSecure = true`).
- **STARTTLS**: Port `587`, leave **Secure / TLS** unchecked (`smtpSecure = false` — Oryven upgrades automatically via `STARTTLS`).

### 2. HTTP Email Relay

Send JSON email payloads to a custom HTTP relay webhook with Bearer API key authentication.

## Testing & Security

- Click **Send Test Email** to verify end-to-end delivery immediately.
- SMTP passwords and relay API keys are stored server-side only, never returned to the browser, and never written to System or Audit Logs.
- If email delivery is unavailable during an admin password reset, Oryven falls back to displaying a one-time reset link (valid for 30 minutes) directly in the Admin UI.
