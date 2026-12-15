# OIDC / SSO Setup

Oryven supports **OpenID Connect (Authorization Code + PKCE)** alongside or instead of local username/password login.

## Supported Providers

Tested with:

- **Authentik**
- **Authelia**
- **Pocket ID**
- **Keycloak**
- **Zitadel**
- **Google / GitHub Enterprise OIDC**

## Configuration

Set the following environment variables in `.env`:

```env
OIDC_ISSUER_URL=https://auth.example.com/application/o/oryven/
OIDC_CLIENT_ID=your-client-id
OIDC_CLIENT_SECRET=your-client-secret
OIDC_REDIRECT_URI=https://oryven.example.com/api/v1/auth/callback
OIDC_SCOPES=openid profile email
```

In your Identity Provider, register the exact Redirect URI:

```
https://YOUR_DOMAIN/api/v1/auth/callback
```

## Built-In OIDC Setup Wizard

Inside **Admin Console → System**, use the **OIDC Setup Wizard** to probe your provider's `.well-known/openid-configuration` discovery endpoint and verify endpoints, scopes, and connectivity before rolling out SSO to users.
