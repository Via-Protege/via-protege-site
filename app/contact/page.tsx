import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";
import { hasContact, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Via Protego to book a free security consultation or ask a question.",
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
              {site.phone && <li><strong>Phone</strong> <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a></li>}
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
          <p>
            <strong>Something happening right now?</strong> Put &ldquo;URGENT&rdquo; in the subject. Meanwhile, disconnect
            the affected device from the internet, but don&apos;t turn it off or delete anything. That evidence helps us help you.
          </p>
          <ContactLink subject="Free consultation request">Email us</ContactLink>
        </div>
      </section>
    </>
  );
}
