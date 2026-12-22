import { acceptedShopifyQuantity, getCurrentCartResult } from "@/lib/cart";
import SiteHeader from "@/components/SiteHeader";
import { toPublicCart } from "@/lib/shopify";

export default async function SiteHeaderGate() {
  const { cart, previewCart, error } = await getCurrentCartResult();
  const publicCart = cart ? toPublicCart(cart) : null;
  const publicPreviewCart = previewCart ? toPublicCart(previewCart) : null;
  const previewCount =
    publicCart?.estimated
      ? publicCart.totalQuantity
      : (publicPreviewCart?.totalQuantity ?? 0);

  return (
    <SiteHeader
      cart={publicCart}
      previewCart={publicPreviewCart}
      cartError={error}
      count={acceptedShopifyQuantity(cart) + previewCount}
    />
  );
}
