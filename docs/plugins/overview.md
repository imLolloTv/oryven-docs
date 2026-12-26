# Plugin Architecture

Oryven ships with **zero built-in plugins**. All third-party integrations, custom export formats, webhook senders, and external metadata extensions live in external plugins built against **`@oryven/plugin-sdk` (`0.2.0`)**.

## Core vs. Plugin Architectural Rule

Oryven Core is **never** modified to implement a plugin-specific feature. Instead, when a plugin needs a capability that core does not yet expose, Oryven extends the generic, permission-gated Plugin API:

- Namespaced custom HTTP routes (`/api/v1/p/<pluginId>/*`, gated by `api.routes`)
- Mediated host APIs that protect instance secrets (e.g., `tmdb.read` injects `TMDB_API_KEY` server-side without ever exposing it to plugins or browsers)
- Isolated per-plugin key-value storage (`storage.read` / `storage.write`, `global` and `user` scopes)
- Server-side domain event dispatching (`events.subscribe` + `eventHandler`)
- Declarative native UI schemas (`declarativeUi` / `uiSchemaPath` with optional bundled button icons) and themed iframe UI extensions (`ui.register`)
- Data-only **Community Language Packs** (`languagePacks`) and localized plugin manifests (`locales`)

## Installation & Updates

Install plugins from **Admin → Plugins** using either:

- **GitHub Repository URL** (public repositories work out of the box; private repositories are supported after connecting GitHub via OAuth with automatic token refresh or a Personal Access Token), or
- **`.zip` Archive** containing `oryven-plugin.json` (or `plugin.json`) at the archive root.

During installation:

1. For GitHub URLs without an explicit branch or tag, Oryven automatically resolves the repository's default ref or latest release tag before downloading the bundle.
2. Oryven validates the manifest strictly against `@oryven/plugin-sdk` (returning human-readable validation errors and enforcing `oryvenVersion` / `sdkVersion` compatibility), verifies that all declared bundle files (`routes`, `uiExtensions`, `clientScripts`, `eventHandler`, `languagePacks`) exist in the package and pass JSON/asset checks prior to activation, and blocks installation if the archive contains zero bundled files (`bundledFiles: 0`).
3. Plugins start in an inactive state until an administrator reviews the requested permissions (with explicit warning badges on the **10 sensitive permissions**) and clicks **Approve & Activate**. Existing configuration is preserved safely across reinstalls/upgrades, and `secret` fields are masked on reads.
4. For GitHub-installed plugins, Oryven checks for updates automatically, shows a notification badge on **Admin**, and displays the plugin's changelog (from `CHANGELOG.md`, manifest, or GitHub Releases) **before** applying an update, along with a direct link to the repository.

## Trust Model

- Plugins have **zero direct PostgreSQL access** and interact with Oryven through mediated APIs and revocable scoped tokens (`oryven_plg_…`).
- Bundled plugin UI extensions render inside same-origin iframes (and optional `clientScripts` gated by `ui.script` execute in the browser). Therefore, **installed plugins are trusted code explicitly approved by the instance administrator**. Only install plugins from sources you trust and review sensitive permissions carefully.

## Licensing

- **`@oryven/plugin-sdk`** is licensed under **Apache-2.0**, so third-party plugin authors may license their own plugins under any license they choose.
- **Oryven Core** and **Oryven Docs** are licensed under **AGPL-3.0**.
