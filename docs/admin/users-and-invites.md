# Users, Roles & Invites

Manage accounts, roles, registration policy, and invite links from **Admin → Users & Invites**.

## Roles

| Role | Capabilities |
| --- | --- |
| `OWNER` | Assigned automatically to the first bootstrapped administrator. Full control over instance settings, roles, plugins, and moderation. |
| `ADMIN` | Full administrative access to users, invites, plugins, moderation, updates, and logs. |
| `MODERATOR` | Access to the moderation queue and community reports. |
| `USER` | Standard member with isolated personal library, watch history, collections, and API keys. |

## Registration Modes

Choose one of the **three** supported registration modes in **Admin → Users & Invites**:

- **`invite_only`** *(default)*: New accounts require a valid invite link.
- **`approval_required`**: New accounts register and wait in `pending` state until an administrator approves or declines them.
- **`open`**: Anyone can register and sign in immediately.

## Registration Invites & Expiration

When creating an invite link:

- **Max Uses**: Limit how many users can redeem the link (single-use or multi-use).
- **Expiration (`expiresInDays` / `expiresAt`)**: Set an expiration window in days so unused invite links expire automatically.
- **Revocation**: Revoke any invite link immediately; existing users who already redeemed it are unaffected.
- **Email Delivery**: If SMTP or HTTP email relay is configured, Oryven can email invite links directly.

## Account Management & Instance Locale

- **Approve / Decline** pending registrations in `approval_required` mode.
- **Deactivate / Reactivate** user accounts (deactivated accounts cannot sign in or use API keys).
- **Trigger Password Reset**: Sends a reset email, or displays a one-time 30-minute reset link in the Admin UI if email is not configured.
- **Default Instance Language**: Administrators (`ADMIN` / `OWNER`) can set the default language for new users and fallback emails via **Admin → System** (`PATCH /api/v1/admin/locale`), choosing from built-in locales or any active Community Language Pack. Individual users can override their own language in **Settings → Language** (validated against built-in locales and active language packs).
