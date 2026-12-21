import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";

export const metadata: Metadata = {
  title: "Services",
  description: "Security checkups, incident response, secure web and app development, and security education from Via Protego. Free consultation, quoted per project.",
};

const SERVICES = [
  {
    id: "checkups", title: "Security checkups", who: "Homes, families and small businesses",
    text: "A guided review of the things you rely on every day, with fixes made together and explained as we go.",
    items: ["Wi-Fi, router and smart-home devices", "Accounts, passwords and two-step sign-in", "Backups, so one bad day isn't a disaster", "A plain-language report with what to do next"],
  },
  {
    id: "incident", title: "Incident response", who: "When something has already gone wrong",
    text: "A hacked account, a suspicious email you clicked, ransomware, an unknown device on your network. We help you contain it calmly and recover.",
    items: ["Triage and a clear first-steps plan", "Account and device recovery", "Find out what happened and close the gap", "Prevention steps so it doesn't happen again"],
  },
  {
    id: "development", title: "Secure web & app development", who: "Businesses and developers",
    text: "Websites, apps and AI features built with security from the first line, or reviewed before you ship.",
    items: ["New sites and applications", "Security review of existing code", "Safer AI and chatbot integrations", "Authorized security assessments (owner's written consent required)"],
  },
  {
    id: "education", title: "Security education", who: "Families, teams, schools and community groups",
    text: "Workshops and training that leave people more capable, not more afraid.",
    items: ["Scam and phishing awareness", "Family online-safety sessions", "Staff training for small businesses", "Talks for schools, libraries and groups"],
  },
];

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Protection you can understand</h1>
          <p>Every engagement starts with a free consultation. We quote each project up front, or give a clear estimate when the scope isn&apos;t known yet, so there are no surprises.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid">
          {SERVICES.map((s) => (
            <article className="card" id={s.id} key={s.id}>
              <p className="eyebrow card-eyebrow">{s.who}</p>
              <h2 style={{ fontSize: "1.5rem" }}>{s.title}</h2>
              <p>{s.text}</p>
              <ul className="checks">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="card-foot">Free consultation · Quoted per project</p>
            </article>
          ))}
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
