# Via Protego website

The public site for Via Protego LLC: Home, Services, Dorothy, About, Contact and Privacy. Static Next.js, exported to plain HTML.

## Before going live

Edit **`site.config.ts`**. It's the only file with your details:

```ts
domain: "viaprotego.com",        // your domain, no https://
email: "hello@viaprotego.com",   // where consultation requests go
phone: "",                        // optional
serviceArea: "Tri-Cities, WA and remote",
```

Until `email` is set, every "Book a consultation" button shows "Contact details coming soon" instead of a broken link. Once `domain` is set, each build writes `public/qr.svg` and `public/qr.png`, a QR code for your site to use on business cards.

## Commands

```bash
npm install
npm run dev     # preview at http://localhost:3000
npm test        # build, then check links, titles, accessibility and copy rules
npm run build   # static site in out/
```

## Deploy (free)

**Vercel:** import this repo at vercel.com/new, keep the defaults, deploy. Then go to Settings → Domains, add your domain, and copy the DNS records it shows into your domain registrar.

**Cloudflare Pages:** connect the repo. Set the build command to `npm run build` and the output folder to `out`. Then add your custom domain.

## Copy rules

- No prices, testimonials, statistics or certifications that aren't real.
- No fear tactics or "military-grade" clichés.

The tests enforce a banned-phrase list (`tests/site.test.mjs`).
