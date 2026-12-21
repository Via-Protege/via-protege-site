import type { Metadata } from "next";
import Link from "next/link";
import { ContactLink } from "@/components/ContactLink";

export const metadata: Metadata = {
  title: { absolute: "Via Protego — The Way of Protection" },
  description: "Calm, plain-spoken defensive security for homes, families, small businesses and developers. Book a free consultation.",
};

const PATHS = [
  { icon: "H", title: "Home & family", text: "Your Wi-Fi, devices, accounts and kids' gadgets, set up safely and explained in plain words. No jargon, no scare tactics.", href: "/services/#checkups" },
  { icon: "B", title: "Small business", text: "Protect the systems your business runs on, from email and payments to customer data, without an enterprise budget.", href: "/services/#checkups" },
  { icon: "D", title: "Developers", text: "Secure web and app development, code review and safer AI features, built in from the start instead of patched on later.", href: "/services/#development" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Via Protego · Defense for the people</p>
          <h1>The Way of Protection.</h1>
          <p className="lede">
            The same defensive practices big companies rely on, made for ordinary people: homeowners, families, small businesses and
            developers. We explain everything, we never use fear, and you stay in control of your data and keys.
          </p>
          <div className="hero-actions">
            <ContactLink subject="Free consultation request">Book a free consultation</ContactLink>
            <Link className="button-ghost" href="/services/">See our services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Who we protect</h2>
            <p>Safety shouldn&apos;t be sold only to those who can afford it. Pick the path that sounds like you.</p>
          </div>
          <div className="grid">
            {PATHS.map((p) => (
              <article className="card" key={p.title}>
                <div className="card-icon" aria-hidden="true">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Link className="card-foot" href={p.href}>How we help →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How we work</p>
            <h2>We watch. We teach. We defend.</h2>
          </div>
          <div className="grid">
            <article className="card"><h3>Defend, never attack</h3><p>Defensive work only. We assess a system only with its owner&apos;s written permission.</p></article>
            <article className="card"><h3>We teach, not just protect</h3><p>Every engagement leaves you more capable than before, with clear notes and steps you can follow yourself.</p></article>
            <article className="card"><h3>You own everything</h3><p>Your data, your passwords, your keys. We never hold them hostage, and we never build in back doors.</p></article>
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Meet Dorothy · Coming soon</p>
            <h2>A calm guardian, built for you</h2>
            <p>
              D.O.R.O.T.H.Y. (Defensive Operations of Risk Ordinance with Threat Hunting for You) is the AI security
              guide we&apos;re building. She&apos;ll answer your questions in plain language and walk you through what to do next.
            </p>
          </div>
          <Link className="button" href="/dorothy/">Learn about Dorothy</Link>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap">
          <h2>Not sure where to start?</h2>
          <p>Tell us what worries you. The first conversation is free, and you&apos;ll leave with clear next steps either way.</p>
          <ContactLink subject="Free consultation request">Book a free consultation</ContactLink>
        </div>
      </section>
    </>
  );
}
