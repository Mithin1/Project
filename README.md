# Udupi Gardenia

The website for Udupi Gardenia — a pure vegetarian South Indian kitchen in JP Nagar 8th
Phase, Bengaluru. Two pages (`/` and `/menu`), a menu of 15 dishes with category filters,
a persistent cart that sends the order to the restaurant on WhatsApp, a photo gallery with
lightbox, opening hours, map and a guest-book call to action.

Rebuilt from the published site at https://udupi-garden-gourmet.base44.app.

## Stack

- Vite + React 18 + React Router
- Tailwind CSS (design tokens in `tailwind.config.js`, brand palette in the components)
- Fonts: Fraunces (display) and Manrope (body) from Google Fonts
- Dish, gallery and contact content lives in `src/data/site.js`
- The order is kept in `localStorage` (`ug-cart`) and sent to WhatsApp as a pre-filled
  message — there is no payment step, exactly like the published site

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structure

- `src/pages/Home.jsx` — hero, story, kitchen preview, chef's combo, gallery, guest book, visit
- `src/pages/Menu.jsx` — full menu with category filters (`/menu?category=beverages`)
- `src/components/` — header, footer, dish card, cart drawer, marquee, shared icons
- `src/components/home/` — one file per home-page section
- `src/context/CartContext.jsx` — order state, persisted in `localStorage` under `ug-cart`
- `src/data/site.js` — restaurant details, categories, dishes, gallery copy
- `src/styles/hero.css` — the hero gradient, plate and rings

Orders are not paid online: the cart builds a WhatsApp message with the items and total,
which is how the restaurant takes pickup orders.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Preview sandbox note

`vite.config.js` widens the dev-server `allowedHosts` list **only** when
`BASE44_PREVIEW_MODE=1`, using `BASE44_PUBLIC_HOST_SUFFIX` and
`BASE44_SANDBOX_HOST_DOMAIN`. Those three variables must be passed into the web service
by the sandbox environment configuration. With the flag unset, Vite's default host
checking is unchanged.
