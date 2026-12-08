# Panel-only edition

This repo used to be website + hosting panel in one app. It is now only the hosting panel.

## Removed (the marketing website)
- Pages: Home, Pricing, Docs, Bot / VPS / Website / Node.js / Lavalink landing pages (`src/pages/public/*`).
- Components that only served them: `Footer`, `HeroSlider`, `HostingPlansSection`, and the dead `Navbar`, `MonoLogo`, `CustomCursor`, `AdminSidebar`.
- `src/styles/home/sections.css` (Home page sections), the website screenshots in `assets/`, the unused duplicate `src/pages/admin/vps/` folder.
- Admin > Platform Settings: the "Homepage & Footer Content" card (nothing displays it any more).
- `publicPage` in `src/hostingKinds.ts`.

## Kept without signing in
Login, Register, Status, Legal pages (Terms / Privacy / Acceptable Use) and the 404 page.
Signed-out visitors get a slim top bar there; login and register are shown alone.

## Routing
- `/` opens the panel (`/servers`); signed-out visitors are sent to `/login` and back afterwards.
- Old website links still work: `/pricing` -> Upgrade, `/bot` -> Servers, `/vps` -> VPS, `/website`, `/nodejs`, `/lavalink` -> their lists. `/docs` is now a 404.

## Design fixes
- Status colours are back (green running / healthy, sky in progress, yellow warning, red error) on badges, status dots, buttons, toasts and the payment banner.
  Surfaces, text and borders stay black and white. Decorative accents (indigo, purple, pink ...) stay neutral.
- One sidebar for the whole panel, nothing website-related in it: **Hosting** (one entry per type you sell), **Manage** (Upgrade, Store, Earn, Addons), **Account** (Billing, Support, Mail, Activity, Network status, Settings, Admin panel). The logo opens your servers.
- Login and register fill the screen on their own instead of sitting inside the website layout.
- Legal and 404 pages use the panel layout (no more full-screen blocks inside the content column).
- Footer is a one-line hairline footer with Status / Terms / Privacy links.

## Not changed
The backend (`server/`, `server.ts`) is untouched, including `server/routes/public.ts`, which still serves branding, theme, legal pages and the checkout plan list. `package.json` is untouched.
