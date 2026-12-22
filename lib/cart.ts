import { cookies } from "next/headers";
import { connection } from "next/server";
import { getPreviewCart } from "@/lib/preview-cart";
import {
  cartHasZeroShopifyTotal,
  getCart,
  isPreviewCartFallbackOpen,
  isReviewPreviewEnabled,
  isShopifyConfigured,
  type Cart,
} from "@/lib/shopify";

export const CART_COOKIE = "cartId";

export type CurrentCartResult = {
  cart: Cart | null;
  previewCart: Cart | null;
  error: string | null;
};

export function acceptedShopifyQuantity(cart: Cart | null): number {
  if (!cart || cart.estimated || cartHasZeroShopifyTotal(cart)) return 0;
  return cart.lines.reduce(
    (sum, line) => sum + (line.quantity > 0 ? line.quantity : 0),
    0,
  );
}

export async function getCurrentCartResult(): Promise<CurrentCartResult> {
  await connection();

  if (!isShopifyConfigured()) {
    if (!isReviewPreviewEnabled()) {
      return { cart: null, previewCart: null, error: null };
    }

    try {
      return { cart: await getPreviewCart(), previewCart: null, error: null };
    } catch (cause) {
      return {
        cart: null,
        previewCart: null,
        error:
          cause instanceof Error
            ? cause.message
            : "The preview cart could not be read.",
      };
    }
  }

  let previewCart: Cart | null = null;
  if (isPreviewCartFallbackOpen()) {
    try {
      previewCart = await getPreviewCart();
    } catch {
      previewCart = null;
    }
  }

  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null, previewCart, error: null };

  try {
    return { cart: await getCart(cartId), previewCart, error: null };
  } catch (cause) {
    return {
      cart: null,
      previewCart,
      error:
        cause instanceof Error
          ? cause.message
          : "The cart could not be read from Shopify.",
    };
  }
}

export async function getCurrentCart(): Promise<Cart | null> {
  const result = await getCurrentCartResult();
  return result.cart;
}
