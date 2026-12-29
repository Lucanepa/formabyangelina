# Forma by Angelina

Website for **Forma by Angelina** — a grounded, body-led movement and recovery studio in Zürich.

Built with **Vite + React 19 + TypeScript + Tailwind v4** and a shadcn/ui component set themed in **"Warm clay"** (cream `#F6F1E9` · sand `#E0D2BF` · clay `#C2674A` · sage `#7E8C6A` · espresso `#38312B`), with Inter as the type face. Light + dark mode.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
```

- UI primitives live in `src/components/ui/` (26 shadcn components); page sections in `src/components/sections/`.
- The theme (semantic tokens + clay/sand/sage scales) is in `src/index.css`.
- The matching design system is published to **Claude Design** so design work stays on-brand and maps to this code.

### Tests

```bash
npm run test       # vitest unit tests
npm run test:e2e   # Playwright e2e (auto-starts the dev server)
npm run test:all   # both
```

First Playwright run needs the browser once: `npx playwright install chromium`.

### Content & config

Copy is written in `src/i18n/de.json` (primary) + `src/i18n/en.json`. These items still need
Angelina's real input before launch:

- **About photo**: the About section shows a placeholder portrait; drop in a real image of Angelina (e.g. `/about.jpg`).
- **Impressum details**: fill in `street`, `postalCode`, `email` and `uid` in `src/config/legal.ts`.
  Until then the legal pages show them as highlighted `[…]` markers. If the business has no UID
  (no commercial-register or VAT entry), set `uid: null` and the UID section disappears.
  Swiss law and Stripe expect a full address and an email before payments go live.
- **Booking** — `src/config/booking.ts`: Cal.com **EU instance** (`www.cal.eu`), handle `formabyangelina`. Session is **CHF 100/hour**, offered as **1 / 2 hours** — one event type per length (`coaching`, `coaching-120`) so Stripe charges the right amount. The four services are descriptive focuses of the same session; the section shows the price once and links to the Booking section, where a duration switch picks the event.

Dates/times: always go through `formatDate` / `formatTime` in `src/lib/utils.ts` (de-CH, `dd.mm.yyyy` and 24h `HH:MM`). Colours: use the semantic token utilities only (e.g. `bg-primary`, `text-muted-foreground`) — never raw hex.

## Plan pages

Client plans are standalone pages outside the home page, e.g.
[`/glute_reconstruction`](https://www.formabyangelina.ch/glute_reconstruction/).

- **Content** — one typed file per plan in `src/plans/` (`glute-reconstruction.ts`), with a
  `de` and an `en` object that must keep the same sections and rows. `PlanPage.tsx` renders it.
- **URL** — each plan is its own HTML entry (`glute_reconstruction/index.html` → listed in
  `build.rollupOptions.input` in `vite.config.ts`), so `dist/<slug>/index.html` is served by any
  static host. `PLAN_SLUGS` in `src/plans/slugs.ts` forwards `/<slug>` to `/<slug>/` where a host
  answers with the home page.
- **Visibility** — plan pages are `noindex, nofollow`, and are not linked from the nav or the sitemap.
- **Add a plan** — copy the content file, the `*.main.tsx` entry and the HTML folder, then:
  - in the copied content file, rename the export and set the new `slug`;
  - in the copied `*.main.tsx`, import and pass the new content;
  - in the copied `index.html`, point the `<script>` at the new `*.main.tsx` and update `<title>`
    and `<meta name="description">` (otherwise the new URL renders and describes the old plan);
  - add the slug to `build.rollupOptions.input` in `vite.config.ts` and to `PLAN_SLUGS`.

## Booking & payments

Booking runs through **Cal.com's EU instance** (`www.cal.eu`) via `@calcom/embed-react`:
the Booking section shows an inline calendar with a 1 / 2 / 3-hour switch, and the services
section links down to it. There is **no custom payment UI** — payments are handled by Cal.com's
Stripe app on paid event types.

### Event types (one per duration)

Each length is its own Cal.com event type so Stripe charges correctly. The slugs must match
`bookingOptions` in `src/config/booking.ts`:

| Duration | Slug | Price |
|---|---|---|
| 1 hour | `coaching` | CHF 100 |
| 2 hours | `coaching-120` | CHF 200 |

> Set each event's **length** to match (60 / 120 min) and **enable** it. To add a 3-hour
> option later, create a `coaching-180` event and add it to `bookingOptions`. If you rename
> a slug, edit `bookingOptions` to match.

### Payment setup (manual, mostly dashboard)

1. **Connect Stripe in Cal.com** — Cal.com → *Apps → Stripe → Install*, then connect the
   Stripe account (Settings → Connect). Use a Swiss Stripe account (CHF payouts).
2. **Price each event** — on `coaching` / `coaching-120`, *Apps → Stripe →* enable
   *Require payment* and set **CHF 100 / 200** respectively (mirrors `priceCHF` in
   `bookingOptions`).
3. **Enable TWINT in the Stripe dashboard** — Stripe → *Settings → Payment methods* →
   enable **TWINT** (and Cards). TWINT needs a CHF-capable Stripe account and shows up at
   checkout automatically for CHF amounts.
4. **QR-bill (low/no-fee alternative)** — for invoiced clients, a **Swiss QR-bill**
   (bank transfer, no card fees) is an option instead of the online Stripe/TWINT flow.

### Packages (prepaid bundles)

Cal.com has **no native package/credit feature**, so packages use a split flow: sell the
bundle up front, then book sessions for free.

1. **Create a Stripe Payment Link per package** — in the **same** Stripe account connected
   to Cal.com: *Stripe → Payment Links → New*, one for the 5-session and one for the
   10-session bundle (TWINT/cards work here). Set the CHF price.
2. **Paste the URLs** into `packages[].paymentUrl` in `src/config/booking.ts` (and adjust
   `priceCHF` — defaults are the straight 5×/10× of CHF 100, no discount). Until a URL is
   set, that package's "Buy" button stays disabled ("Coming soon").
3. **Create a payment-free booking event** — a Cal.com event type (e.g. `package-session`,
   no Stripe *Require payment*), shared as a private link with package clients to redeem
   their sessions. Track remaining sessions manually (fine for a solo practice).

> The Impressum (`src/config/legal.ts`) must be complete before enabling Stripe/TWINT.

## Legal pages

`/impressum` and `/datenschutz` render `src/pages/LegalPage.tsx` with the text in
`src/content/legal.ts` (DE + EN) and the business details from `src/config/legal.ts`.
The privacy policy covers Cloudflare hosting, the Cal.com embed, Stripe payments, health
information, retention and rights under the Swiss DSG. It is a starting point, not legal
advice: have it checked, and update it whenever a new service (analytics, newsletter, a
contact form) is added.

## Build output and SEO

`npm run build` type-checks, builds the client, then prerenders every page to static HTML
(`scripts/prerender.mjs` via `src/entry-server.tsx`): `dist/index.html`, `dist/impressum.html`,
`dist/datenschutz.html`. Search engines and link previews see the full content without
JavaScript; in the browser, React replaces the markup on load and applies the saved language.
New pages go in `src/routes.ts` (and `heads` in the prerender script for their title).

The share image `public/og-image.png` (1200×630) is generated from `scripts/og-image.html`
with `npm run og-image`. Set `CHROMIUM_PATH` to use an existing Chromium for this and for
the e2e tests.

## CI

`.github/workflows/ci.yml` runs the build, unit tests and Playwright e2e tests on every pull
request and on pushes to `main`. Cloudflare Pages deploys `main` independently, so check
that CI is green before merging.

## Deploy — Cloudflare Pages (GitHub integration)

The repo is ready for Cloudflare Pages' native GitHub integration:

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorize GitHub and pick **`Lucanepa/formabyangelina`**.
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 20 or newer (set env var `NODE_VERSION=20` if needed)
4. **Save and Deploy.** Every push to `main` builds + deploys; other branches get preview URLs.

### Custom domain — `formabyangelina.ch`

`formabyangelina.ch` is already on Cloudflare, so:

1. Pages project → **Custom domains → Set up a custom domain**.
2. Add `formabyangelina.ch` (and optionally `www.formabyangelina.ch`).
3. Cloudflare creates the DNS record and provisions the SSL certificate automatically.

## License

MIT
