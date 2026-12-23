import { ContactLink } from "./ContactLink";
import { ChoiceAnnounce } from "./ChoiceAnnounce";

const FILTERS = [
  { id: "aud-all", label: "Everyone" },
  { id: "aud-home", label: "Home & family" },
  { id: "aud-biz", label: "Small business" },
  { id: "aud-dev", label: "Developers" },
];

const SERVICES = [
  {
    id: "checkups",
    audiences: ["home", "biz"],
    title: "Security checkups",
    who: "Homes, families and small businesses",
    text: "A guided review of the things you rely on every day, with fixes made together and explained as we go.",
    items: ["Wi-Fi, router and smart-home devices", "Accounts, passwords and two-step sign-in", "Backups, so one bad day isn't a disaster", "A plain-language report with what to do next"],
  },
  {
    id: "incident",
    audiences: ["home", "biz", "dev"],
    title: "Incident response",
    who: "When something has already gone wrong",
    text: "A hacked account, a suspicious email you clicked, ransomware, an unknown device on your network. We help you contain it calmly and recover.",
    items: ["Triage and a clear first-steps plan", "Account and device recovery", "Find out what happened and close the gap", "Prevention steps so it doesn't happen again"],
  },
  {
    id: "development",
    audiences: ["biz", "dev"],
    title: "Secure web & app development",
    who: "Businesses and developers",
    text: "Websites, apps and AI features built with security from the first line, or reviewed before you ship.",
    items: ["New sites and applications", "Security review of existing code", "Safer AI and chatbot integrations", "Authorized security assessments (owner's written consent required)"],
  },
  {
    id: "education",
    audiences: ["home", "biz"],
    title: "Security education",
    who: "Families, teams, schools and community groups",
    text: "Workshops and training that leave people more capable, not more afraid.",
    items: ["Scam and phishing awareness", "Family online-safety sessions", "Staff training for small businesses", "Talks for schools, libraries and groups"],
  },
];

const ANNOUNCEMENTS: Record<string, string> = {
  "aud-all": "Showing every service",
  "aud-home": "Showing services for home and family",
  "aud-biz": "Showing services for a small business",
  "aud-dev": "Showing services for developers",
};

export function ServiceBrowser() {
  return (
    <div className="picker" id="service-picker">
      <ChoiceAnnounce rootId="service-picker" name="audience" labels={ANNOUNCEMENTS} />
      <div className="picker-options" role="radiogroup" aria-label="Show services for">
        {FILTERS.map((filter, index) => (
          <label className="choice" key={filter.id}>
            <input type="radio" name="audience" id={filter.id} defaultChecked={index === 0} />
            {filter.label}
          </label>
        ))}
      </div>
      <div className="grid">
        {SERVICES.map((service) => (
          <article
            className={`card ${service.audiences.map((audience) => `aud-${audience}`).join(" ")}`}
            id={service.id}
            key={service.id}
          >
            <p className="kicker">{service.who}</p>
            <h2 className="card-title">{service.title}</h2>
            <p>{service.text}</p>
            <ul className="checks">{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="card-foot">Free consultation · Quoted per project</p>
            <ContactLink className="button button-small" subject={`Consultation: ${service.title}`}>
              Ask about this
            </ContactLink>
          </article>
        ))}
      </div>
    </div>
  );
}
