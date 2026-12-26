# Notifications & PWA

Oryven is an installable **Progressive Web App (PWA)** with a real-time **in-app social notifications inbox**, optional **Web Push** notifications, and touch-friendly mobile bottom sheets.

## In-App Social Notifications Inbox

Oryven includes a persistent, RLS-isolated (`user_notifications`) in-app notification inbox updated in real time over WebSockets:

- **Where to find it**: Click the **bell icon** (with unread count badge) in the desktop top bar, or open the **More** menu sheet on mobile to access the animated, safe-area-aware notifications bottom sheet.
- **What triggers notifications**: Release-driven media reminders, friend requests and acceptances, follow requests and acceptances, comments and reactions on your reviews, and moderation/appeal updates.
- **Localized & actionable**: Notification titles are localized dynamically on read to your active language (including language packs), with per-item mark-as-read and **Mark all as read** controls.

## Release-Driven Media Reminders

You can configure personal release reminders directly from any **Movie** or **TV Show** detail page and manage them in **Calendar → Media Reminders**:

- **Flexible Scopes**: Set reminders for **movies**, an **entire TV series** (notifies on every newly airing episode), a **specific season**, or a **single episode**.
- **Release-Driven Timing**: Choose a day offset relative to the official release or air date (**7 days before**, **3 days before**, **1 day before**, **on release day**, or **1 day after**) and your preferred notification time (`HH:MM`). For programmatic/API clients, an explicit `remindAt` timestamp is also honored when provided.
- **One Active Reminder per Title**: Each user can have at most one active (`upcoming`) reminder per title. Clicking the reminder button on a movie or series with an active reminder opens it in edit mode so you can update the scope, timing, or note—or remove it directly.
- **Reliable Background Delivery**: `oryven_worker` atomically evaluates due movie releases and newly aired TV episodes, prevents duplicate sends via `media_reminder_deliveries`, and delivers notifications to both your **in-app bell inbox** and any configured external notification channels (**Discord**, **Telegram**, **Gotify**, **ntfy**, **Apprise**, **Webhook**, **Email SMTP**).

## Installing the PWA

When served over HTTPS:

- **iOS / Safari**: Tap **Share → Add to Home Screen**.
- **Android / Chrome**: Tap the browser menu → **Install app** (or accept the install prompt).
- **Desktop Chrome / Edge**: Click the install icon in the address bar.

On mobile, context menus (available across Home, Next Up, Discover, Library, Collections, and History) open as safe-area bottom sheets without triggering browser long-press text selection.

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
