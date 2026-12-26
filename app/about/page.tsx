import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Via-Protege is a defensive cybersecurity, incident response and secure development firm guided by seven pillars, starting with defend, never attack.",
};

const PILLARS = [
  ["Defend, Never Attack", "We protect fiercely, but we never initiate harm."],
  ["Power Belongs to the People", "We exist to serve, support, and empower our clients."],
  ["Radical Openness", "We communicate clearly, honestly, and without hidden agendas."],
  ["We Teach, Not Just Protect", "We share knowledge freely and build confidence, not dependency. Knowledge is never gatekept."],
  ["Truth Over Ego", "We choose facts over feelings and integrity over image."],
  ["Forward Thinking", "We design for tomorrow, anticipate change, and adapt with care."],
  ["Sovereignty by Design", "Power and final authority stay with the client. Always."],
];

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">About Via-Protege</p>
          <h1>Defense for the people</h1>
          <p>Everyone deserves to be safe online. We show you the way, and you stay in charge.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">
          <h2>Why we exist</h2>
          <p>
            Most security help is built for big companies: expensive, full of jargon, and sold with fear. Via-Protege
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
