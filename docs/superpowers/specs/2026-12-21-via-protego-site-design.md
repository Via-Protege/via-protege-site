# Storm Cellar Security Website — Short Design

**Date:** 2026-12-21 · **Status:** Approved by owner ("run it!")

## Intent
The public home of Storm Cellar Security. It's where the brand develops, where customers land, and the address printed on business cards (made next, to match). It's not the card exchange and not the Stripe or Afterquery payout profile; the owner's GitHub profile covers that.

## Goals
- A credible, on-brand site that a homeowner, family, small-business owner or developer understands in 10 seconds, ending in "Book a free consultation."
- Pages: **Home**, **Services**, **Dorothy** (coming soon, early access), **About** (story and Seven Pillars), **Contact**, and **Privacy**.
- The owner's contact details and service area live in one settings file. The site warns clearly if they're unset.
- Fast, accessible and mobile-first. It works without JavaScript.

## Non-goals and anti-goals
- **No invented facts.** No prices, clients, testimonials, certifications or statistics that the owner hasn't given. Services say "Free consultation · Quoted per project."
- No fear tactics, "military-grade" clichés or government-affiliation signals (messaging guardrails). Pillar 7 is phrased as client loyalty and no backdoors. It doesn't claim to refuse lawful legal process.
- No card exchange pages yet. No payments. No server or database.

## Approaches
| | Approach | Trade-off |
|---|---|---|
| **Chosen** | Static Next.js site (same stack as Dorothy), exported to plain HTML and hosted free (Vercel or Cloudflare Pages) | Claude builds and updates it. Exact brand. Can grow toward Dorothy and the exchange. Edits go through code. |
| Rejected | Google Sites | The owner can edit it, but Claude can't build or update it, and its design is limited. |

The owner picked "custom" implicitly by approving the design and asking Claude to build it.

## Decisions (Claude's calls)
- Static export (`output: "export"`). Contact is a `mailto:` link with a prefilled subject, so there's no form backend or third-party service until the owner chooses one.
- The logo is an SVG VP shield monogram with keyhole negative space, drawn from `brand/brand-identity.md`.
- Brand colors: charcoal `#1C1C1E`, steel `#8E9BAE`, gold `#D4AF37` and off-white `#F5F2EA`. Fonts are Space Grotesk for headers and Inter for body, self-hosted via `next/font`.
- A QR code PNG and SVG for the site's address is generated at build time from the settings file, for the business cards.
- The repo is private: `Storm-Cellar-Security/via-protego-site`. No deploy until the owner fills in their contact details and domain.
- Tests: Node's built-in test runner checks the exported HTML. Every page has a title and description, no internal link is broken, every image has alt text, and no page contains banned phrases from the guardrails.

## Left open (owner)
- Domain (for example `stormcellarsecurity.com`), a business email, a phone number (optional), and service area.
- Real services and any prices, when ready.
