# Release Calendar & ICS Feeds

Oryven tracks upcoming episodes for your ongoing TV shows and anime, as well as upcoming movie releases, in the **Calendar** section (available in both **Agenda** and **Month** views, plus personal **Reminders**).

## Subscribing from External Calendar Apps

You can subscribe to your Oryven release schedule in **Google Calendar**, **Apple Calendar**, **Outlook**, **Thunderbird**, or **Nextcloud** using RFC 5545 `.ics` feeds.

Oryven supports **two** ways to subscribe — pick **one** depending on your needs:

| Method | Endpoint | Token Type | When to Choose |
| --- | --- | --- | --- |
| **Core ICS Feed** *(built-in)* | `GET /api/v1/calendar/feed.ics?token=<KEY>` | Personal API Key (`ory_pat_…` with `calendar:read`) | Zero plugins required; works out of the box. |
| **ICS Calendar Plugin** *(official plugin)* | `GET /api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=<KEY>` | Personal API Key (`ory_pat_…` with `calendar:read`) | Adds customizable calendar name, lookahead horizon (`horizonDays`), and an interactive export/subscription page in the sidebar. |

### Step 1 — Create a Personal API Key

1. Open **Settings → API Keys & Apps**.
2. Click **Create API Key**, give it a label (e.g. `Apple Calendar`), and grant the **`calendar:read`** scope.
3. Copy the generated `ory_pat_…` key (shown once).

### Step 2 — Subscribe in Your Calendar App

Use the feed URL with `?token=ory_pat_...`:

- **Apple Calendar (macOS / iOS)**: *File → New Calendar Subscription…* (or *Settings → Calendar → Accounts → Add Subscribed Calendar*) and paste the URL.
- **Google Calendar**: *Other calendars → `+` → From URL* and paste the URL.
- **Outlook**: *Add calendar → Subscribe from web* and paste the URL.

### Revoking Access

Because calendar subscriptions authenticate with a revocable Personal API Key, you can revoke access at any time from **Settings → API Keys & Apps** by deleting that key without affecting your password or other sessions.
