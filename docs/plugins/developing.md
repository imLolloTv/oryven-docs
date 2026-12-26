# Building a Plugin

This guide documents the **Oryven Plugin SDK `0.2.0`** contract enforced by Oryven Core.

## Quick Start with `@oryven/create-oryven-plugin`

You can scaffold a valid starter plugin using the workspace CLI:

```bash
bunx @oryven/create-oryven-plugin oryven-plugin-hello "Hello Plugin"
```

This generates an immediately installable structure:

- `oryven-plugin.json` — Valid manifest targeting `sdkVersion: "0.2.0"`, `author: { name }`, `oryvenVersion: { min: "0.1.0" }`, and dot-notation permissions (`["library.read", "ui.register"]`).
- `package.json` — Minimal ES module package metadata.
- `ui/index.html` — Bundled UI extension linked to `/api/v1/plugins/theme.css`.
- `README.md` — Installation instructions for **Admin → Plugins** (GitHub URL or `.zip`).

## Manifest (`oryven-plugin.json`)

Every plugin must include `oryven-plugin.json` at the root of the repository or `.zip` archive (`plugin.json` is also accepted as a fallback, though `oryven-plugin.json` is preferred).

### Required Fields

- `id`: Lowercase slug (`^[a-z][a-z0-9-]{2,63}$`)
- `name`: Display name
- `description`: Short summary
- `version`: Exact SemVer (e.g. `"1.0.0"`)
- `author`: **Object** `{ "name": "Your Name", "url": "https://..." }` (`url` is optional)
- `oryvenVersion`: `{ "min": "0.1.0" }` (optional `max`)
- `sdkVersion`: Exact SemVer matching the host SDK — **`"0.2.0"`** (no `^` prefix)

### Complete Valid Example

```json
{
  "id": "oryven-plugin-example",
  "name": "Example Plugin",
  "description": "Demonstrates a valid Oryven SDK 0.2.0 plugin manifest.",
  "version": "1.0.0",
  "repositoryUrl": "https://github.com/example/oryven-plugin-example",
  "author": {
    "name": "Example Author",
    "url": "https://github.com/example"
  },
  "oryvenVersion": {
    "min": "0.1.0"
  },
  "sdkVersion": "0.2.0",
  "permissions": [
    "library.read",
    "ui.register"
  ],
  "configSchema": [
    {
      "key": "accentLabel",
      "label": "Header Label",
      "description": "Optional label displayed inside the plugin page.",
      "type": "string",
      "required": false
    }
  ],
  "events": [],
  "jobs": [],
  "routes": [],
  "allowedDomains": [],
  "uiExtensions": [
    {
      "id": "example-page",
      "point": "navigation.item",
      "title": "Example",
      "description": "Standalone plugin page shown in the sidebar and /plugins.",
      "entryPath": "ui/index.html"
    }
  ],
  "clientScripts": [],
  "dependencies": []
}
```

## Permissions (`PLUGIN_PERMISSIONS`)

All permissions use **dot-notation**. Oryven defines **22 permissions**, of which **10 are sensitive** (flagged with a warning badge in **Admin → Plugins**):

| Permission | Sensitive | Description |
| --- | --- | --- |
| `media.read` | No | Read movies, TV shows, seasons, and episode metadata. |
| `media.write` | **Yes** | Create or update catalog metadata records. |
| `library.read` | No | Read a user's tracked library items and watch status. |
| `library.write` | **Yes** | Add, update, or remove items in a user's library. |
| `activity.read` | No | Read watch history, partial playback progress, and ratings. |
| `activity.write` | **Yes** | Log watches, update playback progress, or modify activity records. |
| `collections.read` | No | Read a user's personal or shared collections. |
| `collections.write` | **Yes** | Create or modify collections and their items. |
| `calendar.read` | No | Read upcoming movie and episode release dates for a user. |
| `tmdb.read` | No | Perform read-only GET requests against TMDB v3 endpoints using the instance's `TMDB_API_KEY` without exposing the key. |
| `users.read` | No | Read basic profile metadata (username, locale, role). |
| `storage.read` | No | Read key-value entries inside this plugin's isolated storage namespace. |
| `storage.write` | No | Write or delete key-value entries inside this plugin's isolated storage namespace. |
| `events.subscribe` | No | Receive notifications when core domain events occur. |
| `events.emit` | **Yes** | Publish realtime updates to connected clients on the Oryven event bus. |
| `jobs.schedule` | No | Register recurring background jobs with bounded execution limits. |
| `api.routes` | **Yes** | Expose custom HTTP endpoints under `/api/v1/p/<plugin-id>/*`. |
| `network.fetch` | **Yes** | Perform outbound HTTP requests to domains allowlisted in `allowedDomains`. |
| `notifications.write` | **Yes** | Create in-app notifications for users. |
| `ui.register` | No | Add pages, settings panels, or media detail sections inside Oryven. |
| `ui.script` | **Yes** | Load custom JavaScript bundles in the browser (requires explicit admin review). |
| `auth.session` | **Yes** | Inspect reverse-proxy/SSO request headers, resolve or provision external identities, bind them to existing accounts, and establish Oryven sessions. |

