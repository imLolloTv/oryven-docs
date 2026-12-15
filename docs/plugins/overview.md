# Plugin Architecture

Oryven's plugin system lets administrators extend their instance with external importers, sync bridges, and UI extensions **without risking user data isolation**.

## Key Principles

- **Explicit Permission Approval**: Every plugin declares the exact permissions it needs in `manifest.json` (e.g. `library:write`, `ui.register`, `ui.script`). A plugin cannot run until an admin reviews and explicitly approves its permissions.
- **Scoped Plugin Tokens**: Active plugins receive a dedicated SHA-256 hashed scoped token (`oryven_plg_...`) that can be revoked immediately by disabling or uninstalling the plugin.
- **User Data Preservation**: Uninstalling a plugin removes its code and configuration, while preserving all user media entries and watch history.

## Installing Plugins

From **Admin Console → Plugins**, administrators can install plugins via:

1. **GitHub Repository** (public or private repos via GitHub OAuth or PAT, with built-in update checking and one-click upgrades)
2. **ZIP Bundle Upload** (`.zip` containing `manifest.json` and compiled assets)
