"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/dorothy/", label: "Dorothy" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

function normalize(path: string) {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function NavLinks() {
  const current = normalize(usePathname() || "/");
  return (
    <ul className="nav">
      {NAV.map((item) => (
        <li key={item.href}>
          <Link href={item.href} aria-current={current === item.href ? "page" : undefined}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
