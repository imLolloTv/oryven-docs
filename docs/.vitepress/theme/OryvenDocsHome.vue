<script setup lang="ts">
import { computed, ref } from "vue";
import { useData } from "vitepress";

const { lang } = useData();
const isItalian = computed(() => lang.value === "it-IT");

const copied = ref(false);

const dockerSnippet = `git clone https://github.com/imLolloTv/oryven.git
cd oryven
cp .env.example .env
docker compose -f docker-compose.prod.yml up -d`;

async function copyDocker() {
  try {
    await navigator.clipboard.writeText(dockerSnippet);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1800);
  } catch {
    copied.value = false;
  }
}

const sections = computed(() => isItalian.value ? [
  {
    title: "Installazione e gestione",
    summary: "Avvia l'istanza con Docker Compose, configura l'ambiente e gestisci gli aggiornamenti.",
    links: [
      { label: "Introduzione", href: "/it/guide/introduzione", note: "Funzioni e struttura di Oryven" },
      { label: "Installazione Docker", href: "/it/guide/installazione-docker", note: "Stack di produzione e reverse proxy" },
      { label: "Configurazione (.env)", href: "/it/guide/configurazione", note: "Database, TMDB/AniList, accesso e origini" },
      { label: "Primo avvio", href: "/it/guide/primo-avvio", note: "Configurazione iniziale protetta" },
      { label: "Aggiornamenti e backup", href: "/it/guide/aggiornamenti", note: "Release, backup e ripristino" },
    ],
  },
  {
    title: "Uso e funzionalità",
    summary: "Librerie personali, calendario delle uscite, privacy community ed esportazione dei dati.",
    links: [
      { label: "Community e privacy", href: "/it/guide/community", note: "Visibilità, blocchi e moderazione" },
      { label: "Calendario e feed ICS", href: "/it/guide/calendario-ics", note: "Feed RFC 5545 tramite plugin ufficiale" },
      { label: "Importazioni e backup portabili", href: "/it/guide/importazioni", note: "Export JSON e importazioni plugin" },
      { label: "Notifiche push e PWA", href: "/it/guide/notifiche-pwa", note: "VAPID e installazione dell'app" },
    ],
  },
  {
    title: "Amministrazione e sicurezza",
    summary: "Controllo degli accessi, provider di identità, email e isolamento dei dati.",
    links: [
      { label: "Utenti, ruoli e inviti", href: "/it/admin/utenti-e-inviti", note: "Registrazioni aperte, su invito o approvate" },
      { label: "Buone pratiche di sicurezza", href: "/it/admin/sicurezza", note: "Hardening, proxy e PostgreSQL RLS" },
      { label: "Configurazione OIDC / SSO", href: "/it/admin/oidc-sso", note: "PKCE insieme agli account locali" },
      { label: "Email e SMTP", href: "/it/admin/email-smtp", note: "Inviti, notifiche e relay" },
      { label: "Log di sistema e audit", href: "/it/admin/log-audit", note: "Mutazioni e accessi negati" },
      { label: "Telemetria anonima", href: "/it/admin/telemetria", note: "Dati inviati e disattivazione" },
    ],
  },
  {
    title: "Plugin e riferimenti",
    summary: "Plugin isolati, API REST e architettura della piattaforma.",
    links: [
      { label: "Architettura dei plugin", href: "/it/plugins/panoramica", note: "Manifest, permessi e runtime isolato" },
      { label: "Plugin ufficiali", href: "/it/plugins/ufficiali", note: "Discord, ICS Calendar e altre integrazioni" },
      { label: "Sviluppare un plugin", href: "/it/plugins/sviluppo", note: "Guida al Plugin SDK TypeScript 0.2.0" },
      { label: "API REST e chiavi API", href: "/it/reference/api", note: "OpenAPI 3.1 e token con scope" },
      { label: "Architettura e RLS", href: "/it/reference/architettura", note: "Monorepo e tabelle isolate" },
    ],
  },
] : [
  {
    title: "Deploy & Operate",
    summary: "Bring an instance online with Docker Compose, configure environment variables, and manage upgrades.",
    links: [
      { label: "Introduction", href: "/guide/introduction", note: "What Oryven does and how it is structured" },
      { label: "Docker Deployment", href: "/guide/docker-deployment", note: "Production compose stack and reverse proxy" },
      { label: "Configuration (.env)", href: "/guide/configuration", note: "Database, TMDB/AniList, auth, and origins" },
      { label: "First-Time Setup", href: "/guide/first-setup", note: "Protected /setup bootstrap flow" },
      { label: "Upgrading & Backups", href: "/guide/upgrading", note: "In-app update checks and pg_dump backups" },
    ],
  },
  {
    title: "Daily Use & Features",
    summary: "How personal libraries, release schedules, local community privacy, and portable exports work.",
    links: [
      { label: "Community & Privacy", href: "/guide/community", note: "Per-section visibility, blocks, and moderation" },
      { label: "Release Calendar & ICS", href: "/guide/calendar-ics", note: "RFC 5545 feeds via the official ICS plugin" },
      { label: "Imports & Portable Backups", href: "/guide/imports", note: "v1.0 JSON export/restore and importers" },
      { label: "Notifications & PWA", href: "/guide/notifications-pwa", note: "In-app inbox, Web Push VAPID, and installable PWA" },
    ],
  },
  {
    title: "Administration & Security",
    summary: "Access control, identity providers, email delivery, and database-level isolation.",
    links: [
      { label: "Users, Roles & Invites", href: "/admin/users-and-invites", note: "Open, invite-only, and approval registration" },
      { label: "Security Best Practices", href: "/admin/security", note: "Hardening, CSRF, and PostgreSQL RLS" },
      { label: "OIDC / SSO Setup", href: "/admin/oidc-sso", note: "PKCE identity binding alongside local accounts" },
      { label: "Email & SMTP", href: "/admin/email-smtp", note: "Transactional invites and notifications" },
      { label: "System & Audit Logs", href: "/admin/audit-logs", note: "Global mutation and denied-access trail" },
      { label: "Privacy, Legal & Sub-Processors", href: "/admin/privacy-and-legal", note: "Zero telemetry, /legal notices, and sub-processors" },
    ],
  },
  {
    title: "Plugins & Reference",
    summary: "Out-of-process extension model, REST API authentication, and internal architecture.",
    links: [
      { label: "Plugin Architecture", href: "/plugins/overview", note: "Manifests, scopes, and isolated runtimes" },
      { label: "Official Plugins", href: "/plugins/official-plugins", note: "Discord, Watch Providers, ICS Calendar, Wrapped" },
      { label: "Building a Plugin", href: "/plugins/developing", note: "TypeScript Plugin SDK 0.2.0 guide" },
      { label: "REST API & API Keys", href: "/reference/api", note: "OpenAPI 3.1 endpoints and scoped tokens" },
      { label: "Architecture & RLS", href: "/reference/architecture", note: "Monorepo layout and 18 RLS-enforced tables" },
    ],
  },
]);
</script>

