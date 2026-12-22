# Email & SMTP Configuration

Configure outgoing email in **Admin Console → System → Email & Notifications** to enable:

- Self-service and admin-initiated **Password Reset** emails
- **Registration Invite** emails
- **Welcome** and **Account Approval / Rejection** notifications

All email templates are automatically localized to the recipient's preferred language (falling back to the instance's **Default Language**). The header loads the Oryven icon over HTTPS, with an HTML/CSS monogram fallback.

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

## Magic Links and Email Changes

When email is enabled, users can request a passwordless sign-in link from the login page. Changing an account email sends a single-use confirmation link to the new address and a security notice to the previous address. These links expire and are rate-limited; a local-password account must verify its current password before changing the address.
