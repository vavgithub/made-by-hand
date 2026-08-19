"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", label: "Meet the maker" },
  { href: "/process", label: "Our process" },
  { href: "/contact", label: "Visit & contact" },
];

export default function StudioNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`border-b pb-1 transition-colors ${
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
