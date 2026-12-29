# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Plainer site copy in German and English (hero, services, packages, bio, page titles and meta
  descriptions): no dash constructions or stock phrases, and the hourly rate stated as CHF 100
  instead of "ab CHF 100".
- Less template-like design: the hero drops its sparkle badge, gradient and button arrow; the four
  services are a plain list with the price and booking link shown once; plan page labels are no
  longer in capitals.
- **Glute plan:** heavy hip thrust taken to failure on the last set every 3–4 weeks, as a check on reps in reserve.
- **Glute plan:** 4 sessions a week (Wednesday, Friday, Saturday, Sunday) with the same 22 sets.
- **Glute plan:** abductions and kickbacks to 0–1 reps in reserve; seated abduction leaning forward on Friday and upright on Saturday; cardio stays away from lifting in Tuesday weeks.
- **Glute plan** at `/glute_reconstruction` is now a 12-week **growth phase**: maintenance
  calories instead of a deficit, a 22-set routine with hip thrusts twice a week and 10 abduction
  sets, and 4-weekly tracking with rear, side and 45° photos.
- README: complete "Add a plan" steps (entry reference, content import, title and description).

### Added
- **Training & experience** list in the About section (DE + EN): physiotherapy training
  (Bavaria, 2012), physiotherapy work in Bavaria and Switzerland since 2012, yoga teacher
  training (AirYoga Zürich, 2022), nutrition coach training (SAFS Zürich, 2023) and EMR
  recognition for manual lymphatic drainage.
- **Plan pages** — standalone, bilingual plan pages rendered by `PlanPage` from typed
  content in `src/plans/`. First plan: **Glute recomposition** (12 weeks: nutrition
  targets, weekly programme, progression rule, cardio, recovery, tracking) at
  `/glute_reconstruction`. Each plan is its own Vite HTML entry, so it is served on any
  static host without rewrite rules; the page is `noindex` and not in the nav or sitemap.

## [1.1.0] — 2026-12-03

### Added
- **Impressum and privacy policy** at `/impressum` and `/datenschutz` (DE + EN), linked
  from the footer. Business details live in `src/config/legal.ts`; address, email and UID
  still need Angelina's input and show as highlighted markers until filled in.
- **Prerendering**: the build writes static HTML for every page, with per-page title,
  description and canonical URL for the legal pages.
- **Share image** `public/og-image.png` (1200×630) for Open Graph and Twitter cards,
  replacing the SVG logo that most platforms don't show.
- **CI**: GitHub Actions runs build, unit and e2e tests on pull requests and `main`.
- **SEO essentials** — `public/robots.txt` + `public/sitemap.xml`; German `<title>` and
  meta description, `canonical`, `theme-color`, Open Graph + Twitter cards, and
  `HealthAndBeautyBusiness` JSON-LD (Zürich, services, CHF 100–200).
- **Packages** section — prepaid 5- and 10-session bundles (`packages` in
  `src/config/booking.ts`). Cal.com has no native package feature, so each "Buy"
  links to a **Stripe Payment Link** (created in the same Stripe account connected
  to Cal.com); sessions are then booked against a payment-free Cal.com event and
  usage tracked manually. "Buy" stays disabled until a `paymentUrl` is set.

### Changed
- Plainer site copy in German and English: fewer dashes and stacked lists, no filler
  phrases; meta descriptions state the hourly rate instead of "ab CHF 100".
- Saved dark mode is applied before the first paint.
- Replaced placeholder `TODO` copy with real content — hero tagline, the four service
  descriptions, and Angelina's bio — in `src/i18n/{de,en}.json`.
- Footer: removed unverified contact details (phone, email, Instagram). Contact is now
  Zürich + the online booking; the Impressum states only verified facts (Forma by
  Angelina · Angelina Bogner · Zürich) pending full legal details.
- About: the photo slot now shows a styled placeholder portrait (real image still to come).

## [1.0.0] — 2026-06-26

### Added
- Marketing + booking site: Hero, Services (Personal Training, Nutrition Coaching,
  Yoga, Physical Therapy & Fascia Release), About, Booking and Footer sections.
- Cal.com booking via `@calcom/embed-react` on the **EU instance** (`www.cal.eu`,
  handle `formabyangelina`). Inline calendar with a **1 / 2-hour** switch at
  **CHF 100/hour** — one event type per length (`coaching`, `coaching-120`) so
  Stripe charges correctly. The four service cards are descriptive focuses that
  link to the Booking section. Config centralised in `src/config/booking.ts`.
- German-first i18n (DE primary, EN secondary) in `src/i18n/{de,en}.json` with a
  minimal `I18nProvider` / `useT` and a language toggle.
- Swiss date/time helpers `formatDate` (dd.mm.yyyy) and `formatTime` (24h HH:MM),
  de-CH, in `src/lib/utils.ts`.
- Dark mode via a `.dark` class on `<html>` with persisted preference.
- Phosphor icons (`@phosphor-icons/react`) for section/content iconography.
- Tests: vitest unit tests (`test`) and Playwright e2e seed tests (`test:e2e`,
  `test:all`).
- README "Payment setup" section (Stripe + TWINT via Cal.com, QR-bill invoicing).

### Notes
- Real content is intentionally left as `TODO` placeholders: hero tagline, service
  copy, Angelina's bio + photo, contact details, socials, and the legal notice
  (the legal notice is required before enabling Stripe/TWINT).
