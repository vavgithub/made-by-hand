"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { CART_COOKIE } from "@/lib/cart";
import {
  addCartLine,
  createCart,
  getCart,
  removeCartLine,
  updateCartLine,
} from "@/lib/shopify";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

export async function addToCart(variantId: string, quantity = 1) {
  const cookieStore = await cookies();
  const existingCartId = cookieStore.get(CART_COOKIE)?.value;

  if (existingCartId) {
    const existingCart = await getCart(existingCartId).catch(() => null);

    if (existingCart) {
      await addCartLine(existingCartId, variantId, quantity);
      refresh();
      return;
    }
  }

  const cart = await createCart(variantId, quantity);
  cookieStore.set(CART_COOKIE, cart.id, COOKIE_OPTIONS);
  refresh();
}

export async function setLineQuantity(lineId: string, quantity: number) {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return;

  if (quantity < 1) {
    await removeCartLine(cartId, lineId);
  } else {
    await updateCartLine(cartId, lineId, quantity);
  }

  refresh();
}

export async function removeFromCart(lineId: string) {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return;

  await removeCartLine(cartId, lineId);
  refresh();
}
