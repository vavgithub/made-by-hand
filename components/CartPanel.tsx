import Link from "next/link";
import CartLineControls from "@/components/CartLineControls";
import ProductPhoto from "@/components/ProductPhoto";
import ShopifyImage from "@/components/ShopifyImage";
import {
  cartHasZeroShopifyTotal,
  formatMoney,
  type PublicCart,
} from "@/lib/shopify";

function CartLines({ cart }: { cart: PublicCart }) {
  return (
    <ul className="flex flex-col gap-6">
      {cart.lines.map((line) => (
        <li key={line.id} className="flex gap-4 border-b border-black/10 pb-6">
          <Link
            href={`/products/${line.merchandise.product.handle}`}
            className="relative h-24 w-20 shrink-0 overflow-hidden bg-linen"
          >
            {line.merchandise.image ? (
              <ShopifyImage
                src={line.merchandise.image.url}
                alt={
                  line.merchandise.image.altText ??
                  line.merchandise.product.title
                }
                width={line.merchandise.image.width}
                height={line.merchandise.image.height}
                sizes="80px"
                className="h-full w-full object-contain"
              />
            ) : (
              <ProductPhoto className="h-full w-full" sizes="80px" />
            )}
          </Link>

          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div>
              <Link
                href={`/products/${line.merchandise.product.handle}`}
                className="text-base leading-snug text-racing"
              >
                {line.merchandise.product.title}
              </Link>
              {line.merchandise.title !== "Default Title" ? (
                <p className="mt-1 text-sm text-ink-soft">
                  {line.merchandise.title}
                </p>
              ) : null}
              <p className="mt-1 text-sm tabular-nums">
                {formatMoney(line.merchandise.price)} each
              </p>
            </div>
            <CartLineControls lineId={line.id} quantity={line.quantity} />
          </div>

          <p className="shrink-0 text-sm tabular-nums">
            {formatMoney(line.cost.totalAmount)}
          </p>
        </li>
      ))}
    </ul>
  );
}

function CartSection({
  cart,
  heading,
}: {
  cart: PublicCart;
  heading?: string;
}) {
  const zeroTotal = cartHasZeroShopifyTotal(cart);

  return (
    <div className="flex flex-col gap-6">
      {heading ? <h3 className="text-2xl">{heading}</h3> : null}

      {cart.estimated ? (
        <p className="text-base leading-relaxed">
          {cart.lines.some((line) => !line.merchandise.id.startsWith("preview:"))
            ? "PREVIEW CART. These amounts are estimated from the live catalog prices. Preview only; online checkout is not open."
            : "PREVIEW CART. Live Shopify credentials are unavailable here, so this total is estimated from the verified launch prices. Checkout is closed."}
        </p>
      ) : null}

      {zeroTotal ? (
        <p className="text-base leading-relaxed" role="alert">
          Shopify returned quantity {cart.totalQuantity} and subtotal{" "}
          {formatMoney(cart.cost.subtotalAmount)}. Buyer country on the cart is{" "}
          {cart.buyerIdentity.countryCode ?? "none"}. The amounts below are the
          Storefront values, not an estimated total.
        </p>
      ) : null}

      {cart.warnings.length > 0 ? (
        <ul className="flex flex-col gap-2 text-base leading-relaxed" role="status">
          {cart.warnings.map((warning) => (
            <li key={`${warning.code}-${warning.target ?? warning.message}`}>
              {warning.code}: {warning.message}
            </li>
          ))}
        </ul>
      ) : null}

      <CartLines cart={cart} />

      <div className="flex items-baseline justify-between gap-4">
        <span className="text-base">
          {cart.estimated ? "Estimated total" : "Subtotal"}
        </span>
        <span className="text-2xl tabular-nums">
          {formatMoney(cart.cost.subtotalAmount)}
        </span>
      </div>
    </div>
  );
}

export default function CartPanel({
  cart,
  previewCart = null,
  error,
  compact = false,
}: {
  cart: PublicCart | null;
  previewCart?: PublicCart | null;
  error?: string | null;
  compact?: boolean;
}) {
  const shopifyCart = cart && !cart.estimated ? cart : null;
  const estimatedCart = previewCart ?? (cart?.estimated ? cart : null);
  const hasShopifyLines = Boolean(shopifyCart && shopifyCart.lines.length > 0);
  const hasPreviewLines = Boolean(
    estimatedCart && estimatedCart.lines.length > 0,
  );

  if (error && !hasPreviewLines) {
    return (
      <p className="text-base leading-relaxed" role="alert">
        {error}
      </p>
    );
  }

  if (!hasShopifyLines && !hasPreviewLines) {
    return (
      <div className={compact ? "py-6" : "py-10 text-center"}>
        <p className="text-lg">Your cart is empty.</p>
        <Link href="/shop" className="mt-4 inline-flex min-h-11 items-center text-base text-racing">
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {error ? (
        <p className="text-base leading-relaxed" role="alert">
          {error}
        </p>
      ) : null}

      {hasShopifyLines && shopifyCart ? (
        <CartSection
          cart={shopifyCart}
          heading={hasPreviewLines ? "Cart" : undefined}
        />
      ) : null}

      {hasPreviewLines && estimatedCart ? (
        <CartSection cart={estimatedCart} heading="PREVIEW CART" />
      ) : null}

      <p className="border border-racing px-6 py-3 text-center text-base text-racing">
        Checkout is closed.
      </p>
    </div>
  );
}
