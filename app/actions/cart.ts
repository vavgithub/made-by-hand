"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { CART_COOKIE } from "@/lib/cart";
import {
  addPreviewCartLine,
  getPreviewCart,
  isPreviewCartLineId,
  updatePreviewCartLine,
} from "@/lib/preview-cart";
import {
  addCartLine,
  canUsePreviewCartFallback,
  cartHasZeroShopifyTotal,
  createCart,
  getCart,
  getLaunchVariant,
  isPreviewCartFallbackOpen,
  isReviewPreviewEnabled,
  isShopifyConfigured,
  removeCartLine,
  publicCartLineId,
  toPublicCart,
  toPublicWarnings,
  updateCartBuyerIdentity,
  updateCartLine,
  type Cart,
  type CartWarning,
  type PublicCart,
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
  cart: PublicCart | null;
  warnings: CartWarning[];
  message: string | null;
};

function warningText(warnings: CartWarning[]): string | null {
  if (warnings.length === 0) return null;
  return warnings
    .map((warning) => `${warning.code}: ${warning.message}`)
    .join(" ");
}

function variantQuantity(cart: Cart | null, variantId: string): number {
  return (
    cart?.lines.find((line) => line.merchandise.id === variantId)?.quantity ?? 0
  );
}

function findLine(cart: Cart | null, lineId: string) {
  return (
    cart?.lines.find(
      (line) =>
        line.id === lineId ||
        publicCartLineId(line.id) === publicCartLineId(lineId),
    ) ?? null
  );
}

function lineQuantity(cart: Cart | null, lineId: string): number {
  return findLine(cart, lineId)?.quantity ?? 0;
}

function zeroTotalMessage(cart: Cart): string {
  const country = cart.buyerIdentity.countryCode ?? "none";
  return `Shopify returned quantity ${cart.totalQuantity} and subtotal ${cart.cost.subtotalAmount.amount} ${cart.cost.subtotalAmount.currencyCode}. Buyer country on the cart is ${country}. This is the Storefront amount, not an estimated total.`;
}

function publicResult(
  ok: boolean,
  cart: Cart | null,
  warnings: CartWarning[],
  message: string | null,
): CartActionResult {
  return {
    ok,
    cart: cart ? toPublicCart(cart) : null,
    warnings: toPublicWarnings(warnings),
    message,
  };
}

async function readBack(cartId: string): Promise<Cart | null> {
  return getCart(cartId);
}

async function addPreviewQuantity(
  variantId: string,
  quantity: number,
): Promise<CartActionResult> {
  const before = variantQuantity(await getPreviewCart(), variantId);
  const cart = await addPreviewCartLine(variantId, quantity);
  const accepted = variantQuantity(cart, variantId);
  const expected = before + quantity;
  refresh();

  if (accepted !== expected) {
    return publicResult(
      false,
      cart,
      [],
      `The preview cart accepted quantity ${accepted}, not ${expected}.`,
    );
  }

  return publicResult(
    true,
    cart,
    [],
    isShopifyConfigured()
      ? "Added to the preview cart. The total is estimated from the live catalog prices. Preview only; online checkout is not open."
      : "Added to the preview cart. The total is estimated from the verified launch prices. Checkout is closed.",
  );
}

async function updatePreviewQuantity(
  lineId: string,
  expected: number,
): Promise<CartActionResult> {
  const cart = await updatePreviewCartLine(lineId, expected);
  const accepted = lineQuantity(cart, lineId);
  refresh();
  if (accepted !== expected) {
    return publicResult(
      false,
      cart,
      [],
      `The preview cart kept quantity ${accepted}, not ${expected}.`,
    );
  }
  return publicResult(true, cart, [], null);
}

