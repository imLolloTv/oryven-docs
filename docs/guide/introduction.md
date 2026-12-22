# Introduction

**Oryven** is a self-hosted, open-source, multi-user platform for tracking movies, TV shows, and anime. It is built for individuals, families, and small communities who want full ownership of their watch history, ratings, collections, and privacy.

::: info Documentation Language
Oryven's web application supports **English** and **Italian**. The public documentation is available in English and includes an Italian guide for installation, configuration, updates, and plugins.
:::

## Key Capabilities

- **Unified Media Tracking**: Track movies, TV shows, and anime with TMDB and AniList metadata, automatic **Next Up** episode queues, unlimited rewatches, optional watch times (or unknown dates), playback progress, and a `Dropped` status that preserves watch history.
- **Realtime Without Refresh**: A WebSocket hub backed by a transactional `event_outbox` updates open browser tabs automatically when watches, library items, plugins, or notifications change.
- **Multi-User Privacy & PostgreSQL RLS**: Every user's personal library, watch history, collections, goals, reminders, API keys, and push subscriptions are isolated at the database layer using PostgreSQL Row-Level Security (15 RLS-enforced tables).
- **Community & Collaborative Lists**: Granular per-section profile privacy, follow/block/mute controls, reviews, collaborative collections (viewer/editor roles), and built-in moderation & appeals.
- **Release Calendar & ICS Feeds**: Upcoming episodes and releases in agenda or month view, plus subscribable RFC 5545 `.ics` feeds.
- **In-App Updates & Audit Logs**: Built-in GitHub release update checks with changelogs (plus optional webhook-triggered auto-updates for non-breaking releases) and complete API mutation + denied-access audit logging.
- **Core vs. Plugin Separation**: Oryven ships with zero bundled plugins. Core provides generic, permission-gated platform capabilities (custom plugin routes, isolated KV storage, mediated host APIs, domain events, and declarative/iframe UI extensions), while third-party integrations live in external plugins.

## Interface Overview

- **Desktop**: Collapsible left navigation rail grouped into *Tracking* (Home, Discover, Library), *Archive & Insights* (Collections, History, Calendar, Statistics), *Social & Tools* (Community, Plugins & Import), active plugin pages, and Admin Console, paired with a sticky top bar featuring `⌘K` / `Ctrl+K` quick search and **Add a title**.
- **Mobile & PWA**: Installable Progressive Web App with a 4-item bottom navigation dock (*Home*, *Discover*, *Library*, *More*) and a bottom sheet for secondary sections and active plugins.

## Next Steps

1. [Deploy with Docker Compose](/guide/docker-deployment)
2. [Configure `.env` variables](/guide/configuration)
3. [Complete First-Time Setup](/guide/first-setup)
