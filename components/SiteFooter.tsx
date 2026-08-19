import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

const columns = [
  {
    heading: "Shop",
    links: [
      { href: "/shop", label: "All pieces" },
      { href: "/collections", label: "Collections" },
      { href: "/search", label: "Search" },
      { href: "/cart", label: "Your cart" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { href: "/about", label: "Meet the maker" },
      { href: "/process", label: "Our process" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-32 border-t rule-soft bg-linen">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <BrandLogo />
          <p className="script-accent mt-6">Thanks for supporting small</p>
          <h2 className="mt-2 max-w-sm text-2xl leading-snug">
            Every piece leaves our studio with a maker&rsquo;s mark.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            We work in small batches, so no two pieces are ever quite alike.
            Slight variation is the signature of something made by hand.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.heading}>
            <h3 className="text-xs uppercase tracking-[0.2em] text-ink-soft">
              {column.heading}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-clay"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t rule-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Made by Hand</p>
          <p>Made slowly, in small batches.</p>
        </div>
      </div>
    </footer>
  );
}
