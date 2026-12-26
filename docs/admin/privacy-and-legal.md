# Privacy, Legal Notices & Sub-Processors

Oryven is designed for private, self-hosted operation with **zero built-in telemetry**.

## Zero Telemetry

Oryven Core **does not send usage telemetry, heartbeats, or analytics** to its maintainers or any third-party collector. No telemetry environment variables or background heartbeat tasks exist in Oryven.

## Instance Legal Page (`/legal`)

Oryven includes a structured, localized **Privacy Policy** and **Terms of Use** page at `/legal` (accessible from the login screen, onboarding flow, settings, and footer).

Instance operators should configure their controller identity in `.env`:

```env
LEGAL_CONTROLLER_NAME="Your Name or Organization"
LEGAL_CONTACT_EMAIL=privacy@example.com
```

When configured, these values are displayed on `/legal` so members know who operates the instance and where to send privacy or data requests.

### Terms Acceptance History

When users complete onboarding or accept updated terms, Oryven records an append-only acceptance entry in `user_terms_acceptances` (isolated per user under PostgreSQL Row-Level Security).

### Self-Service Data Controls

From **Settings → Account** and **Settings → Privacy**, every user can independently:

- Configure per-section profile visibility (`profile`, `library`, `activity`, `reviews`, `collections`, `statistics`).
- Export a portable JSON archive of their personal data (library, watch history, ignored TV items, playback progress, collections, and goals).
- Manage active sessions, Personal API Keys, and account deletion.

## External Providers & Sub-Processors

Depending on which optional integrations an operator enables, Oryven may contact the following external services:

| Provider / Service | Required? | Data That May Be Sent | When Contacted |
| --- | --- | --- | --- |
| **TMDB** | Optional, operator-configured | Server-side search terms and metadata requests; browser requests for poster/backdrop artwork expose the viewer's IP and user agent | Search, metadata import, or artwork display |
| **AniList** | Optional, operator-configured | Server-side anime title and metadata requests | Anime search or metadata sync |
| **GitHub** | Optional, operator-configured | Plugin repository requests and core release checks; linked account token/profile data when GitHub OAuth is configured | Plugin installs, update checks, or GitHub OAuth |
| **Email Provider / Relay** | Optional, operator-configured | Recipient email address and transactional message contents | Sign-in links, password resets, invites, and email notices |
| **Browser Push Service** | Optional, user-enabled | Push subscription endpoint and notification payload routed through the browser vendor | Web Push notifications |
| **Notification Destinations** | Optional, operator-configured | Notification content and configured destination credentials (e.g. webhooks) | Outbound notification delivery |
| **Third-Party Plugins** | Optional, operator-installed | Data accessible through admin-approved permissions; plugins with `network.fetch` may contact allowlisted domains | While the plugin is active |

Operators are responsible for documenting which optional providers are enabled on their instance and maintaining any applicable data-processing notices for their users.
