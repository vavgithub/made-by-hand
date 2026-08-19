import Link from "next/link";

const suggestions = [
  { href: "/shop", label: "The shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Meet the maker" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="script-accent">Lost in the studio</p>
      <h1 className="mt-3 text-5xl">404</h1>
      <p className="mx-auto mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
        This page isn&rsquo;t here. It may have sold out, been renamed, or never
        existed in the first place.
      </p>

      <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t rule-soft pt-8 text-sm">
        {suggestions.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="border-b border-ink/25 pb-1 transition-colors hover:border-clay hover:text-clay"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
