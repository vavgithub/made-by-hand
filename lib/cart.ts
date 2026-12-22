import { cookies } from "next/headers";
import { connection } from "next/server";
import { getPreviewCart } from "@/lib/preview-cart";
import {
  getCart,
  isReviewPreviewEnabled,
  isShopifyConfigured,
  type Cart,
} from "@/lib/shopify";

export const CART_COOKIE = "cartId";

export type CurrentCartResult = {
  cart: Cart | null;
  error: string | null;
};

export async function getCurrentCartResult(): Promise<CurrentCartResult> {
  await connection();

  if (!isShopifyConfigured()) {
    if (!isReviewPreviewEnabled()) {
      return { cart: null, error: null };
    }

    try {
      return { cart: await getPreviewCart(), error: null };
    } catch (cause) {
      return {
        cart: null,
        error:
          cause instanceof Error
            ? cause.message
            : "The preview cart could not be read.",
      };
    }
  }

  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null, error: null };

  try {
    return { cart: await getCart(cartId), error: null };
  } catch (cause) {
    return {
      cart: null,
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
