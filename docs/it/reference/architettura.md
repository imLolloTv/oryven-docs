# Architettura e Row-Level Security

## Struttura del monorepo

Oryven è un monorepo Bun e TypeScript composto da applicazioni e pacchetti condivisi:

- **`apps/api`**: server REST e WebSocket Hono con Zod OpenAPI, host plugin, middleware globale di audit e gestione aggiornamenti.
- **`apps/worker`**: processore in background per `event_outbox`, `job_queue`, eventi plugin, job pianificati e notifiche.
- **`apps/web`**: PWA React, Vite e Tailwind servita da Nginx (`oryven_web`).
- **`packages/database`**: schema Drizzle, migrazioni SQL e policy PostgreSQL RLS.
- **`packages/plugin-sdk`**: schema manifest, 21 permessi con notazione a punti, 18 eventi core, UI dichiarativa e tipi TypeScript. SDK `0.2.0`, licenza Apache-2.0.
- **`packages/create-oryven-plugin`**: generatore CLI di plugin compatibili con SDK `0.2.0`.
- **`packages/shared`**, **`packages/config`**, **`packages/api-client`**, **`packages/ui`**: contratti condivisi, validazione env, client API tipizzato e componenti UI.

## Flusso realtime e outbox

Le mutazioni core scrivono record di dominio e una riga `event_outbox` nella stessa transazione PostgreSQL. Il WebSocket `realtimeHub` (`/api/v1/realtime/ws`) invia invalidazioni live ai client connessi; `oryven_worker` distribuisce gli eventi persistiti ai plugin iscritti (`eventHandler`) e ai job in background.

## Row-Level Security di PostgreSQL

`oryven_api` e `oryven_worker` usano il ruolo non superuser `POSTGRES_APP_USER`. Ogni transazione personale imposta `app.current_user_id`; PostgreSQL applica RLS su 15 tabelle:

1. `user_media`
2. `user_sessions`
3. `media_activity`
4. `collections`
5. `collection_items`
6. `user_goals`
7. `user_mutes`
8. `import_jobs`
9. `import_errors`
10. `user_api_keys`
11. `notification_channels`
12. `media_reminders`
13. `user_push_subscriptions`
14. `user_notification_preferences`
15. `user_playback_progress`

Le tabelle del catalogo condiviso (film, serie, stagioni ed episodi) sono leggibili globalmente, così i metadati vengono memorizzati una volta per istanza. Per operazioni collaborative tra utenti il server controlla esplicitamente l'appartenenza prima di elevare i privilegi tramite `withSystemBypassRls`.
