# First-Time Setup

When Oryven starts against a fresh database, it enters the **`UNINITIALIZED`** state and protects initial administrator creation with a one-time **Setup Token**.

## 1. Retrieve the One-Time Setup Token

For security, Oryven **never prints the raw setup token to container logs**. Instead, it writes the token to `setup-token.txt` with `0600` permissions inside `ORYVEN_DATA_DIR` (`/var/lib/oryven` in Docker, backed by the `storage-data` volume), and stores only its **SHA-256 hash** in PostgreSQL.

Read the token from the running `oryven_api` container:

```bash
docker compose -f docker-compose.prod.yml exec oryven_api cat /var/lib/oryven/setup-token.txt
```

::: tip Pre-seeding the Setup Token (Automated Deployments)
You can pre-set `ORYVEN_SETUP_TOKEN` in `.env` (**minimum 24 characters**) before the first boot. Oryven hashes that value into the database and skips creating `setup-token.txt`.
:::

## 2. Create the First Administrator (`OWNER`)

1. Open your Oryven URL in a browser (for example `http://localhost:8080` or `https://oryven.example.com`). You are automatically redirected to `/setup`.
2. Paste the one-time setup token.
3. Choose either:
   - **Local Admin Account** (works out of the box with username, email, and password), or
   - **OIDC Bootstrap** (available if `OIDC_ISSUER_URL` and `OIDC_CLIENT_ID` are already configured).
4. Submit the form. Oryven creates the first administrator with the **`OWNER`** role, marks the instance `INITIALIZED`, invalidates the setup token in PostgreSQL, and removes `setup-token.txt`.

## 3. Configure Registration Mode

Open **Admin → Users & Invites** to choose how new users can join your instance. Oryven supports **three** registration modes:

| Mode | Behavior |
| --- | --- |
| `invite_only` *(default)* | New users can only register using a valid, unrevoked, non-expired invite link created by an admin. |
| `approval_required` | Anyone can submit a registration request, but accounts remain `pending` until an admin approves or declines them. |
| `open` | Anyone with access to your Oryven URL can create an account and sign in immediately. |

## 4. Recommended Post-Setup Steps

- **Legal & Privacy**: Set `LEGAL_CONTROLLER_NAME` and `LEGAL_CONTACT_EMAIL` in `.env` so the `/legal` Privacy Policy and Terms of Use page identifies your instance operator.
- **Default Language**: Choose the instance's default language in **Admin → System** (supports built-in locales and any active [Community Language Packs](/plugins/developing#localized-manifests-community-language-packs)).
- **Metadata**: Ensure `TMDB_API_KEY` is configured in `.env` so movie and TV search/detail pages load posters, cast, and episode guides.
- **Email / SMTP**: Configure outgoing email in **Admin → System → Email & Notifications** for password resets and invite links.
- **Plugins**: Open **Admin → Plugins** to install optional official or community plugins from GitHub or `.zip` archives.
- **Backups**: Set up regular backups of PostgreSQL and `storage-data` — see [Upgrading, Updates & Backups](/guide/upgrading).
