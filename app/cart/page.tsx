import Image from "next/image";
import Link from "next/link";
import ProductPhoto from "@/components/ProductPhoto";
import CartLineControls from "@/components/CartLineControls";
import { getCurrentCart } from "@/lib/cart";
import { formatMoney } from "@/lib/shopify";

export const metadata = {
  title: "Cart",
};

export default async function CartPage() {
  const cart = await getCurrentCart();

  if (!cart || cart.lines.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="script-accent">Nothing here yet</p>
        <h1 className="mt-3 text-4xl">Your cart is empty</h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed">
          Cushion covers and gift bags will wait here once you choose them.
        </p>
        <Link href="/shop" className="mt-10 inline-block italic text-lg">
          Shop the collection
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="border-b rule-soft pb-8">
        <p className="script-accent text-center">Almost yours</p>
        <h1 className="mt-2 text-center text-4xl">Your cart</h1>
      </div>

      <div className="grid gap-16 pt-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <ul className="flex flex-col gap-10">
          {cart.lines.map((line) => (
            <li
              key={line.id}
              className="flex gap-6 border-b rule-soft pb-10 last:border-b-0 last:pb-0"
            >
              <Link
                href={`/products/${line.merchandise.product.handle}`}
                className="relative h-32 w-26 shrink-0 overflow-hidden bg-linen"
              >
                {line.merchandise.image ? (
                  <Image
                    src={line.merchandise.image.url}
                    alt={
                      line.merchandise.image.altText ??
                      line.merchandise.product.title
                    }
                    fill
                    sizes="104px"
                    className="object-cover"
                  />
                ) : (
                  <ProductPhoto className="h-full w-full" sizes="104px" />
                )}
              </Link>

              <div className="flex flex-1 flex-col gap-4">
                <div>
                  <Link
                    href={`/products/${line.merchandise.product.handle}`}
                    className="text-lg leading-snug text-burgundy"
                  >
                    {line.merchandise.product.title}
                  </Link>
                  {line.merchandise.title !== "Default Title" && (
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink-soft">
                      {line.merchandise.title}
                    </p>
                  )}
                </div>

                <CartLineControls lineId={line.id} quantity={line.quantity} />
              </div>

              <p className="shrink-0 text-sm tabular-nums">
                {formatMoney(line.cost.totalAmount)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="h-fit bg-linen px-8 py-9 lg:sticky lg:top-28">
          <h2 className="text-xs uppercase tracking-[0.2em] text-ink-soft">
            Summary
          </h2>

          <div className="mt-6 flex items-baseline justify-between border-b rule-soft pb-6">
            <span className="text-sm text-ink-soft">Subtotal</span>
            <span className="font-display text-2xl tabular-nums">
              {formatMoney(cart.cost.subtotalAmount)}
            </span>
          </div>

          <p className="mt-6 text-base leading-relaxed">
            Shipping and taxes are shown by checkout. Delivery timing is still
            being confirmed and is not promised here.
          </p>

          <a
            href={cart.checkoutUrl}
            className="mt-8 block bg-navy px-8 py-3.5 text-center text-sm tracking-wide text-ivory"
          >
            Continue to checkout
          </a>

          <Link
            href="/shop"
            className="mt-5 block text-center text-xs uppercase tracking-[0.16em] text-burgundy"
          >
            Keep shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}
