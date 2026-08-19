import { cookies } from "next/headers";
import { getCart, type Cart } from "@/lib/shopify";

export const CART_COOKIE = "cartId";

export async function getCurrentCart(): Promise<Cart | null> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return null;

  try {
    return await getCart(cartId);
  } catch {
    // A completed or expired cart id should behave like an empty cart.
    return null;
  }
}
