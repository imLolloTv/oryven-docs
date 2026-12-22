# Configurazione OIDC / SSO

Oryven supporta il login **OpenID Connect (OIDC) Authorization Code + PKCE (S256)**, anche insieme all'autenticazione locale con nome utente e password. Il login locale resta disponibile quando abiliti OIDC.

## Requisiti

- Un identity provider con endpoint `/.well-known/openid-configuration` raggiungibile tramite **HTTPS**. Oryven rifiuta `OIDC_ISSUER_URL` non HTTPS.
- Supporto per Authorization Code con **PKCE S256**.

## Configurazione

Imposta queste variabili nel file `.env` oppure usa la procedura guidata OIDC in **Amministrazione → Sistema** per verificare la discovery e generare il blocco di configurazione:

```env
OIDC_ISSUER_URL=https://accounts.google.com
OIDC_CLIENT_ID=your-client-id
OIDC_CLIENT_SECRET=your-client-secret
OIDC_REDIRECT_URI=https://oryven.example.com/api/v1/auth/callback
OIDC_SCOPES=openid profile email
# Override facoltativo: client_secret_basic | client_secret_post | none
OIDC_TOKEN_AUTH_METHOD=
```

### Autenticazione al token endpoint

Per impostazione predefinita Oryven legge `token_endpoint_auth_methods_supported` dal documento discovery e sceglie `client_secret_basic`, `client_secret_post` o `none` per client PKCE pubblici. Non riduce mai automaticamente un client riservato a `none`. Se necessario puoi impostare `OIDC_TOKEN_AUTH_METHOD` esplicitamente.

## Provider compatibili

Funziona qualsiasi provider OIDC conforme agli standard che supporti discovery HTTPS e PKCE S256. La procedura guidata include preset per Google, Authentik, Authelia, Pocket ID e Keycloak; è possibile configurare anche un provider personalizzato.

## URL di callback

Registra esattamente questo Redirect URI nel provider:

```text
https://<dominio-oryven>/api/v1/auth/callback
```
