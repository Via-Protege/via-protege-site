# Via-Protege: project rules

This repo is the public website (static Next.js). It belongs to Via-Protege, a defensive cybersecurity business in the Tri-Cities, Washington.

## Brand
- Write the name as "Via-Protege", always hyphenated. The business is not an LLC, so never add "LLC".
- Use `via-protege` for file and package names. The domain is `via-protege.com`.
- Tagline: "We Are The Path."
- Dorothy is the guardian product; Via-Protege is the public brand. Write her name as "Dorothy", never as an acronym. She is a local-first AI guardian: calm, competent, client-aligned, defends the household, teaches without gatekeeping, never initiates harm, and keeps all processing on the client's hardware. She never pretends to be human.
- Monogram: VP.
- Colors: gold `#D4AF37`, deep purple `#4B1D78`, light purple `#B794E8` (purple text on dark), night `#0D0814`, off-white `#F5F2EA`.
- The Seven Pillars on the About page use the owner's exact wording. Don't paraphrase them.
- Retired names must not appear anywhere on the site; the tests list them.
- Tone: calm and plain-spoken. No fear tactics and no "military-grade" clichés.

## Rules
- Defensive work only. Never scan or test a system without its owner's documented permission.
- Never commit passwords, API keys, `.env` files or personal data.
- Never invent clients, prices, reviews, certifications or statistics.
- The GitHub organization is `github.com/Via-Protege`.
- All business details live in `site.config.ts`.
- Keep `components/Logo.tsx` and `public/logo.svg` in sync.

## Tests
Run `npm test` (builds the site, then checks it). Report failures honestly.
