# Via-Protege: project rules

This repo is the public website (static Next.js). It belongs to Via-Protege (formerly Storm Cellar Security, and before that Via Protego), a defensive cybersecurity business in the Tri-Cities, Washington.

## Brand
- Write the name as "Via-Protege", without "LLC".
- Use `via-protege` for file and package names. No domain has been chosen yet, so don't invent one.
- Tagline: "We Are The Path."
- The AI guide keeps the name DOROTHY. She never pretends to be human.
- Monogram: VP.
- Colors: gold `#D4AF37`, deep purple `#4B1D78`, light purple `#B794E8` (purple text on dark), night `#0D0814`, off-white `#F5F2EA`.
- Tone: calm and plain-spoken. No fear tactics and no "military-grade" clichés.

## Rules
- Defensive work only. Never scan or test a system without its owner's documented permission.
- Never commit passwords, API keys, `.env` files or personal data.
- Never invent clients, prices, reviews, certifications or statistics.
- The GitHub organization is `github.com/Storm-Cellar-Security`.
- All business details live in `site.config.ts`.
- Keep `components/Logo.tsx` and `public/logo.svg` in sync.

## Tests
Run `npm test` (builds the site, then checks it). Report failures honestly.
