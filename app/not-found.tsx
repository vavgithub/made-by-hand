import Link from "next/link";

const suggestions = [
  { href: "/shop", label: "Shop" },
  { href: "/our-story", label: "Our story" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="script-accent">Not on this page.</p>
      <h1 className="mt-3 text-5xl">404</h1>
      <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed">
        This address is not part of the house. It may have moved, or it may
        never have been here.
      </p>

      <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-lg italic">
        {suggestions.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="transition-opacity hover:opacity-60">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
