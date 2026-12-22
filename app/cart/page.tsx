import Link from "next/link";
import CartPanel from "@/components/CartPanel";
import { getCurrentCartResult } from "@/lib/cart";
import { toPublicCart } from "@/lib/shopify";

export const metadata = {
  title: "Cart",
};

export default async function CartPage() {
  const { cart, previewCart, error } = await getCurrentCartResult();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-center text-4xl">Your cart</h1>
      <div className="mt-10">
        <CartPanel
          cart={cart ? toPublicCart(cart) : null}
          previewCart={previewCart ? toPublicCart(previewCart) : null}
          error={error}
        />
      </div>
      <Link
        href="/shop"
        className="mt-8 inline-flex min-h-11 items-center text-base text-racing"
      >
        Keep shopping
      </Link>
    </main>
  );
}
