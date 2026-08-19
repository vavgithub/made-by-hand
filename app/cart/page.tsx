import Image from "next/image";
import Link from "next/link";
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
        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
          Every piece in the shop is made in small batches, so if something
          catches your eye it&rsquo;s worth taking home.
        </p>
        <Link
          href="/shop"
          className="mt-10 inline-block bg-ink px-8 py-3.5 text-sm tracking-wide text-cream transition-colors hover:bg-clay"
        >
          Browse the collection
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="border-b rule-soft pb-8">
        <p className="script-accent">Almost yours</p>
        <h1 className="mt-2 text-4xl">Your cart</h1>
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
                {line.merchandise.image && (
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
                )}
              </Link>

              <div className="flex flex-1 flex-col gap-4">
                <div>
                  <Link
                    href={`/products/${line.merchandise.product.handle}`}
                    className="text-lg leading-snug transition-colors hover:text-clay"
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

          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            Shipping and taxes are calculated at checkout. Orders are packed in
            recycled paper and posted within a week.
          </p>

          <a
            href={cart.checkoutUrl}
            className="mt-8 block bg-ink px-8 py-3.5 text-center text-sm tracking-wide text-cream transition-colors hover:bg-clay"
          >
            Continue to checkout
          </a>

          <Link
            href="/shop"
            className="mt-5 block text-center text-xs uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-clay"
          >
            Keep shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}
