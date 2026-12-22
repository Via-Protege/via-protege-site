# Storm Cellar Security: project rules

This repo is the public website (static Next.js). It belongs to Storm Cellar Security (formerly Via Protego), a defensive cybersecurity business in the Tri-Cities, Washington.

## Brand
- Write the name as "Storm Cellar Security", without "LLC".
- Use `storm-cellar-security` for file and package names, and `stormcellarsecurity.com` for the domain.
- Tagline: "A safe place when things get stormy."
- The AI guide keeps the name DOROTHY. She never pretends to be human.
- Colors: charcoal `#1C1C1E`, steel `#8E9BAE`, gold `#D4AF37`, off-white `#F5F2EA`.
- Tone: calm and plain-spoken. No fear tactics and no "military-grade" clichés.

## Rules
- Defensive work only. Never scan or test a system without its owner's documented permission.
- Never commit passwords, API keys, `.env` files or personal data.
- Never invent clients, prices, reviews, certifications or statistics.
- Don't change `github.com/Via-Protego` links until the organization is renamed.
- All business details live in `site.config.ts`.
- Keep `components/Logo.tsx` and `public/logo.svg` in sync.

## Tests
Run `npm test` (builds the site, then checks it). Report failures honestly.
