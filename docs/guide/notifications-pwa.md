# Push Notifications & PWA

Oryven is an installable **Progressive Web App (PWA)** with optional Web Push notifications and in-app notification preferences.

## Installing the PWA

When served over HTTPS:

- **iOS / Safari**: Tap **Share → Add to Home Screen**.
- **Android / Chrome**: Tap the browser menu → **Install app** (or accept the install prompt).
- **Desktop Chrome / Edge**: Click the install icon in the address bar.

## Enabling Web Push Notifications (Admin)

Web Push requires a VAPID key pair configured in `.env`:

1. Generate VAPID keys:

```bash
npx web-push generate-vapid-keys
```

2. Add them to `.env`:

```env
VAPID_PUBLIC_KEY=your_public_key_here
VAPID_PRIVATE_KEY=your_private_key_here
VAPID_SUBJECT=mailto:admin@example.com
```

3. Recreate `oryven_api` and `oryven_worker`:

```bash
docker compose -f docker-compose.prod.yml up -d
```

## User Notification Preferences

Each user manages their own channels and triggers in **Settings → Notifications**:

- Enable or disable browser/PWA push subscriptions on each device (stored per user in `user_push_subscriptions` with RLS).
- Choose which events trigger notifications (upcoming release reminders, community activity, system notices).

## Admin Notification Channels

Administrators can configure instance-level notification channels and email delivery in **Admin → System → Email & Notifications**, including SMTP/HTTP email relay and test delivery.
