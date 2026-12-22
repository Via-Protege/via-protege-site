import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";
import { ServiceBrowser } from "@/components/ServiceBrowser";

export const metadata: Metadata = {
  title: "Services",
  description: "Security checkups, incident response, secure web and app development, and security education from Storm Cellar Security. Free consultation, quoted per project.",
};

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Protection you can understand</h1>
          <p>Every engagement starts with a free consultation. We quote each project up front, or give a clear estimate when the scope isn&apos;t known yet, so there are no surprises. Filter the list to what sounds like you.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ServiceBrowser />
        </div>
      </section>
      <section className="section band-dark cta">
        <div className="wrap">
          <h2>Tell us what you need</h2>
          <p>Describe your situation in a sentence or two. We&apos;ll reply with honest advice, even if the answer is that you don&apos;t need us.</p>
          <ContactLink subject="Service inquiry">Request a consultation</ContactLink>
        </div>
      </section>
    </>
  );
}
