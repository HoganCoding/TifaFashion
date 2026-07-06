# Tifa Fashion

Luxury lookbook site for Tifa Fashion, built with Next.js (App Router),
Tailwind CSS, and Framer Motion. Minimalist luxury design system: ivory /
ink / gold palette, Playfair Display + Inter typography.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Pages: Home (`/`), full lookbook with category filters (`/collection`),
brand story (`/about`), and appointment/contact form (`/contact`).

Product photography has not been supplied yet, so `components/PlaceholderPlate.tsx`
renders an art-directed gradient plate in its place. Swap it for a real
`next/image` once photography is available (see `lib/data.ts` for the
per-look metadata that already exists).

## Deploying to Hostinger (Node.js hosting)

1. Push this repo to GitHub (or pull it directly from hPanel's Git feature).
2. In hPanel, open **Advanced → Node.js** and create an application:
   - Node.js version: 18 or newer
   - Application root: the folder you deployed this repo into
   - Application startup file: `server.js`
   - Run `npm install && npm run build` (hPanel exposes a button for this,
     or run it over SSH) before starting the app.
3. Start/restart the app from hPanel. Passenger will run `node server.js`
   and route traffic to it on the port it assigns via `process.env.PORT`.
4. Point your domain (or a subdomain) at the application in hPanel's
   Node.js screen.

`npm run start:hostinger` runs the same `server.js` entry point locally if
you want to verify a production build before deploying.

## Tech

- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4
- Framer Motion (scroll reveals, respects `prefers-reduced-motion`)
- lucide-react icons
