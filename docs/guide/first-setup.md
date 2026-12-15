# First-Time Setup

When Oryven starts against a fresh database, it enters the `UNINITIALIZED` state and generates a one-time **Setup Token**.

## 1. Retrieve the Setup Token

Check the `oryven-api` container logs:

```bash
docker compose logs oryven-api | grep -i setup
```

Only the SHA-256 hash of the setup token is stored in the database; once bootstrap completes, the token is permanently invalidated.

## 2. Create the Owner Account

Open your instance URL in a browser. You will be automatically redirected to `/setup`:

1. Paste the **Setup Token**.
2. Choose either **Local Owner Account** (username, email, password) or **OIDC Bootstrap** if you configured an SSO provider.
3. Submit — your account is created with the `OWNER` role.

## 3. Recommended Post-Setup Checks

Open **Admin Console** (`/admin`) from the sidebar to configure:

- **Default Instance Language** (`en` or `it`) for new accounts and outgoing emails.
- **Registration Mode** (`Open`, `Invite Only`, or `Admin Approval Required`) under **Admin → Users**.
- **Email / SMTP** under **Admin → System** to enable password resets, invite emails, and approval notifications.
- **Anonymous Telemetry** toggle under **Admin → System**.
