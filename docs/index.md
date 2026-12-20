---
layout: home

hero:
  name: "Oryven"
  text: "Self-hosted media tracking, built for privacy."
  tagline: Track movies, TV shows, and anime across multiple users with PostgreSQL Row-Level Security, realtime WebSocket updates, OIDC/SSO, ICS calendars, and a permission-gated plugin ecosystem.
  image:
    src: /logo.svg
    alt: Oryven
  actions:
    - theme: brand
      text: Get Started
      link: /guide/introduction
    - theme: alt
      text: Docker Deployment
      link: /guide/docker-deployment
    - theme: alt
      text: View on GitHub
      link: https://github.com/imLolloTv/oryven

features:
  - icon: 🎬
    title: Movies, TV & Anime Tracking
    details: Seasons, episodes, smart Next Up, unlimited rewatches, optional watch time or unknown dates, playback progress, and collaborative collections.
  - icon: ⚡
    title: Realtime Updates & In-App Upgrades
    details: WebSocket live sync updates your library, history, and notifications without refreshing, while admins get built-in core and plugin update checks with changelogs.
  - icon: 🔒
    title: Multi-User, PostgreSQL RLS & Complete Audit Logs
    details: Every user's private data is enforced at the database level across 15 PostgreSQL RLS tables, backed by global mutation and denied-access audit logging.
  - icon: 🧩
    title: Permission-Gated Plugin Ecosystem
    details: Install plugins from GitHub or ZIP with explicit permission approval, custom API routes, declarative native UI, mediated TMDB access, and isolated KV storage.
  - icon: 📅
    title: Release Calendar, ICS Feeds & Community
    details: Subscribe to your upcoming releases via RFC 5545 ICS feeds, follow instance members, share reviews with granular privacy controls, and moderate reports.
  - icon: 🔑
    title: Local Auth & Optional OIDC / SSO
    details: Built-in local accounts, open / invite-only / admin-approval registration modes, and optional OIDC PKCE sign-in alongside local credentials.
---
