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
- Redirect URI if using OAuth later: `nourishai://oura/callback`

The iOS app currently supports personal Oura access tokens. OAuth callback handling can be added later if needed.
