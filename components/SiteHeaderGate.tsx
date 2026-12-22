import { getCurrentCartResult } from "@/lib/cart";
import SiteHeader from "@/components/SiteHeader";
import { toPublicCart } from "@/lib/shopify";

export default async function SiteHeaderGate() {
  const { cart, error } = await getCurrentCartResult();

  return (
    <SiteHeader
      cart={cart ? toPublicCart(cart) : null}
      cartError={error}
      count={cart?.totalQuantity ?? 0}
    />
  );
}
