# Deploying stripe-clone to Cloudflare

This zip contains a ready-to-deploy static build of the Stripe hero clone.
No build step is required at deploy time.

## Quick deploy (Cloudflare Pages)

```bash
# 1. Unzip this archive.
unzip stripe-clone-deploy.zip
cd stripe-clone-deploy

# 2. Login (one-time).
npx wrangler login

# 3. Deploy.
npx wrangler pages deploy dist --project-name stripe-clone
```

When the deploy finishes, Cloudflare will print your URL:

```
✨ Deployment complete! Take a moment to celebrate:
   https://stripe-clone.pages.dev/
```

## What's in this zip

```
stripe-clone-deploy/
├── dist/
│   ├── index.html              # ~0.58 kB, preloaded fonts + hashed assets
│   └── assets/
│       ├── Sohne-DEtl8e2-.woff2          # Söhne webfont (self-hosted)
│       ├── wave-fallback-desktop-…webp   # hero background wave
│       ├── index-…js                     # ~170 kB (56 kB gzipped)
│       └── index-…css                    # ~10.5 kB (3.2 kB gzipped)
├── _redirects                  # SPA fallback for deep links
├── wrangler.toml               # Cloudflare config
└── DEPLOY.md                   # this file
```

## Mount path

The built `index.html` references assets under `/stripe-clone/...`. Cloudflare
Pages serves this bundle from the project root, so the live URL will be:

```
https://stripe-clone.pages.dev/stripe-clone/
```

If you'd prefer the clone at the apex URL (`/`) instead of under
`/stripe-clone/`, rebuild with `VITE_BASE=/ npx vite build` from the source
tree and re-zip.

## Educational clone notice

This is an educational clone built with AdaL for the AdaL Bootcamp 2
loop-engineering exercise. Not affiliated with Stripe, Inc. See the source
repo's README for the full disclaimer and license notes.
