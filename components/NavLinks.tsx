"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Meet the maker" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-7 text-sm lg:flex">
      {links.map((link) => {
        const isActive =
          pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`border-b pb-0.5 transition-colors ${
              isActive
                ? "border-clay text-clay"
                : "border-transparent text-ink-soft hover:text-clay"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
