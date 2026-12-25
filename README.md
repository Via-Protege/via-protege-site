# Via-Protege website

> A [Via-Protege](https://github.com/Via-Protege) project. **Status:** in development.

The public site for Via-Protege: Home, Services, Dorothy, About, Contact and Privacy. Static Next.js, exported to plain HTML.

## Before going live

Edit **`site.config.ts`**. It's the only file with your details. The domain is already set to `via-protege.com`. Still to fill in:

```ts
email: "",        // where consultation requests go
phone: "",        // optional
serviceArea: "",  // e.g. "Tri-Cities, WA"
```

Until `email` is set, every "Book a consultation" button shows "Contact details coming soon" instead of a broken link. Each build writes `public/qr.svg` and `public/qr.png`, a QR code for the site to use on business cards.

## Commands

```bash
npm install
npm run dev     # preview at http://localhost:3000
npm test        # build, then check links, titles, accessibility and copy rules
npm run build   # static site in out/
```

## Deploy (Cloudflare Pages, free)

Connect this repo in Cloudflare Pages. Set the build command to `npm run build`, the output folder to `out`, and the environment variable `NODE_VERSION=22`. Then add `via-protege.com` as the custom domain.

## Privacy page

The privacy page says the site has no analytics or tracking. If you turn on Cloudflare Web Analytics or similar, update `app/privacy/page.tsx` first.

## Copy rules

- No prices, testimonials, statistics or certifications that aren't real.
- No fear tactics or "military-grade" clichés.
- No retired brand names, and never "LLC".

The tests enforce a banned-phrase list and a retired-name list (`tests/site.test.mjs`).

---

**Via-Protege** · We Are The Path.
