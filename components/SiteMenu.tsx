"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop/cushion-covers", label: "Cushion Covers", nested: true },
  { href: "/shop/gift-bags", label: "Gift Bags", nested: true },
  { href: "/our-story", label: "Our Story" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/gifting", label: "Gifting" },
  { href: "/search", label: "Search" },
  { href: "/cart", label: "Cart" },
];

export default function SiteMenu({
  count,
  onSearch,
  onCart,
}: {
  count: number;
  onSearch: () => void;
  onCart: () => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setOpen(true)}
        className="site-header-icon"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Menu"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/menu.svg" alt="" width={27} height={24} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/35"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="relative flex h-full w-full max-w-md flex-col bg-white px-10 py-8 text-black shadow-none sm:w-[28rem]"
          >
            <div className="flex items-start justify-between gap-6">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="italic text-lg"
                aria-label="Close menu"
              >
                Close
              </button>
            </div>

            <nav className="mt-14 flex flex-col gap-3">
              {links.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      (link.href !== "/shop" &&
                        pathname.startsWith(`${link.href}/`));
                const shopActive = link.href === "/shop" && pathname === "/shop";

                if (link.href === "/search" || link.href === "/cart") {
                  return (
                    <button
                      key={link.href}
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        if (link.href === "/search") onSearch();
                        else onCart();
                      }}
                      className="min-h-11 text-left text-2xl leading-tight text-black hover:italic"
                    >
                      {link.label}
                      {link.href === "/cart" && count > 0 ? ` (${count})` : ""}
                    </button>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active || shopActive ? "page" : undefined}
                    className={`flex min-h-11 items-center text-2xl leading-tight text-black ${
                      link.nested ? "pl-6 text-xl italic" : ""
                    } ${active || shopActive ? "italic" : "hover:italic"}`}
                  >
                    {link.label}
                    {link.href === "/cart" && count > 0 ? ` (${count})` : ""}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
