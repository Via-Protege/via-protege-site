import type { Metadata } from "next";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Storm Cellar Security handles the information you share through this website.",
};

export default function Privacy() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Privacy</p>
          <h1>Privacy policy</h1>
          <p>Short and plain, because your data is yours.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>What this website collects</h2>
          <p>
            This website has no accounts, no tracking cookies, no advertising and no analytics. It doesn&apos;t collect
            personal information on its own. Our hosting provider may keep standard server logs (such as IP address
            and pages requested) for security and reliability.
          </p>
          <h2>When you email us</h2>
          <p>
            If you contact us, we receive what you choose to send: your name, email address and message. We use it only
            to reply and to provide the service you ask about. We never sell it, rent it or share it for marketing.
          </p>
          <h2>Client data</h2>
          <p>
            During an engagement, you own your data, passwords and keys. We access only what the work requires, with
            your permission, and return or delete it when the engagement ends, unless the law requires us to keep it. Engagement-specific terms are set out
            in writing before any work begins.
          </p>
          <h2>Your choices</h2>
          <p>You can ask us to show, correct or delete information we hold about you at any time, subject to records we&apos;re legally required to keep (such as invoices and tax records).</p>
          <h2>Contact</h2>
          <p>
            Questions about privacy: {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "contact details coming soon"}.
          </p>
          <p><em>{site.legalName}. Last updated December 2026.</em></p>
        </div>
      </section>
    </>
  );
}
