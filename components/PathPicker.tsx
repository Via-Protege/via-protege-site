import Link from "next/link";
import { ContactLink } from "./ContactLink";
import { ChoiceAnnounce } from "./ChoiceAnnounce";

const PATHS = [
  {
    id: "path-home",
    panel: "panel-home",
    label: "Home & family",
    title: "Your home, explained as we go",
    text: "Wi-Fi, phones, accounts, and the gadgets the kids use. We set them up with you and name every change in plain words.",
    steps: ["Router, accounts, and backups", "What to fix first, written down", "Nothing held hostage: you keep the passwords"],
    href: "/services/#checkups",
    more: "See home checkups",
  },
  {
    id: "path-biz",
    panel: "panel-biz",
    label: "Small business",
    title: "The systems your shop actually runs on",
    text: "Email, payments, and customer data, protected without a big-company budget or a stack of jargon.",
    steps: ["What would hurt the business if it stopped", "A short list, not a 40-page report", "Staff can follow the steps after we leave"],
    href: "/services/#checkups",
    more: "See business checkups",
  },
  {
    id: "path-dev",
    panel: "panel-dev",
    label: "Developers",
    title: "Security in the first version, not the patch",
    text: "Sites, apps, and AI features built carefully, or reviewed before you ship. We only assess a system when the owner says so in writing.",
    steps: ["A review of the code you already have", "Fixes you can merge", "Clear notes on what we refused to do"],
    href: "/services/#development",
    more: "See development work",
  },
];

const ANNOUNCEMENTS = Object.fromEntries(
  PATHS.map((path) => [path.id, `Showing ${path.label}`]),
);

export function PathPicker() {
  return (
    <div className="picker" id="path-picker">
      <ChoiceAnnounce rootId="path-picker" name="path" labels={ANNOUNCEMENTS} />
      <div className="picker-options" role="radiogroup" aria-label="Who should we protect">
        {PATHS.map((path, index) => (
          <label className="choice" key={path.id}>
            <input type="radio" name="path" id={path.id} defaultChecked={index === 0} />
            {path.label}
          </label>
        ))}
      </div>
      <div className="path-panels">
        {PATHS.map((path) => (
          <article className={`path-panel ${path.panel}`} key={path.id}>
            <div>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <Link className="text-link" href={path.href}>{path.more}</Link>
            </div>
            <div className="path-next">
              <p className="kicker">First conversation</p>
              <ul className="checks">
                {path.steps.map((step) => <li key={step}>{step}</li>)}
              </ul>
              <ContactLink subject={`Free consultation: ${path.label}`}>Start here</ContactLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
