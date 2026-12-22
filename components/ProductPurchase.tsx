"use client";

import { useState, useTransition } from "react";
import { addToCart } from "@/app/actions/cart";
import { formatMoney, type ProductVariant } from "@/lib/shopify";

export default function ProductPurchase({
  variants,
}: {
  variants: ProductVariant[];
}) {
  const previewOnly =
    variants.length === 0 ||
    variants.every((variant) => variant.id.startsWith("preview:"));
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

  function handleAddToCart() {
    if (!selected) return;
    setError(null);

    startTransition(async () => {
      try {
        await addToCart(selected.id, quantity);
        setAdded(true);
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
          <legend className="text-xs uppercase tracking-[0.2em] text-ink-soft">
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
                  disabled={!variant.availableForSale}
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
          <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">
            Quantity
          </p>
          <div className="mt-4 flex items-center border border-sand">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              disabled={quantity <= 1}
              className="px-4 py-2.5 text-lg leading-none text-ink-soft transition-colors hover:opacity-70 disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              &minus;
            </button>
            <span className="min-w-10 text-center text-sm tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((value) => value + 1)}
              className="px-4 py-2.5 text-lg leading-none text-ink-soft transition-colors hover:opacity-70"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={previewOnly || isPending || !selected?.availableForSale}
          className="flex-1 border border-black bg-white px-8 py-3.5 text-sm tracking-wide text-black uppercase transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:border-sand disabled:text-ink-soft"
        >
          {previewOnly
            ? "Preview only"
            : !selected?.availableForSale
              ? "Sold out"
              : isPending
                ? "Adding…"
                : "Add to cart"}
        </button>
      </div>

      {added && !isPending && (
        <p className="text-base italic">
          Added to your cart — it&rsquo;s waiting for you.
        </p>
      )}

      {error && <p className="text-sm text-navy">{error}</p>}
    </div>
  );
}
