# Via-Protege: project rules

This repo is the public website (static Next.js). It belongs to Via-Protege (formerly Storm Cellar Security, and before that Via Protego), a defensive cybersecurity business in the Tri-Cities, Washington.

## Brand
- Write the name as "Via-Protege", without "LLC".
- Use `via-protege` for file and package names. The domain is `via-protege.com`.
- Tagline: "We Are The Path."
- The AI guide keeps the name DOROTHY. She never pretends to be human.
- Monogram: VP.
- Colors: gold `#D4AF37`, deep purple `#4B1D78`, light purple `#B794E8` (purple text on dark), night `#0D0814`, off-white `#F5F2EA`.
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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
