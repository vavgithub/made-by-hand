"use client";

import { useTransition } from "react";
import { removeFromCart, setLineQuantity } from "@/app/actions/cart";

export default function CartLineControls({
  lineId,
  quantity,
}: {
  lineId: string;
  quantity: number;
}) {
  const [isPending, startTransition] = useTransition();

  function changeQuantity(next: number) {
    startTransition(async () => {
      await setLineQuantity(lineId, next);
    });
  }

  return (
    <div
      className={`flex items-center gap-5 transition-opacity ${
        isPending ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-center border border-sand">
        <button
          type="button"
          onClick={() => changeQuantity(quantity - 1)}
          disabled={isPending}
          aria-label="Decrease quantity"
          className="px-3 py-1.5 leading-none text-ink-soft transition-colors hover:text-clay disabled:opacity-40"
        >
          &minus;
        </button>
        <span className="min-w-8 text-center text-sm tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => changeQuantity(quantity + 1)}
          disabled={isPending}
          aria-label="Increase quantity"
          className="px-3 py-1.5 leading-none text-ink-soft transition-colors hover:text-clay disabled:opacity-40"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={() =>
          startTransition(async () => {
            await removeFromCart(lineId);
          })
        }
        disabled={isPending}
        className="text-xs uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-clay disabled:opacity-40"
      >
        Remove
      </button>
    </div>
  );
}
