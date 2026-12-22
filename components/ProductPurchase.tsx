"use client";

import { useState, useTransition } from "react";
import { addToCart } from "@/app/actions/cart";
import { formatMoney, type ProductVariant } from "@/lib/shopify";

export default function ProductPurchase({
  variants,
  previewFallback = false,
}: {
  variants: ProductVariant[];
  previewFallback?: boolean;
}) {
  const localPreviewCart =
    variants.length > 0 &&
    variants.every((variant) => variant.id.startsWith("preview:"));
  const previewCart = localPreviewCart || previewFallback;
  const [selectedId, setSelectedId] = useState(
    variants.find((variant) => variant.availableForSale)?.id ?? variants[0]?.id,
  );
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const selected = variants.find((variant) => variant.id === selectedId);
  const hasVariantChoice = variants.length > 1;
  const optionLabel = selected?.selectedOptions[0]?.name ?? "Option";
  const canAdd = Boolean(
    selected && (previewCart || selected.availableForSale),
  );

  function handleAddToCart() {
    if (!selected) return;
    setError(null);

    startTransition(async () => {
      try {
        const result = await addToCart(selected.id, quantity);
        if (!result.ok) {
          setAdded(false);
          setError(
            result.message ??
              "Shopify did not keep this piece in the cart with a payable quantity.",
          );
          return;
        }
        setAdded(true);
        if (result.message) setError(result.message);
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : "Could not add to cart",
        );
      }
    });
  }

  return (
    <div className="flex flex-col gap-8">
      {selected && (
        <p className="font-display text-2xl">{formatMoney(selected.price)}</p>
      )}

      {hasVariantChoice && (
        <fieldset>
          <legend className="text-sm uppercase tracking-[0.2em] text-ink-soft">
            {optionLabel}
          </legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {variants.map((variant) => {
              const isSelected = variant.id === selectedId;

              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(variant.id);
                    setAdded(false);
                  }}
                  disabled={!previewCart && !variant.availableForSale}
                  className={`border px-4 py-2 text-sm transition-colors ${
                    isSelected
                      ? "border-ink bg-ink text-cream"
                      : "border-sand text-ink hover:border-navy"
                  } disabled:cursor-not-allowed disabled:border-sand/60 disabled:text-ink-soft/40 disabled:line-through`}
                >
                  {variant.title}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="flex flex-wrap items-end gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-ink-soft">
            Quantity
          </p>
          <div className="mt-4 flex items-center border border-racing">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              disabled={quantity <= 1}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-lg leading-none text-racing transition-colors hover:opacity-70 disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              &minus;
            </button>
            <span className="min-w-10 text-center text-base tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((value) => value + 1)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-lg leading-none text-racing transition-colors hover:opacity-70"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isPending || !canAdd}
          className="min-h-11 flex-1 border border-racing bg-white px-8 py-3.5 text-base tracking-wide text-racing uppercase transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:border-sand disabled:text-ink-soft"
        >
          {!canAdd
            ? "Sold out"
            : isPending
              ? "Adding…"
              : previewCart
                ? "ADD TO PREVIEW CART"
                : "Add to cart"}
        </button>
      </div>

      {previewCart ? (
        <p className="text-base leading-relaxed">
          Preview only; online checkout is not open.
        </p>
      ) : null}

      {added && !isPending && (
        <p className="text-base italic">
          {previewCart
            ? "Added to the preview cart. Checkout is closed."
            : "Added to your cart."}
        </p>
      )}

      {error && <p className="text-sm text-navy">{error}</p>}
    </div>
  );
}
