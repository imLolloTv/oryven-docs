# Official Plugins

Oryven maintains **four** official public plugins. None of them are pre-installed — install only the ones you want from **Admin → Plugins** using their GitHub repository URL or release `.zip`.

All four plugins target **Oryven Plugin SDK `0.2.0`** and require Oryven `>= 0.1.0`.

---

## 1. Oryven Wrapped (`v1.2.0`)

- **Repository**: [`imLolloTv/oryven-plugin-wrapped`](https://github.com/imLolloTv/oryven-plugin-wrapped)
- **What it does**: Generates shareable year-in-review **Wrapped** poster cards (**SVG & PNG**) from your watch statistics, hours watched, top genres, and streaks, accessible from the sidebar (*Wrapped*).
- **Permissions**: `activity.read`, `library.read`, `ui.register`
- **Configuration**: Optional `defaultAccent` (`cobalt`, `emerald`, `amber`, `crimson`).

---

## 2. ICS Calendar Export (`v2.0.1`)

- **Repository**: [`imLolloTv/oryven-plugin-ics-calendar`](https://github.com/imLolloTv/oryven-plugin-ics-calendar)
- **What it does**: Provides an interactive **ICS Calendar** sidebar page and a customizable RFC 5545 `.ics` subscription feed at:
  `GET /api/v1/p/oryven-plugin-ics-calendar/feed.ics?token=<ory_pat_…>` (using `auth: "token"`).
- **Permissions**: `api.routes` *(sensitive)*, `calendar.read`, `library.read`, `media.read`, `ui.register`
- **Configuration**: `calendarName` (default `Oryven Releases`) and `horizonDays` (default `90`).

::: tip Core ICS Feed vs. ICS Calendar Plugin
Oryven Core also includes a built-in feed at `GET /api/v1/calendar/feed.ics?token=<ory_pat_…>`. Both use a Personal API Key (`ory_pat_…` with `calendar:read`), but are separate URLs — pick **one** to subscribe to in your calendar app. See [Release Calendar & ICS Feeds](/guide/calendar-ics).
:::

---

## 3. Discord Webhooks (`v2.1.0`)

- **Repository**: [`imLolloTv/oryven-plugin-discord`](https://github.com/imLolloTv/oryven-plugin-discord)
- **What it does**: Automatically sends rich **Discord embeds server-side** (in Italian or English, with the official Oryven logo avatar by default) whenever movies or episodes are watched (`activity.created`) or rated/reviewed (`library.item.updated`). Includes an admin-only settings page and a `POST /api/v1/p/oryven-plugin-discord/test` endpoint to verify delivery.
- **Permissions**: `activity.read`, `library.read`, `events.subscribe`, `api.routes` *(sensitive)*, `network.fetch` *(sensitive; allowlisted to `discord.com` and `discordapp.com`)*, `ui.register`
- **Configuration**: `webhookUrl` (stored encrypted/secret server-side in PostgreSQL), `botUsername`, `language` (`auto`, `it`, `en`), `avatarUrl`, `notifyWatched`, `notifyRatings`.

---

## 4. Watch Providers (`v2.2.0`)

- **Repository**: [`imLolloTv/oryven-plugin-watch-providers`](https://github.com/imLolloTv/oryven-plugin-watch-providers)
- **What it does**: Adds a **Where to Watch** section directly on Movie and TV Show detail pages showing regional streaming, rent, and buy availability with direct platform links. Uses Oryven's mediated **`tmdb.read`** API — **no separate TMDB key is needed** in the plugin. Includes a native declarative UI settings page to choose your default country/region.
- **Permissions**: `api.routes` *(sensitive)*, `tmdb.read`, `media.read`, `library.read`, `ui.register`
- **Configuration**: `defaultRegion` (`IT`, `US`, `GB`, `DE`, `FR`, `ES`, `CA`, `JP`).
