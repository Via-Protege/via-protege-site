import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";
import { SampleChat } from "@/components/SampleChat";

export const metadata: Metadata = {
  title: "Dorothy",
  description: "Meet Dorothy, Via-Protege's local-first AI guardian: calm, plain-spoken defensive guidance that stays on your own hardware. Request early access.",
};

export default function Dorothy() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Coming soon</p>
          <h1>Meet Dorothy</h1>
          <p>A local-first AI guardian for your household. Calm, competent, and on your side.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Built to guard your home, not to watch it</h2>
          <p>
            Dorothy is the AI guardian Via-Protege is building. She&apos;s designed to take questions like
            &ldquo;is this email a scam?&rdquo; or &ldquo;how do I lock down my router?&rdquo; and answer calmly, in
            plain language, with steps you can actually follow.
          </p>
          <ul className="checks">
            <li>Local-first by design. Dorothy is being built so all processing stays on your own hardware.</li>
            <li>Defends your household and never initiates harm. Dorothy will never help attack anyone.</li>
            <li>Teaches without gatekeeping, so you understand what she suggests and why.</li>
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
