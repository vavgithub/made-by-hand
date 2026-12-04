"use client";

import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import SiteMenu from "@/components/SiteMenu";

export default function SiteHeader({ count }: { count: number }) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <header
      className={
        onHome
          ? "absolute inset-x-0 top-0 z-40 bg-transparent text-ivory"
          : "relative z-40 bg-burgundy text-ivory"
      }
    >
      <div className="relative mx-auto flex h-24 items-center justify-end px-6 sm:h-28 sm:px-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <BrandLogo tone="ivory" preload={onHome} />
        </div>
        <SiteMenu key={pathname} count={count} tone="ivory" />
      </div>
    </header>
  );
}
