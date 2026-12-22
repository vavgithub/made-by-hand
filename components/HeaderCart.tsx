"use client";

import { useEffect, useRef } from "react";
import CartPanel from "@/components/CartPanel";
import type { PublicCart } from "@/lib/shopify";

export default function HeaderCart({
  cart,
  previewCart = null,
  error,
  onClose,
}: {
  cart: PublicCart | null;
  previewCart?: PublicCart | null;
  error: string | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasActualCart = Boolean(
    cart && !cart.estimated && cart.lines.length > 0,
  );
  const hasPreviewCart = Boolean(
    (previewCart && previewCart.lines.length > 0) ||
      (cart?.estimated && cart.lines.length > 0),
  );
  const previewOnly = hasPreviewCart && !hasActualCart;

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-black/35"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={previewOnly ? "Preview cart" : "Cart"}
        className="relative flex h-full w-full max-w-md flex-col overflow-y-auto bg-white px-6 py-6 text-black sm:w-[28rem]"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl">
            {previewOnly ? "PREVIEW CART" : "Cart"}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="site-header-close"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <CartPanel
          cart={cart}
          previewCart={previewCart}
          error={error}
          compact
        />
      </div>
    </div>
  );
}
