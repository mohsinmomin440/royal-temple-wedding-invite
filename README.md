# Royal Temple Wedding Invite

![Wedding invitation preview](public/og-invite.jpg)

A mobile-first, swipe-through Indian wedding invitation. Guests open the temple doors and glide through nine illustrated pages: cover, Shree Ganesh, bride, groom, mehndi, haldi, sangeet, wedding and reception.

**Live demo:** [GitHub Pages](https://mohsinmomin440.github.io/royal-temple-wedding-invite/) · [Vercel](https://md-wedding-mu.vercel.app/)

## Features

- One swipe, scroll or key press moves exactly one page, at a calm, adjustable speed
- 3D temple doors, corridor transitions, falling petals and background music
- All text, dates, venues, images and music edited in one file
- Long names and addresses shrink to fit the painted cards
- Compressed images, with the next pages downloaded in visiting order
- WhatsApp and social link preview

Built with React, Framer Motion, Tailwind CSS and Vite.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173, also reachable from a phone on the same Wi-Fi
npm run build
```

## Make it your own

Edit [`src/data.js`](src/data.js):

| What | Where |
| --- | --- |
| Couple, dates, button text | `invite.cover` |
| Bride and groom | `invite.bride`, `invite.groom` |
| Functions (date, time, venue, address, map link) | `invite.mehndi`, `haldi`, `sangeet`, `wedding`, `reception` |
| Hide a page | `enabled: false` |
| Swipe speed, in seconds | `motionSpeed` |
| Images and music | replace files in `public/`, or change the `asset(...)` paths |

The WhatsApp preview is separate: change the title and description in `index.html`, replace `public/og-invite.jpg` (1200×630), and set your address in `.env`.

Compress replacement images to WebP, ideally under 150 KB each.

## Deployment

Every push to `main` is published to GitHub Pages by [`deployment.yml`](.github/workflows/deployment.yml). On Vercel, import the repository; `vercel.json` sets the caching.
