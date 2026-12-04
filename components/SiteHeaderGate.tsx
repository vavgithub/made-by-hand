import { getCurrentCart } from "@/lib/cart";
import SiteHeader from "@/components/SiteHeader";

export default async function SiteHeaderGate() {
  const cart = await getCurrentCart();

  return <SiteHeader count={cart?.totalQuantity ?? 0} />;
}
