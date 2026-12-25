# Via-Protege website

> A [Via-Protege](https://github.com/Via-Protege) project. **Status:** in development.

The public site for Via-Protege: Home, Services, Dorothy, About, Contact and Privacy. Static Next.js, exported to plain HTML.

## Before going live

Edit **`site.config.ts`**. It's the only file with your details:

```ts
domain: "your-domain.com",        // your domain, no https://
email: "hello@your-domain.com",   // where consultation requests go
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

## Deploy (Cloudflare Workers)

`cloudflare.config.ts` sets the Worker name and domains. The first deploy creates the DNS records and HTTPS certificates for `via-protege.com` and `www`. If you change the domain, change it there and in `site.config.ts`.

**Automatic, from GitHub (recommended):** in the Cloudflare dashboard, go to Workers & Pages → Create application and import this repo. Use these settings:

- Worker name: `via-protege-site`
- Production branch: `main`
- Build command: `npm test`
- Deploy command: `npx cf deploy ./out`

**From your computer:** needs Node 22.19 or newer. Run `npx cf auth login` once, then `npm run deploy`.

**Once, after the first deploy:** in the dashboard, open the domain → SSL/TLS → Edge Certificates and turn on **Always Use HTTPS**.

Security headers are in `public/_headers`. If you add an outside script, font or form, the Content-Security-Policy there will block it until you allow it.

## Privacy page

The privacy page says the site has no analytics or tracking. If you turn on Vercel Analytics, Cloudflare Web Analytics or similar, update `app/privacy/page.tsx` first.

## Copy rules

- No prices, testimonials, statistics or certifications that aren't real.
- No fear tactics or "military-grade" clichés.

The tests enforce a banned-phrase list (`tests/site.test.mjs`).

---

**Via-Protege** · We Are The Path.
