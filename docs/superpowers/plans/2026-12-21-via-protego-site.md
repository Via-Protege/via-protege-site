# Storm Cellar Security Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A static, on-brand Storm Cellar Security site (Home, Services, Dorothy, About, Contact, Privacy) ready to deploy once the owner adds a domain and contact details.

**Architecture:** Next.js App Router with `output: "export"`. All copy lives in page files, and owner details live in `site.config.ts`. A Node test suite inspects `out/` after `next build`.

**Tech Stack:** Next.js 16, React 19, TypeScript, plain CSS (one global stylesheet plus CSS variables), `next/font/google`, `qrcode` (build-time only), and `node:test`.

**Spec:** `docs/superpowers/specs/2026-12-21-via-protego-site-design.md`

## Global Constraints
- Colors are exactly `#1C1C1E`, `#8E9BAE`, `#D4AF37` and `#F5F2EA`. Fonts are Space Grotesk (headings) and Inter (body).
- No invented prices, clients, testimonials, statistics or certifications.
- Banned in copy (case-insensitive): "military-grade", "hackers are coming", "government-approved", "guaranteed secure", "100% secure".
- Every page sets a unique `<title>` and meta description.
- Contact uses `mailto:` only. Unset config values render a visible "Contact details coming soon" note, never a broken link.

## Review Focus
1. **Owner details unset** (an empty email or domain): the build still succeeds, the Contact page shows the coming-soon note, and there's no `mailto:` with an empty address. Tested in Task 3.
2. **Phone-width screens** (360 px): navigation stays usable without JavaScript (a CSS-only wrap, not a JS hamburger). Checked by a test that the nav is plain links.
3. **Keyboard and screen-reader users:** there's a skip link, every image has alt text, and gold text never sits on off-white (contrast). Tested in Task 3.
4. **A broken internal link after a page rename:** the link checker fails the build. Tested in Task 3.
5. **The QR code points at a placeholder:** QR generation is skipped, with a warning, while the domain is unset. Tested in Task 2.

---

### Task 1: Scaffold, brand system and layout
**Files:** `package.json`, `tsconfig.json`, `next.config.mjs`, `site.config.ts`, `app/layout.tsx`, `app/globals.css`, `components/Logo.tsx`, `components/Header.tsx`, `components/Footer.tsx`, `public/logo.svg`, `.gitignore`, `README.md`

**Interfaces:**
- Produces `site` from `site.config.ts`: `{ name: "Storm Cellar Security", legalName: "Storm Cellar Security", tagline: "The Way of Protection.", domain: string, email: string, phone: string, serviceArea: string }`. Owner values default to `""`.
- Produces `hasContact(): boolean`, which is true only when `site.email` is non-empty.

- [ ] Scaffold with the Dorothy-matching versions. Run `npm install` and check that `npx next build` succeeds on a placeholder home page.
- [ ] Build the layout: skip link, header (logo and nav: Services, Dorothy, About, Contact), and footer (legal name, tagline, Privacy link, year).
- [ ] Commit: "Scaffold Storm Cellar Security site with brand system and layout"

### Task 2: Pages and QR code
**Files:** `app/page.tsx`, `app/services/page.tsx`, `app/dorothy/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy/page.tsx`, `components/ContactLink.tsx`, `scripts/make-qr.mjs`

**Interfaces:**
- `ContactLink({ subject: string, children })` renders `mailto:${site.email}?subject=...` when `hasContact()` is true, and otherwise renders a `<span class="coming-soon">Contact details coming soon</span>`.
- `scripts/make-qr.mjs` reads the domain from `site.config.ts` (via a regex on the file, so it runs without a TypeScript toolchain) and writes `public/qr.svg` and `public/qr.png`. With an empty domain it prints a warning and exits 0.

- [ ] Write the copy for each page, following the spec and the guardrails. Services: Security checkups (home and small business), Incident response, Secure web and app development, and Security education (Pillar 4). Each has "Free consultation · Quoted per project."
- [ ] Wire `prebuild` to `node scripts/make-qr.mjs`.
- [ ] Commit: "Add site pages and build-time QR code"

### Task 3: Output tests
**Files:** `tests/site.test.mjs`, `package.json` (`"test": "next build && node --test tests/"`)

- [ ] Write the tests, then run `npm test`. Expected: all pass.
  - `every page has unique title and description`
  - `no broken internal links`
  - `all images have alt`
  - `no banned phrases`
  - `skip link present`
  - `nav is plain anchor links`
  - `contact page shows coming-soon when email unset and has no empty mailto`
  - `qr script skips when domain unset`
- [ ] Commit: "Add output tests for links, metadata, accessibility and copy rules"

### Task 4: Publish the repo
- [ ] Create a private `Storm-Cellar-Security/via-protego-site` repo and push.
- [ ] Final whole-branch review, then fix anything important, test-first.
