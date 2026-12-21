import type { ReactNode } from "react";
import { hasContact, site } from "@/site.config";

export function ContactLink({ subject, children, className = "button" }:
  { subject: string; children: ReactNode; className?: string }) {
  if (!hasContact()) return <span className="coming-soon">Contact details coming soon</span>;
  return (
    <a className={className} href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}`}>
      {children}
    </a>
  );
}
