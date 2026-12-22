import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";
import { SampleChat } from "@/components/SampleChat";

export const metadata: Metadata = {
  title: "Dorothy",
  description: "Meet D.O.R.O.T.H.Y., Storm Cellar Security's AI security guardian: calm, plain-spoken defensive guidance for your digital home. Request early access.",
};

export default function Dorothy() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Coming soon</p>
          <h1>Meet Dorothy</h1>
          <p>Dorothy&apos;s whole journey was about finding her way home safely. D.O.R.O.T.H.Y. brings your digital home safely through the storm.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Defensive Operations of Risk Ordinance with Threat Hunting for You</h2>
          <p>
            Dorothy is the AI security guide Storm Cellar Security is building. She&apos;s designed to take questions like
            &ldquo;is this email a scam?&rdquo; or &ldquo;how do I lock down my router?&rdquo; and answer calmly, in
            plain language, with steps you can actually follow.
          </p>
          <ul className="checks">
            <li>Defensive guidance only. Dorothy will never help attack anyone.</li>
            <li>Explains every technical term the first time she uses it.</li>
            <li>Honest about uncertainty, and tells you how to check the facts yourself.</li>
            <li>Never pretends to be human.</li>
          </ul>
          <h2>Try a sample question</h2>
          <p>These replies are examples of the tone we&apos;re writing. Dorothy is not available yet, and nothing you select here is sent anywhere.</p>
          <SampleChat />
          <p>Dorothy is in development and not yet open to the public. Join the early-access list to be among the first to try her.</p>
          <ContactLink subject="Dorothy early access">Request early access</ContactLink>
        </div>
      </section>
    </>
  );
}
