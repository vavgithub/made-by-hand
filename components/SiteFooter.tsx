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
  { href: "/search", label: "Search" },
];

const notes = [{ href: "/faq", label: "Frequently asked questions" }];

function Column({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="site-footer-heading">{title}</h2>
      <ul className="site-footer-links">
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
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div>
          <h2 className="site-footer-heading">The house</h2>
          <p className="site-footer-copy italic">Made by Hand</p>
          <p className="site-footer-copy">
            Home textiles shaped by hand embroidery, print and cloth. The first
            pieces are cushion covers and fabric gift bags.
          </p>
          <p className="site-footer-copy italic">
            Hand-embroidered pieces for every house.
          </p>
        </div>

        <Column title="Shop" links={shop} />
        <Column title="Visit" links={house} />

        <div>
          <h2 className="site-footer-heading">Notes</h2>
          <ul className="site-footer-links">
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
          </ul>
        </div>
      </div>

      <div className="site-footer-rule">
        <div className="site-footer-base">
          <BrandLogo />
          <p className="text-center text-sm tracking-[0.16em]">
            &copy; {new Date().getFullYear()} Made by Hand
          </p>
        </div>
      </div>
    </footer>
  );
}
