"use client";

import { useEffect, useRef, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import HeaderCart from "@/components/HeaderCart";
import HeaderSearch from "@/components/HeaderSearch";
import SiteMenu from "@/components/SiteMenu";
import type { PublicCart } from "@/lib/shopify";

type Overlay = "search" | "cart" | null;

export default function SiteHeader({
  cart,
  previewCart = null,
  cartError,
  count,
}: {
  cart: PublicCart | null;
  previewCart?: PublicCart | null;
  cartError: string | null;
  count: number;
}) {
  const [overlay, setOverlay] = useState<Overlay>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  function openOverlay(next: Overlay) {
    setOverlay(next);
    window.history.pushState({ mbhOverlay: next }, "");
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || !overlay) return;
      event.preventDefault();
      if (window.history.state?.mbhOverlay) window.history.back();
      else setOverlay(null);
    }

    function onPopState() {
      setOverlay(null);
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPopState);
    };
  }, [overlay]);

  useEffect(() => {
    if (!overlay) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [overlay]);

  return (
    <header className="site-header relative z-40">
      {overlay === "search" ? (
        <HeaderSearch
          onClose={() => {
            if (window.history.state?.mbhOverlay) window.history.back();
            else {
              setOverlay(null);
              searchButtonRef.current?.focus();
            }
          }}
        />
      ) : (
        <div className="site-header-bar">
          <div className="site-header-logo">
            <BrandLogo preload />
          </div>
          <div className="site-header-actions">
            <button
              ref={searchButtonRef}
              type="button"
              className="site-header-icon"
              aria-label="Search"
              onClick={() => openOverlay("search")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/search.svg" alt="" width={24} height={24} />
            </button>
            <button
              ref={cartButtonRef}
              type="button"
              className="site-header-icon relative"
              aria-label={count > 0 ? `Cart, ${count} items` : "Cart"}
              onClick={() => openOverlay("cart")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/cart.svg" alt="" width={24} height={24} />
              {count > 0 ? (
                <span className="absolute top-0 right-0 min-w-4 text-center text-sm not-italic">
                  {count}
                </span>
              ) : null}
            </button>
            <SiteMenu
              count={count}
              onSearch={() => openOverlay("search")}
              onCart={() => openOverlay("cart")}
            />
          </div>
        </div>
      )}

      {overlay === "cart" ? (
        <HeaderCart
          cart={cart}
          previewCart={previewCart}
          error={cartError}
          onClose={() => {
            if (window.history.state?.mbhOverlay) window.history.back();
            else {
              setOverlay(null);
              cartButtonRef.current?.focus();
            }
          }}
        />
      ) : null}
    </header>
  );
}
