import Link from "next/link";
import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p className="footer-brand">{site.legalName} · {site.tagline}</p>
        <p>We watch. We teach. We defend.</p>
        <p className="footer-links">
          <Link href="/privacy/">Privacy</Link> · <Link href="/contact/">Contact</Link> · <a href="#main">Back to top</a> · © {new Date().getFullYear()} {site.legalName}
        </p>
      </div>
    </footer>
  );
}
