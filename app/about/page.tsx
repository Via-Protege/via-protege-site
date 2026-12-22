import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Storm Cellar Security is a defensive cybersecurity, incident response and secure development firm guided by seven pillars, starting with defend, never attack.",
};

const PILLARS = [
  ["Defend, never attack", "Defensive work only. We assess a system only with its owner's written permission, and we never build offensive tools."],
  ["Power belongs to the people", "Protection for households and small businesses, not just big budgets. You own your data and your keys."],
  ["Radical openness", "We share playbooks, explain our reasoning and show our work."],
  ["We teach, not just protect", "Workshops, talks and plain explanations that leave people more capable."],
  ["Truth over ego", "If we don't know, we say so. If we're wrong, we correct it openly."],
  ["Forward thinking", "We watch where threats are heading so you're ready before they arrive."],
  ["No master but the client", "Our loyalty is to our clients, within the law. No hidden agendas and no back doors."],
];

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">About Storm Cellar Security</p>
          <h1>Defense for the people</h1>
          <p>A storm cellar is built before the storm, and it&apos;s there when you need it. We think online safety should work the same way, for everyone.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Why we exist</h2>
          <p>
            Most security help is built for big companies: expensive, full of jargon, and sold with fear. Storm Cellar Security
             exists for everyone else: homeowners, families, small-business owners and developers who deserve
            the same quality of protection without the condescension.
          </p>
          <p>
            We offer defensive cybersecurity consulting, incident response, and secure AI, application and web
            development. Every engagement follows the same promise: we inform, we never terrorize, and we leave you
            more capable than we found you.
          </p>
        </div>
      </section>
      <section className="section band-dark">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Our principles</p>
            <h2>The Seven Pillars</h2>
            <p>These aren&apos;t slogans. They decide what work we take, how we do it, and what we refuse. Open any pillar to read it.</p>
          </div>
          <ol className="pillars">
            {PILLARS.map(([title, detail], index) => (
              <li key={title}>
                <details open={index === 0}>
                  <summary>{title}</summary>
                  <p>{detail}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
