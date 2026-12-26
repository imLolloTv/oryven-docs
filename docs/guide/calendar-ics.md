# Release Calendar & ICS Feeds

Oryven tracks upcoming episodes for your ongoing TV shows and anime, as well as upcoming movie releases, in the built-in **Calendar** section (available in both **Agenda** and **Month** views, plus personal **Reminders**):

- **Ignored & Watched Filtering**: Episodes and seasons you have marked as **ignored** (as well as already-watched episodes) are automatically excluded from upcoming calendar entries, **Next Up**, TV completion denominators, and `completedSeasons` statistics.
- **Locale-Aware Formatting**: Dates, weekdays, month headers, and localized movie/episode titles automatically follow your active language via `Intl` formatting.
- **Validated Date Ranges**: Calendar API queries validate requested `from`/`to` date windows to prevent unbounded queries.

## Personal Media Reminders

The **Media Reminders** panel in **Calendar** displays your active (**Upcoming**) and past (**History**) release-driven reminders across movies, whole TV series, specific seasons, and individual episodes. Each title supports one active reminder at a time, with configurable day offsets and notification time. See [Release-Driven Media Reminders](/guide/notifications-pwa#release-driven-media-reminders) for full details.

## Subscribing from External Calendar Apps (Official Plugin)

Subscribable RFC 5545 `.ics` feeds for **Google Calendar**, **Apple Calendar**, **Outlook**, **Thunderbird**, and **Nextcloud** are provided exclusively by the official **ICS Calendar** plugin ([`nloreee/oryven-plugin-ics-calendar`](https://github.com/nloreee/oryven-plugin-ics-calendar)), which uses `ctx.locale` and `ctx.data.getCalendarItems()` for localized titles.

::: warning Upgrading from `v1.0.0-rc.1` / `v1.0.0-rc.2`
The legacy core endpoint `GET /api/v1/calendar/feed.ics` was removed in `v1.0.0` (returns `410 Gone`). Install the official **ICS Calendar** plugin and update your calendar subscription URL to `/api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=ory_pat_…`.
:::

### Step 1 — Install & Activate the ICS Calendar Plugin

1. Open **Admin → Plugins**.
2. Install `https://github.com/nloreee/oryven-plugin-ics-calendar` (or upload the release `.zip`), approve its permissions, and click **Approve & Activate**.
3. Optionally configure `calendarName` (default `Oryven Releases`) and `horizonDays` (default `90`, range `7–365`).

### Step 2 — Create a Personal API Key

1. Open **Settings → API Keys & Apps**.
2. Click **Create API Key**, give it a label (e.g. `Apple Calendar`), and grant the **`calendar:read`** scope.
3. Copy the generated `ory_pat_…` key (shown once).

### Step 3 — Subscribe in Your Calendar App

Use the plugin feed URL with `?token=ory_pat_...` (you can also copy it directly from the **ICS Calendar** sidebar page):

```text
https://<your-oryven-domain>/api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=ory_pat_...
```

- **Apple Calendar (macOS / iOS)**: *File → New Calendar Subscription…* (or *Settings → Calendar → Accounts → Add Subscribed Calendar*) and paste the URL.
- **Google Calendar**: *Other calendars → `+` → From URL* and paste the URL.
- **Outlook**: *Add calendar → Subscribe from web* and paste the URL.

### Revoking Access

Because calendar subscriptions authenticate with a revocable Personal API Key, you can revoke access immediately at any time from **Settings → API Keys & Apps** by deleting that key without affecting your password or active sessions.
