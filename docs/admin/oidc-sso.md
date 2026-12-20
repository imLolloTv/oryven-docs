# OIDC / SSO Setup

Oryven supports standard **OpenID Connect (OIDC) Authorization Code + PKCE (S256)** sign-in **optionally alongside local username/password authentication**. Local login remains available even when OIDC is enabled.

## Requirements

- An identity provider exposing `/.well-known/openid-configuration` over **HTTPS** (`https://`).
  - Oryven validates `OIDC_ISSUER_URL` and rejects non-HTTPS issuers with an explicit configuration error.
- Support for Authorization Code flow with **PKCE S256**.

## Configuration

Set the following variables in `.env` (or use the interactive **OIDC Setup Wizard** in **Admin → System** to probe discovery metadata and generate the snippet):

```env
OIDC_ISSUER_URL=https://accounts.google.com
OIDC_CLIENT_ID=your-client-id
OIDC_CLIENT_SECRET=your-client-secret
OIDC_REDIRECT_URI=https://oryven.example.com/api/v1/auth/callback
OIDC_SCOPES=openid profile email
# Optional override: client_secret_basic | client_secret_post | none
OIDC_TOKEN_AUTH_METHOD=
```

### Token Endpoint Authentication (`OIDC_TOKEN_AUTH_METHOD`)

By default, Oryven inspects `token_endpoint_auth_methods_supported` from your provider's discovery document and selects `client_secret_basic`, `client_secret_post`, or `none` (public PKCE client without a secret) automatically without ever downgrading a confidential client to `none`. You can override this explicitly via `OIDC_TOKEN_AUTH_METHOD` if needed.

## Compatible Identity Providers

Any standards-compliant OIDC provider with HTTPS discovery and PKCE S256 works with Oryven. Built-in configuration presets in the Admin OIDC Setup Wizard include:

- **Google** (`https://accounts.google.com`)
- **Authentik** (`https://auth.example.com/application/o/oryven/`)
- **Authelia** (`https://auth.example.com`)
- **Pocket ID** (`https://id.example.com`)
- **Keycloak** (`https://sso.example.com/realms/main`)
- **Custom OIDC** (any standard provider)

## Callback URL

Register this exact Redirect URI in your identity provider:

```text
https://<your-oryven-domain>/api/v1/auth/callback
```
