import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import NavLinks from "@/components/NavLinks";
import { getCurrentCart } from "@/lib/cart";

export default async function SiteHeader() {
  const cart = await getCurrentCart();
  const count = cart?.totalQuantity ?? 0;

  return (
    <header className="sticky top-0 z-30 border-b rule-soft bg-cream/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <BrandLogo preload />

        <NavLinks />

        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/search"
            className="text-ink-soft transition-colors hover:text-clay"
          >
            Search
          </Link>

          <Link
            href="/cart"
            className="flex items-center gap-2 transition-colors hover:text-clay"
          >
            <span>Cart</span>
            <span
              className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs tabular-nums ${
                count > 0 ? "bg-clay text-cream" : "bg-sand text-ink-soft"
              }`}
            >
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