## Configuration & Secrets (`configSchema`)

Declare user/admin configuration fields in `configSchema` using types: `string`, `number`, `boolean`, `secret`, `url`, or `select` (with `options: [...]`).

- Fields with `type: "secret"` are stored server-side and never returned in plaintext to browsers.
- Server handlers read non-secret config from `ctx.config` and secrets via `await ctx.getSecret("key")`.

## Custom API Routes (`/api/v1/p/<pluginId>/*`)

Requires the `api.routes` permission. Declare each route in `routes`:

- `method`: `GET`, `POST`, `PUT`, `PATCH`, or `DELETE`
- `path`: Sub-path starting with `/` (e.g. `/feed.ics` or `/items/:id`)
- `auth`:
  - `user`: Authenticated Oryven session or Personal API Key
  - `admin`: `ADMIN` or `OWNER` role required
  - `token`: Personal API Key via `?token=ory_pat_…` or `Authorization: Bearer …`
  - `public`: Unauthenticated (only after explicit admin approval)
- `handler` (bundled JS/MJS file inside the plugin) or `upstreamPath`
- `rateLimitPerMinute`: Per-route rate limit (`1`–`600`, default `60`)

Route handlers receive `(req, ctx)` where `ctx` exposes:

- `ctx.locale`, `ctx.userId`, and `ctx.isAdmin` — read-only request context (resolves effective user locale from `users.locale` → instance default → `Accept-Language`)
- `ctx.config` and `ctx.getSecret(key)` (`secret` fields are masked on config reads and never exposed to browsers)
- `ctx.storage` (`get`, `set`, `delete`, `list` with `"global"` or `"user"` scope; requires `storage.read` / `storage.write`)
- `ctx.data` (`getCalendarItems(from, to)`, `getLibrary({ limit, status })`, `getActivity({ limit })`, `getCollections()` — titles and episode names are automatically localized via `ctx.locale`)
- `ctx.tmdb` (`isConfigured()`, `get(path, params)` — requires `tmdb.read`, injects the instance's `TMDB_API_KEY` server-side)
- `ctx.auth` (`resolveOrProvisionIdentity(input)`, `bindIdentityToCurrentUser(input)`, `getCurrentIdentityStatus(issuerSuffix?)`, `unbindIdentityFromCurrentUser(issuerSuffix?)` — requires `auth.session`)
- `ctx.fetch(url, init)` — requires `network.fetch` and enforces `allowedDomains` + SSRF blocking
- `ctx.events.emit(type, payload, targetUserId)` — requires `events.emit`; restricted to `plugin.event` and `plugin.<pluginId>.*` to prevent spoofing core domain events

### External Authentication & Session Plugins (`auth.session`)

Plugins with the sensitive `auth.session` permission approved by an administrator can implement external/reverse-proxy authentication providers (such as reverse-proxy identity headers or custom SSO gateways) without modifying Oryven Core:

- **Sanitized Request Headers**: When `auth.session` is approved, `req.headers` includes incoming non-credential HTTP headers (such as `remote-user-id`, `remote-email`, or custom proxy verification headers). `cookie`, `authorization`, and `proxy-authorization` are always stripped.
- **Scoped Identity Isolation**: External identities are stored in `user_identities` under a host-enforced issuer namespace (`plugin:<pluginId>` or `plugin:<pluginId>:<issuerSuffix>`), preventing plugins from colliding with OIDC issuers or other plugins.
- **Safe Email Matching**: `ctx.auth.resolveOrProvisionIdentity(...)` defaults to `autoLinkByEmail: false`, returning `{ status: "binding_required", existingEmail }` when an email matches an existing local account so the user can explicitly sign in and call `ctx.auth.bindIdentityToCurrentUser(...)`.
- **Host-Managed Session Cookies**: When `resolveOrProvisionIdentity(...)` succeeds, Oryven Core creates the hashed session record and attaches the `HttpOnly` session cookie to the HTTP response — plugins never handle raw session tokens.
- **Browser Auth Sync Events**: Client scripts (`ui.script`) can dispatch `window.dispatchEvent(new CustomEvent("oryven:auth-changed"))` to refresh the SPA authentication state after establishing a session, and listen for `oryven:auth-logout` to respect explicit user sign-outs.

## Core Domain Events & Scheduled Jobs

Oryven emits **18 core event types** (`CORE_EVENT_TYPES`):

`media.created`, `media.updated`, `library.item.added`, `library.item.updated`, `library.item.removed`, `activity.created`, `activity.updated`, `activity.deleted`, `playback.progress`, `collection.created`, `collection.updated`, `notification.created`, `user.created`, `plugin.activated`, `plugin.deactivated`, `plugin.updated`, `plugin.event`, `system.update.available`.

- Declare subscribed event types in `events` and a server-side module path in `eventHandler` (requires `events.subscribe`).
- **Note on ratings & reviews**: There are currently no separate `rating.created` or `review.created` event types — subscribe to `library.item.updated` to react to rating and note changes.
- Recurring background tasks can be declared in `jobs` (`id`, `description`, `schedule`, `timeoutMs`, `maxRetries`) with `jobs.schedule`.

## UI Extensions

Declare UI extensions in `uiExtensions` (requires `ui.register`) targeting one of the **6 official extension points**:

| Extension Point | Where It Renders |
| --- | --- |
| `settings.page` | Listed as a standalone page in `/plugins` (optional `adminOnly: true`) |
| `navigation.item` | Shown in the sidebar (*Active Plugins*) and listed in `/plugins` |
| `media.detail.actions` | Compact plugin action(s) in the Movie/TV Show hero action row alongside Oryven's built-in actions |
| `media.detail.section` | Full-width section embedded below the main Movie and TV Show details |
| `dashboard.widget` | Embedded on the Home dashboard |
| `media.context.action` | Contextual action on media items |

Both `media.detail.actions` and `media.detail.section` receive the same contextual bindings: `context.mediaType` (`movie` or `tv`), `context.tmdbId`, `context.mediaId`, `context.title`, `context.locale`, and `context.extensionId`.

Set `adminOnly: true` on an extension that should only appear for `ADMIN` and `OWNER` users; the API omits those extensions for standard users.

### Bundled HTML Iframes (`entryPath`)

Point `entryPath` to an HTML file inside your plugin (e.g. `"ui/index.html"`). Include `<link rel="stylesheet" href="/api/v1/plugins/theme.css" />` to inherit Oryven's exact design tokens; Oryven serves plugin UI assets with strict CSP headers and automatically injects `/api/v1/plugins/ui-kit.js` for styled custom dropdowns and iframe auto-resizing (`oryven:resize`).

### Declarative Native UI (`declarativeUi` / `uiSchemaPath`)

Instead of an iframe, a UI extension can declare a native Oryven UI schema (`schemaVersion: 1`) using `page`, `card`, `stack`, `input`, `select`, `toggle`, and `button` nodes with built-in actions (`route`, `saveConfig`, `copy`, `link`). Today, **Watch Providers** uses `declarativeUi` for its region settings page.

- **Bundled Button Icons (`iconPath`)**: Declarative `button` nodes may set `iconPath` to a safe relative path bundled inside the plugin archive (for example `ui/logo.svg`). Oryven serves the decorative icon through the plugin asset endpoint beside the accessible button label.
- **Missing-Config Link Guard**: Declarative `link` actions that interpolate plugin config placeholders are automatically guarded in the UI when the required config value is unset.

### Client Scripts (`clientScripts`)

For advanced browser integrations, plugins may declare `clientScripts` (`id`, `entryPath`, `publicAssets`), gated behind the sensitive `ui.script` permission.

## Localized Manifests & Community Language Packs

### Localized Plugin Manifests (`locales`)

Plugins can declare optional `locales` overrides in `oryven-plugin.json` to translate their `name`, `description`, `configSchema` labels, and `uiExtensions` titles. Oryven resolves these server-side according to the active request locale.

### Data-Only Community Language Packs (`languagePacks`)

Additional UI languages can be distributed as **data-only language pack plugins** without modifying Oryven Core:

1. Generate a template dictionary from the canonical English dictionary in the Oryven repository:

```bash
bun scripts/generate-language-pack.ts --locale fr --out ./locales/fr.json
```

2. Declare `languagePacks` in `oryven-plugin.json`. Language pack plugins are strictly **data-only** (no executable `routes`, `eventHandler`, or `clientScripts`) and cannot override the built-in `en` locale.
3. On install, Oryven validates the pack JSON structure. Once activated, packs are served via `GET /api/v1/i18n/packs` and `GET /api/v1/i18n/packs/:code`, automatically appearing in **Settings → Language** and **Admin → Default Language**.
