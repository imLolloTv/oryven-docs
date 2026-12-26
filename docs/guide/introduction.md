# Introduction

**Oryven** is a self-hosted, open-source, multi-user platform for tracking movies, TV shows, and anime. It is built for individuals, families, and small communities who want full ownership of their watch history, ratings, collections, and privacy.

::: info Documentation Language & Translation
Oryven's web application ships with **English** and **Italian** built in and supports additional **Community Language Packs** as data-only plugins. This documentation is authored in English; you can translate any page on demand using the language menu in the top navigation bar, powered by **Google Translate** (loaded only when you choose another language, while code blocks, commands, and API paths stay in English).
:::

## Key Capabilities

- **Unified Media Tracking**: Track movies, TV shows, and anime with TMDB and AniList metadata, automatic **Next Up** episode queues, the ability to **ignore individual TV seasons or episodes** from progress/Next Up/calendar/stats, unlimited rewatches, optional watch times (or unknown dates), playback progress, and a `Dropped` status that preserves watch history.
- **Realtime Without Refresh**: A WebSocket hub backed by a transactional `event_outbox` updates open browser tabs automatically when watches, playback progress, ignores, library items, plugins, or notifications change.
- **Multi-User Privacy, Zero Telemetry & PostgreSQL RLS**: Oryven sends zero telemetry. Every user's personal library, watch history, ignored TV items, collections, goals, reminders, notifications, API keys, terms acceptances, and push subscriptions are isolated at the database layer using PostgreSQL Row-Level Security (**18 RLS-enforced tables**).
- **Community, Reviews & Collaborative Lists**: Granular per-section profile privacy, protected profiles, follow/friend/block/mute controls, reviews with spoiler toggles, comments & reactions, public/friends/private and collaborative collections (viewer/editor roles), an **in-app social notifications inbox**, and built-in moderation & self-service appeals.
- **Release Calendar & ICS Feeds**: Locale-aware upcoming episodes and movie releases in agenda or month view (filtering ignored and watched episodes), plus subscribable RFC 5545 `.ics` feeds via the official ICS Calendar plugin.
- **In-App Updates & Audit Logs**: Built-in GitHub release update checks with changelogs (plus optional webhook-triggered auto-updates for non-breaking releases) and complete API mutation + denied-access audit logging.
- **Core vs. Plugin Separation**: Oryven ships with zero bundled plugins. Core provides generic, permission-gated platform capabilities (custom plugin routes, isolated KV storage, mediated host APIs, domain events, declarative/iframe UI extensions, and data-only language packs), while third-party integrations live in external plugins.

## Interface Overview

- **Desktop**: Collapsible left navigation rail grouped into *Tracking* (Home, Discover, Library), *Archive & Insights* (Collections, History, Calendar, Statistics), *Social & Tools* (Community, Plugins & Import), active plugin pages, and Admin Console, paired with a sticky top bar featuring `⌘K` / `Ctrl+K` quick search, the **Notifications** bell inbox, and **Add a title**. Right-click context menus are available across Home, Next Up, Discover (including Anime), Library, Collections, and History.
- **Mobile & PWA**: Installable Progressive Web App with a 4-item bottom navigation dock (*Home*, *Discover*, *Library*, *More*), a safe-area bottom sheet for secondary sections, notifications, and active plugins, and touch-friendly bottom-sheet context menus.

## Next Steps

1. [Deploy with Docker Compose](/guide/docker-deployment)
2. [Configure `.env` variables](/guide/configuration)
3. [Complete First-Time Setup](/guide/first-setup)
