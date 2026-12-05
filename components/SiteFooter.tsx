import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

const shop = [
  { href: "/shop", label: "Shop" },
  { href: "/shop/cushion-covers", label: "Cushion covers" },
  { href: "/shop/gift-bags", label: "Gift bags" },
  { href: "/gifting", label: "Gifting" },
];

const house = [
  { href: "/our-story", label: "Our story" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/contact", label: "Contact" },
  { href: "/search", label: "Search" },
];

const notes = [
  { href: "/shipping", label: "Shipping & delivery" },
  { href: "/returns", label: "Returns & exchanges" },
  { href: "/care", label: "Product care" },
  { href: "/faq", label: "Frequently asked questions" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms & conditions" },
];

function Column({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="text-sm tracking-[0.14em]">{title}</h2>
      <ul className="mt-5 flex flex-col gap-2 text-base italic">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition-opacity hover:opacity-60">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="on-burgundy bg-burgundy text-ivory">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="text-sm tracking-[0.14em]">The house</h2>
          <p className="mt-5 italic">Made by Hand</p>
          <p className="mt-4 max-w-xs text-base leading-relaxed">
            Home textiles shaped by hand embroidery, print and cloth. The first
            pieces are cushion covers and fabric gift bags.
          </p>
          <p className="mt-4 text-base italic">Linen for every house.</p>
        </div>

        <Column title="Shop" links={shop} />
        <Column title="Visit" links={house} />

        <div>
          <h2 className="text-sm tracking-[0.14em]">Notes</h2>
          <ul className="mt-5 flex flex-col gap-2 text-base italic">
            {notes.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-opacity hover:opacity-60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>Instagram, soon</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-12">
          <BrandLogo tone="ivory" />
          <p className="text-center text-sm tracking-[0.16em]">
            &copy; {new Date().getFullYear()} Made by Hand
          </p>
        </div>
      </div>
    </footer>
  );
}
