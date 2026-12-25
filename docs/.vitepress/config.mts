import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Oryven Docs",
  description: "Self-hosted, open-source, multi-user media tracking platform documentation.",
  base: "/",
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    ["meta", { name: "theme-color", content: "#e5a00d" }],
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  ],

  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "Oryven",

    nav: [
      { text: "Guide", link: "/guide/introduction" },
      { text: "Admin", link: "/admin/users-and-invites" },
      { text: "Plugins", link: "/plugins/overview" },
      { text: "API & Architecture", link: "/reference/api" },
      { text: "Contribute", link: "/contributing/docs" },
    ],

    sidebar: [
      {
        text: "Getting Started",
        items: [
          { text: "Introduction", link: "/guide/introduction" },
          { text: "Docker Deployment", link: "/guide/docker-deployment" },
          { text: "Configuration (.env)", link: "/guide/configuration" },
          { text: "First-Time Setup", link: "/guide/first-setup" },
          { text: "Upgrading, Updates & Backups", link: "/guide/upgrading" },
        ],
      },
      {
        text: "User Features",
        items: [
          { text: "Community, Privacy & Moderation", link: "/guide/community" },
          { text: "Release Calendar & ICS Feeds", link: "/guide/calendar-ics" },
          { text: "Imports & Portable Backups", link: "/guide/imports" },
          { text: "Push Notifications & PWA", link: "/guide/notifications-pwa" },
        ],
      },
      {
        text: "Administration",
        items: [
          { text: "Users, Roles & Invites", link: "/admin/users-and-invites" },
          { text: "Security Best Practices", link: "/admin/security" },
          { text: "OIDC / SSO Setup", link: "/admin/oidc-sso" },
          { text: "Email & SMTP", link: "/admin/email-smtp" },
          { text: "System & Audit Logs", link: "/admin/audit-logs" },
          { text: "Privacy, Legal & Sub-Processors", link: "/admin/privacy-and-legal" },
        ],
      },
      {
        text: "Plugins & Ecosystem",
        items: [
          { text: "Plugin Architecture", link: "/plugins/overview" },
          { text: "Official Plugins", link: "/plugins/official-plugins" },
          { text: "Building a Plugin", link: "/plugins/developing" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "REST API & API Keys", link: "/reference/api" },
          { text: "Architecture & RLS", link: "/reference/architecture" },
        ],
      },
      {
        text: "Community & Contributing",
        items: [
          { text: "Contribute to Docs", link: "/contributing/docs" },
          { text: "Contribute to Oryven", link: "/contributing/code" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/imLolloTv/oryven" },
    ],

    search: {
      provider: "local",
    },

    editLink: {
      pattern: "https://github.com/imLolloTv/oryven-docs/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },

    footer: {
      message: "Released under the AGPL-3.0 License.",
      copyright: "Oryven Documentation · Powered by VitePress & GitHub Pages",
    },
  },

  locales: {
    root: {
      label: "English",
      lang: "en-US",
      title: "Oryven Docs",
      description: "Self-hosted, open-source, multi-user media tracking platform documentation.",
      themeConfig: {
        nav: [
          { text: "Guide", link: "/guide/introduction" },
          { text: "Admin", link: "/admin/users-and-invites" },
          { text: "Plugins", link: "/plugins/overview" },
          { text: "API & Architecture", link: "/reference/api" },
          { text: "Contribute", link: "/contributing/docs" },
        ],
      },
    },
    it: {
      label: "Italiano",
      lang: "it-IT",
      link: "/it/",
      title: "Documentazione Oryven",
      description: "Documentazione della piattaforma open source e self-hosted per catalogare film e serie.",
      themeConfig: {
        nav: [
          { text: "Guida", link: "/it/guide/introduzione" },
          { text: "Amministrazione", link: "/it/admin/utenti-e-inviti" },
          { text: "Plugin", link: "/it/plugins/panoramica" },
          { text: "API e architettura", link: "/it/reference/api" },
          { text: "Contribuire", link: "/it/contributing/docs" },
        ],
        sidebar: [
          { text: "Per iniziare", items: [
            { text: "Introduzione", link: "/it/guide/introduzione" },
            { text: "Installazione Docker", link: "/it/guide/installazione-docker" },
            { text: "Configurazione (.env)", link: "/it/guide/configurazione" },
            { text: "Configurazione iniziale", link: "/it/guide/primo-avvio" },
            { text: "Aggiornamenti e backup", link: "/it/guide/aggiornamenti" },
          ]},
          { text: "Uso e funzionalità", items: [
            { text: "Community, privacy e moderazione", link: "/it/guide/community" },
            { text: "Calendario e feed ICS", link: "/it/guide/calendario-ics" },
            { text: "Importazioni e backup portabili", link: "/it/guide/importazioni" },
            { text: "Notifiche push e PWA", link: "/it/guide/notifiche-pwa" },
          ]},
          { text: "Amministrazione", items: [
            { text: "Utenti, ruoli e inviti", link: "/it/admin/utenti-e-inviti" },
            { text: "Sicurezza", link: "/it/admin/sicurezza" },
            { text: "OIDC / SSO", link: "/it/admin/oidc-sso" },
            { text: "Email e SMTP", link: "/it/admin/email-smtp" },
            { text: "Log di sistema e audit", link: "/it/admin/log-audit" },
            { text: "Telemetria anonima", link: "/it/admin/telemetria" },
          ]},
          { text: "Plugin", items: [
            { text: "Architettura", link: "/it/plugins/panoramica" },
            { text: "Plugin ufficiali", link: "/it/plugins/ufficiali" },
            { text: "Sviluppare un plugin", link: "/it/plugins/sviluppo" },
          ]},
          { text: "Riferimento", items: [
            { text: "API REST e chiavi API", link: "/it/reference/api" },
            { text: "Architettura e RLS", link: "/it/reference/architettura" },
          ]},
          { text: "Contribuire", items: [
            { text: "Documentazione", link: "/it/contributing/docs" },
            { text: "Codice", link: "/it/contributing/codice" },
          ]},
        ],
        editLink: {
          pattern: "https://github.com/imLolloTv/oryven-docs/edit/main/docs/:path",
          text: "Modifica questa pagina su GitHub",
        },
        footer: {
          message: "Rilasciato con licenza AGPL-3.0.",
          copyright: "Documentazione Oryven · Realizzata con VitePress e GitHub Pages",
        },
      },
    },
  },
});