export async function addToCart(
  variantId: string,
  quantity = 1,
): Promise<CartActionResult> {
  if (!Number.isInteger(quantity) || quantity < 1) {
    return publicResult(false, null, [], "Choose a quantity of at least 1.");
  }

  if (!isShopifyConfigured()) {
    if (!isReviewPreviewEnabled() || !variantId.startsWith("preview:")) {
      return publicResult(
        false,
        null,
        [],
        "The live Shopify cart is unavailable in this environment.",
      );
    }

    return addPreviewQuantity(variantId, quantity);
  }

  if (isPreviewCartFallbackOpen()) {
    const launch = await getLaunchVariant(variantId);
    if (
      launch &&
      canUsePreviewCartFallback(
        launch.product.handle,
        launch.variant.availableForSale,
      )
    ) {
      return addPreviewQuantity(variantId, quantity);
    }
  }

  const cookieStore = await cookies();
  const existingCartId = cookieStore.get(CART_COOKIE)?.value;
  let existingCart: Cart | null = null;
  let mutationCart: Cart | null = null;
  let warnings: CartWarning[] = [];

  if (existingCartId) {
    existingCart = await getCart(existingCartId).catch(() => null);
    if (existingCart) {
      if (existingCart.buyerIdentity.countryCode !== "AE") {
        const identified = await updateCartBuyerIdentity(existingCartId);
        warnings = identified.warnings;
        existingCart = identified.cart;
      }
      const added = await addCartLine(existingCartId, variantId, quantity);
      mutationCart = added.cart;
      warnings = [...warnings, ...added.warnings];
    }
  }

  const before = variantQuantity(existingCart, variantId);
  const expected = before + quantity;

  if (!mutationCart) {
    const created = await createCart(variantId, quantity);
    mutationCart = created.cart;
    warnings = created.warnings;
    cookieStore.set(CART_COOKIE, created.cart.id, COOKIE_OPTIONS);
  }

  const cart = (await readBack(mutationCart.id)) ?? mutationCart;
  const accepted = variantQuantity(cart, variantId);
  refresh();

  if (accepted !== expected) {
    return publicResult(
      false,
      cart,
      warnings,
      `Shopify accepted quantity ${accepted} for this variant. The cart had ${before}, and ${quantity} were requested, so the expected quantity was ${expected}. The add was not fully accepted.`,
    );
  }

  if (cartHasZeroShopifyTotal(cart)) {
    return publicResult(false, cart, warnings, zeroTotalMessage(cart));
  }

  return publicResult(true, cart, warnings, warningText(warnings));
}

export async function setLineQuantity(
  lineId: string,
  quantity: number,
): Promise<CartActionResult> {
  if (!Number.isInteger(quantity)) {
    return publicResult(false, null, [], "Choose a whole quantity.");
  }

  const expected = quantity < 1 ? 0 : quantity;

  if (isPreviewCartLineId(lineId)) {
    if (!isShopifyConfigured() && !isReviewPreviewEnabled()) {
      return publicResult(
        false,
        null,
        [],
        "The live Shopify cart is unavailable in this environment.",
      );
    }
    if (isShopifyConfigured() && !isPreviewCartFallbackOpen()) {
      return publicResult(
        false,
        null,
        [],
        "The preview cart is not available.",
      );
    }
    return updatePreviewQuantity(lineId, expected);
  }

  if (!isShopifyConfigured()) {
    if (!isReviewPreviewEnabled()) {
      return publicResult(
        false,
        null,
        [],
        "The live Shopify cart is unavailable in this environment.",
      );
    }

    return updatePreviewQuantity(lineId, expected);
  }

  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) {
    return publicResult(false, null, [], "No cart is saved for this visit.");
  }

  const current = await getCart(cartId);
  const line = findLine(current, lineId);
  if (!line) {
    if (expected === 0) {
      refresh();
      return publicResult(true, current, [], null);
    }
    return publicResult(
      false,
      current,
      [],
      "That cart line could not be found.",
    );
  }

  const updated =
    expected === 0
      ? await removeCartLine(cartId, line.id)
      : await updateCartLine(cartId, line.id, expected);
  const cart = (await readBack(cartId)) ?? updated.cart;
  const accepted = lineQuantity(cart, line.id);
  refresh();

  if (accepted !== expected) {
    return publicResult(
      false,
      cart,
      updated.warnings,
      `Shopify kept quantity ${accepted} on this line, not the requested quantity ${expected}.`,
    );
  }

  if (cart && cart.lines.length > 0 && cartHasZeroShopifyTotal(cart)) {
    return publicResult(false, cart, updated.warnings, zeroTotalMessage(cart));
  }

  return publicResult(true, cart, updated.warnings, warningText(updated.warnings));
}

export async function removeFromCart(lineId: string): Promise<CartActionResult> {
  return setLineQuantity(lineId, 0);
}
