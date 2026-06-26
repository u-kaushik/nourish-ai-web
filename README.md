# Nourish AI Web

Static companion site for Nourish AI.

## Pages

- `/` - landing page and lightweight local web tracker
- `/privacy.html` or `/privacy` - Privacy Policy
- `/terms.html` or `/terms` - Terms of Service

## Deploy

### Netlify

Set the publish directory to:

```text
nourish-web
```

No build command is required.

### GitHub Pages

Publish this folder as static files. If publishing under a repository path, use the `.html` URLs:

```text
https://YOUR_DOMAIN/privacy.html
https://YOUR_DOMAIN/terms.html
```

## Oura Application Fields

- Website: `https://YOUR_DOMAIN/`
- Privacy Policy: `https://YOUR_DOMAIN/privacy.html`
- Terms of Service: `https://YOUR_DOMAIN/terms.html`
- Redirect URI: `https://YOUR_DOMAIN/.netlify/functions/oura-callback`

The iOS app uses Oura OAuth2. The Netlify Function exchanges the authorization code and refresh tokens server-side so the Oura client secret is never embedded in the app or static site.

Required Netlify environment variables:

```text
OURA_CLIENT_ID
OURA_CLIENT_SECRET
OURA_REDIRECT_URI
```