<template>
  <main class="oryven-docs-home">
    <section class="hero-band">
      <div class="hero-grid">
        <div class="hero-copy">
          <h1 class="hero-title">
            Oryven <span class="hero-italic">{{ isItalian ? "Manuale" : "Manual" }}</span>
          </h1>
          <p class="hero-lead">
            {{ isItalian
              ? "Guida all'installazione, all'amministrazione e ai plugin di Oryven: archivio multimediale open source e self-hosted con isolamento PostgreSQL Row-Level Security."
              : "Deployment, administration, and plugin reference for Oryven — an open-source, self-hosted media archive backed by PostgreSQL Row-Level Security." }}
          </p>
          <div class="hero-actions">
            <a :href="isItalian ? '/it/guide/introduzione' : '/guide/introduction'" class="btn-primary">{{ isItalian ? "Apri la guida" : "Read the Guide" }}</a>
            <a :href="isItalian ? '/it/guide/installazione-docker' : '/guide/docker-deployment'" class="btn-secondary">{{ isItalian ? "Installazione Docker" : "Docker Deployment" }}</a>
            <a
              href="https://github.com/imLolloTv/oryven"
              target="_blank"
              rel="noreferrer"
              class="btn-link"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div class="hero-terminal">
          <div class="terminal-bar">
            <span class="terminal-label">{{ isItalian ? "avvio rapido · docker compose" : "quickstart · docker compose" }}</span>
            <button type="button" class="copy-btn" @click="copyDocker">
              {{ copied ? (isItalian ? "Copiato" : "Copied") : isItalian ? "Copia" : "Copy" }}
            </button>
          </div>
          <pre class="terminal-code"><code>{{ dockerSnippet }}</code></pre>
        </div>
      </div>

      <dl class="spec-strip">
        <div>
          <dt>{{ isItalian ? "Versione" : "Release" }}</dt>
          <dd>v1.1.0</dd>
        </div>
        <div>
          <dt>{{ isItalian ? "Isolamento" : "Isolation" }}</dt>
          <dd>18 PostgreSQL RLS tables</dd>
        </div>
        <div>
          <dt>Plugin SDK</dt>
          <dd>0.2.0 (Apache-2.0)</dd>
        </div>
        <div>
          <dt>{{ isItalian ? "Licenza core" : "Core License" }}</dt>
          <dd>AGPL-3.0-only</dd>
        </div>
      </dl>
    </section>

    <section class="index-band" :aria-label="isItalian ? 'Indice della documentazione' : 'Documentation Index'">
      <div class="index-grid">
        <div v-for="section in sections" :key="section.title" class="index-group">
          <h2 class="group-title">{{ section.title }}</h2>
          <p class="group-summary">{{ section.summary }}</p>
          <ul class="group-links">
            <li v-for="item in section.links" :key="item.href">
              <a :href="item.href" class="index-link">
                <span class="link-label">{{ item.label }}</span>
                <span class="link-note">{{ item.note }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.oryven-docs-home {
  max-width: 1152px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 5rem;
}

@media (min-width: 768px) {
  .oryven-docs-home {
    padding: 4rem 2rem 6rem;
  }
}

.hero-band {
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 2.5rem;
}

.hero-grid {
  display: grid;
  gap: 2.25rem;
  align-items: start;
}

@media (min-width: 960px) {
  .hero-grid {
    grid-template-columns: 6.2fr 5.8fr;
    gap: 2.75rem;
  }
}

.hero-title {
  font-family: var(--oryven-font-display);
  font-weight: 400;
  font-size: clamp(3rem, 6vw, 4.5rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  margin: 0;
}

.hero-italic {
  font-style: italic;
  color: var(--vp-c-brand-1);
}

.hero-lead {
  margin-top: 1.25rem;
  max-width: 36rem;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.hero-actions {
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 1.1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.btn-primary {
  background-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}

.btn-primary:hover {
  background-color: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text);
}

.btn-secondary {
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
}

.btn-link {
  padding: 0.5rem 0.6rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.btn-link:hover {
  color: var(--vp-c-text-1);
}

.hero-terminal {
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background-color: var(--vp-c-bg-alt);
  overflow: hidden;
}

.terminal-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.9rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.terminal-label {
  font-family: var(--vp-font-family-mono);
  font-size: 0.7rem;
  color: var(--vp-c-text-3);
}

.copy-btn {
  font-family: var(--vp-font-family-mono);
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  border-radius: 5px;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  background: transparent;
  cursor: pointer;
}

.copy-btn:hover {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.terminal-code {
  margin: 0;
  padding: 0.95rem 1.05rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
  line-height: 1.65;
  color: var(--vp-c-text-1);
}

.spec-strip {
  margin: 2.5rem 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .spec-strip {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.spec-strip dt {
  font-size: 0.72rem;
  color: var(--vp-c-text-3);
  margin: 0;
}

.spec-strip dd {
  margin: 0.25rem 0 0;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.index-band {
  padding-top: 2.75rem;
}

.index-grid {
  display: grid;
  gap: 2.5rem 3rem;
}

@media (min-width: 768px) {
  .index-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.group-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.group-summary {
  margin: 0.35rem 0 1rem;
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.group-links {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--vp-c-divider);
}

.group-links li {
  border-bottom: 1px solid var(--vp-c-divider);
}

.index-link {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.72rem 0.25rem;
  text-decoration: none;
  transition: padding-left 140ms ease;
}

.index-link:hover {
  padding-left: 0.45rem;
}

.link-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.index-link:hover .link-label {
  color: var(--vp-c-brand-1);
}

.link-note {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}
</style>
