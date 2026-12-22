import { cookies } from "next/headers";
import { PREVIEW_PRODUCTS } from "@/lib/preview-catalog";
import type { Cart, CartLine, Money } from "@/lib/shopify";

export const PREVIEW_CART_COOKIE = "previewCart";

type PreviewCartLine = {
  variantId: string;
  quantity: number;
};

type PreviewCartState = {
  lines: PreviewCartLine[];
};

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

function money(amount: number): Money {
  return { amount: amount.toFixed(2), currencyCode: "AED" };
}

function readState(raw: string | undefined): PreviewCartState {
  if (!raw) return { lines: [] };

  try {
    const parsed = JSON.parse(raw) as PreviewCartState;
    if (!Array.isArray(parsed.lines)) return { lines: [] };
    return {
      lines: parsed.lines.filter(
        (line) =>
          typeof line.variantId === "string" &&
          Number.isInteger(line.quantity) &&
          line.quantity > 0,
      ),
    };
  } catch {
    return { lines: [] };
  }
}

function toCart(state: PreviewCartState): Cart | null {
  const lines: CartLine[] = [];

  for (const line of state.lines) {
    const product = PREVIEW_PRODUCTS.find((item) =>
      item.variants.some((variant) => variant.id === line.variantId),
    );
    const variant = product?.variants.find((item) => item.id === line.variantId);
    if (!product || !variant) continue;

    const unit = Number(variant.price.amount);
    const lineTotal = money(unit * line.quantity);

    lines.push({
      id: `preview-line:${variant.id}`,
      quantity: line.quantity,
      cost: {
        amountPerQuantity: variant.price,
        subtotalAmount: lineTotal,
        totalAmount: lineTotal,
      },
      merchandise: {
        id: variant.id,
        title: variant.title,
        price: variant.price,
        image: product.featuredImage,
        product: { title: product.title, handle: product.handle },
        selectedOptions: variant.selectedOptions,
      },
    });
  }

  if (lines.length === 0) return null;

  const subtotal = lines.reduce(
    (sum, line) => sum + Number(line.cost.totalAmount.amount),
    0,
  );

  return {
    id: "preview:cart",
    checkoutUrl: "",
    totalQuantity: lines.reduce((sum, line) => sum + line.quantity, 0),
    buyerIdentity: { countryCode: null },
    estimated: true,
    warnings: [],
    cost: {
      subtotalAmount: money(subtotal),
      totalAmount: money(subtotal),
    },
    lines,
  };
}

export async function getPreviewCart(): Promise<Cart | null> {
  const raw = (await cookies()).get(PREVIEW_CART_COOKIE)?.value;
  return toCart(readState(raw));
}

async function writePreviewCart(state: PreviewCartState) {
  (await cookies()).set(
    PREVIEW_CART_COOKIE,
    JSON.stringify(state),
    COOKIE_OPTIONS,
  );
}

export async function addPreviewCartLine(
  variantId: string,
  quantity: number,
): Promise<Cart> {
  const product = PREVIEW_PRODUCTS.find((item) =>
    item.variants.some((variant) => variant.id === variantId),
  );
  if (!product) {
    throw new Error("That preview piece is not in the review catalog.");
  }

  const state = readState((await cookies()).get(PREVIEW_CART_COOKIE)?.value);
  const existing = state.lines.find((line) => line.variantId === variantId);
  if (existing) existing.quantity += quantity;
  else state.lines.push({ variantId, quantity });

  await writePreviewCart(state);
  const cart = toCart(state);
  if (!cart) throw new Error("Preview cart could not be updated.");
  return cart;
}

export async function updatePreviewCartLine(
  lineId: string,
  quantity: number,
): Promise<Cart | null> {
  const variantId = lineId.replace(/^preview-line:/, "");
  const state = readState((await cookies()).get(PREVIEW_CART_COOKIE)?.value);
  state.lines = state.lines
    .map((line) =>
      line.variantId === variantId ? { ...line, quantity } : line,
    )
    .filter((line) => line.quantity > 0);

  await writePreviewCart(state);
  return toCart(state);
}

export async function removePreviewCartLine(
  lineId: string,
): Promise<Cart | null> {
  return updatePreviewCartLine(lineId, 0);
}
