import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";
import { telHref } from "@/lib/format.mjs";
import { hasContact, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Storm Cellar Security to book a free security consultation or ask a question.",
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Let&apos;s talk</h1>
          <p>Tell us what&apos;s on your mind. The first consultation is free, and there&apos;s no pressure to hire us.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          {hasContact() ? (
            <ul className="contact-list">
              <li><strong>Email</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
              {site.phone && <li><strong>Phone</strong> <a href={telHref(site.phone)}>{site.phone}</a></li>}
              {site.serviceArea && <li><strong>Service area</strong> {site.serviceArea}</li>}
            </ul>
          ) : (
            <p className="coming-soon">Contact details coming soon</p>
          )}
          <h2>What to include</h2>
          <ul className="checks">
            <li>What you&apos;d like protected: home, business, website or app</li>
            <li>What&apos;s worrying you, or what&apos;s already happened</li>
            <li>The best way and time to reach you</li>
          </ul>
          <details className="help-drawer">
            <summary>Not sure what to write? Open an example</summary>
            <p>Copy this and change the details. It is only a starting point.</p>
            <pre className="sample-note">{`Hi Storm Cellar Security,

I'd like a free consultation about my home Wi-Fi and the kids' tablets.
Nothing is broken. I just want it set up safely.
Evenings after 6 work best.

Thanks`}</pre>
          </details>
          {hasContact() && (
            <>
              <h2>Something happening right now?</h2>
              <p>
                If money was taken, call your bank now. If anyone&apos;s safety is at risk, call 911. Then email us with
                &ldquo;URGENT&rdquo; in the subject. Meanwhile, disconnect the affected device from the internet, but
                don&apos;t turn it off or delete anything, because that evidence helps us help you. We reply as soon as we
                can, but we can&apos;t guarantee response times.
              </p>
              <ContactLink subject="Free consultation request">Email us</ContactLink>
            </>
          )}
        </div>
      </section>
    </>
  );
}
