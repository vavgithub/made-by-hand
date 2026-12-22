"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { CART_COOKIE } from "@/lib/cart";
import {
  addPreviewCartLine,
  updatePreviewCartLine,
} from "@/lib/preview-cart";
import {
  addCartLine,
  cartHasZeroShopifyTotal,
  createCart,
  getCart,
  isReviewPreviewEnabled,
  isShopifyConfigured,
  removeCartLine,
  updateCartBuyerIdentity,
  updateCartLine,
  type Cart,
  type CartWarning,
} from "@/lib/shopify";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

export type CartActionResult = {
  ok: boolean;
  cart: Cart | null;
  warnings: CartWarning[];
  message: string | null;
};

function warningText(warnings: CartWarning[]): string | null {
  if (warnings.length === 0) return null;
  return warnings
    .map((warning) => `${warning.code}: ${warning.message}`)
    .join(" ");
}

function readbackMessage(
  cart: Cart | null,
  warnings: CartWarning[],
  expectedMerchandiseId?: string,
  expectedMinimumQuantity?: number,
): string | null {
  if (!cart) return "Shopify did not return a cart after the update.";

  const line = expectedMerchandiseId
    ? cart.lines.find((item) => item.merchandise.id === expectedMerchandiseId)
    : null;

  if (expectedMerchandiseId && !line) {
    return "Shopify did not keep the selected variant in the cart.";
  }

  if (
    line &&
    expectedMinimumQuantity &&
    line.quantity < expectedMinimumQuantity
  ) {
    return `Shopify kept quantity ${line.quantity} for this line, not ${expectedMinimumQuantity}.`;
  }

  if (cartHasZeroShopifyTotal(cart)) {
    const country = cart.buyerIdentity.countryCode ?? "none";
    return `Shopify returned quantity ${cart.totalQuantity} and subtotal ${cart.cost.subtotalAmount.amount} ${cart.cost.subtotalAmount.currencyCode}. Buyer country on the cart is ${country}. This is the Storefront amount, not an estimated total.`;
  }

  return warningText(warnings);
}

async function readBack(cartId: string): Promise<Cart | null> {
  return getCart(cartId);
}

export async function addToCart(
  variantId: string,
  quantity = 1,
): Promise<CartActionResult> {
  if (!Number.isInteger(quantity) || quantity < 1) {
    return {
      ok: false,
      cart: null,
      warnings: [],
      message: "Choose a quantity of at least 1.",
    };
  }

  if (!isShopifyConfigured()) {
    if (!isReviewPreviewEnabled() || !variantId.startsWith("preview:")) {
      return {
        ok: false,
        cart: null,
        warnings: [],
        message: "The live Shopify cart is unavailable in this environment.",
      };
    }

    const cart = await addPreviewCartLine(variantId, quantity);
    refresh();
    return {
      ok: true,
      cart,
      warnings: [],
      message:
        "Added to the preview cart. The total is estimated from the verified launch prices. Checkout is closed.",
    };
  }

  const cookieStore = await cookies();
  const existingCartId = cookieStore.get(CART_COOKIE)?.value;
  let mutationCart: Cart | null = null;
  let warnings: CartWarning[] = [];

  if (existingCartId) {
    const existingCart = await getCart(existingCartId).catch(() => null);
    if (existingCart) {
      if (existingCart.buyerIdentity.countryCode !== "AE") {
        const identified = await updateCartBuyerIdentity(existingCartId);
        warnings = identified.warnings;
      }
      const added = await addCartLine(existingCartId, variantId, quantity);
      mutationCart = added.cart;
      warnings = [...warnings, ...added.warnings];
    }
  }

  if (!mutationCart) {
    const created = await createCart(variantId, quantity);
    mutationCart = created.cart;
    warnings = created.warnings;
    cookieStore.set(CART_COOKIE, created.cart.id, COOKIE_OPTIONS);
  }

  const cart = (await readBack(mutationCart.id)) ?? mutationCart;
  const line = cart.lines.find((item) => item.merchandise.id === variantId);
  const message = readbackMessage(cart, warnings, variantId, 1);
  const ok = Boolean(line && line.quantity > 0 && !cartHasZeroShopifyTotal(cart));

  refresh();
  return { ok, cart, warnings, message };
}

export async function setLineQuantity(
  lineId: string,
  quantity: number,
): Promise<CartActionResult> {
  if (!isShopifyConfigured()) {
    if (!isReviewPreviewEnabled()) {
      return {
        ok: false,
        cart: null,
        warnings: [],
        message: "The live Shopify cart is unavailable in this environment.",
      };
    }

    const cart = await updatePreviewCartLine(lineId, quantity);
    refresh();
    return { ok: true, cart, warnings: [], message: null };
  }

  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) {
    return {
      ok: false,
      cart: null,
      warnings: [],
      message: "No cart is saved for this visit.",
    };
  }

  const updated =
    quantity < 1
      ? await removeCartLine(cartId, lineId)
      : await updateCartLine(cartId, lineId, quantity);
  const cart = (await readBack(cartId)) ?? updated.cart;
  refresh();
  return {
    ok: !cartHasZeroShopifyTotal(cart),
    cart,
    warnings: updated.warnings,
    message: readbackMessage(cart, updated.warnings),
  };
}

export async function removeFromCart(lineId: string): Promise<CartActionResult> {
  return setLineQuantity(lineId, 0);
}
