# Building a Plugin

Oryven provides an official SDK (`@oryven/plugin-sdk`) and scaffolding CLI (`@oryven/create-oryven-plugin`) to create your own plugins.

## Manifest Structure

Every plugin must include a `manifest.json` at its root:

```json
{
  "id": "my-awesome-plugin",
  "name": "My Awesome Plugin",
  "version": "1.0.0",
  "description": "Syncs watch history with an external service.",
  "sdkVersion": "1.0.0",
  "permissions": ["ui.register", "library:read", "library:write"],
  "uiExtensions": [
    {
      "id": "settings",
      "point": "navigation.item",
      "title": "My Plugin",
      "entry": "ui/index.html"
    }
  ]
}
```

## Distribution

Package your plugin as a GitHub Release `.zip` asset containing `manifest.json` and any `ui/` assets, then install it directly from **Admin Console → Plugins → Install from GitHub** or **Upload ZIP**.
