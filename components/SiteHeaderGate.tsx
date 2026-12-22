import { getCurrentCartResult } from "@/lib/cart";
import SiteHeader from "@/components/SiteHeader";

export default async function SiteHeaderGate() {
  const { cart, error } = await getCurrentCartResult();

  return (
    <SiteHeader
      cart={cart}
      cartError={error}
      count={cart?.totalQuantity ?? 0}
    />
  );
}
