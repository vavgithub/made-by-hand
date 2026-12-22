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
      <div className="flex items-center border border-racing">
        <button
          type="button"
          onClick={() => changeQuantity(quantity - 1)}
          disabled={isPending}
          aria-label="Decrease quantity"
          className="inline-flex min-h-11 min-w-11 items-center justify-center leading-none text-racing disabled:opacity-40"
        >
          &minus;
        </button>
        <span className="min-w-8 text-center text-base tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => changeQuantity(quantity + 1)}
          disabled={isPending}
          aria-label="Increase quantity"
          className="inline-flex min-h-11 min-w-11 items-center justify-center leading-none text-racing disabled:opacity-40"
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
        className="inline-flex min-h-11 items-center text-sm uppercase tracking-[0.16em] text-racing disabled:opacity-40"
      >
        Remove
      </button>
    </div>
  );
}
