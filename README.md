# Jack of All landing page

A single-page, mobile-friendly landing page for Instagram visitors, promoting a limited-time prepaid offer: **$12.99 once for lifetime app access**.

## Run locally

Requires Node.js 22.13 or later and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by the development server.

## Build

```sh
npm run build
```

This project uses React, TypeScript, Vinext, and Sites hosting. The generated server targets Cloudflare Workers.

## Main files

- `app/page.tsx`: landing page content, interactive previews, and signup dialog.
- `app/globals.css`: layout, theme, and responsive styles.
- `app/layout.tsx`: document metadata.
- `lib/offer.ts`: prepaid offer and checkout settings.
- `public/marble-bust-hero.png`: bundled original hero artwork.
- `.openai/hosting.json`: existing Sites project association.

## Payment status

Checkout is disabled until an approved HTTPS payment link is configured in `lib/offer.ts`. The hosted payment provider must verify successful payment and arrange delivery of app access. The current page does not collect payments or create app accounts.

Lifetime access is exclusive to the limited-time prepaid offer. No end date has been specified, so the page does not display a countdown or invented deadline.

## Repository scope

This repository contains the landing page only. The separate mobile app is not included. Dependencies, build output, local environment files, and generated TypeScript cache files are excluded from Git.

The private website preview is available at https://jack-of-all-start.fdsenior6.chatgpt.site/.

## Vercel deployment

Import this repository into Vercel. The committed `vercel.json` sets the framework to Other, runs `npm run build`, and publishes `dist/client`. With Vercel's `VERCEL=1` build environment, Vinext exports static HTML and skips the Cloudflare-only plugins. This gives Vercel an `index.html` to serve at `/`.

To verify this build locally in PowerShell:

```powershell
$env:VERCEL="1"
npm run build
```

The default build without `VERCEL=1` retains the existing Sites/Cloudflare output.
