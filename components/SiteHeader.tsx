"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import SiteMenu from "@/components/SiteMenu";

export default function SiteHeader({ count }: { count: number }) {
  const pathname = usePathname();

  return (
    <header className="site-header relative z-40">
      <div className="site-header-bar">
        <div className="site-header-logo">
          <BrandLogo preload />
        </div>
        <div className="site-header-actions">
          <Link href="/search" className="site-header-icon" aria-label="Search">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/search.svg" alt="" width={24} height={24} />
          </Link>
          <Link
            href="/cart"
            className="site-header-icon relative"
            aria-label={count > 0 ? `Cart, ${count} items` : "Cart"}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/cart.svg" alt="" width={24} height={24} />
            {count > 0 ? (
              <span className="absolute -top-2 -right-2 min-w-4 text-center text-xs not-italic">
                {count}
              </span>
            ) : null}
          </Link>
          <SiteMenu key={pathname} count={count} />
        </div>
      </div>
    </header>
  );
}
