import { cookies } from "next/headers";
import { PREVIEW_PRODUCTS } from "@/lib/preview-catalog";
import {
  getLaunchVariant,
  isShopifyConfigured,
  type Cart,
  type CartLine,
  type Money,
  type Product,
  type ProductVariant,
} from "@/lib/shopify";

export const PREVIEW_CART_COOKIE = "previewCart";

type PreviewCartLine = {
  variantId: string;
  quantity: number;
};

type PreviewCartState = {
  lines: PreviewCartLine[];
};

type CatalogItem = {
  product: Pick<Product, "title" | "handle" | "featuredImage">;
  variant: ProductVariant;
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

async function resolveCatalogItem(
  variantId: string,
): Promise<CatalogItem | null> {
  if (isShopifyConfigured()) {
    const live = await getLaunchVariant(variantId);
    if (!live) return null;
    return {
      product: {
        title: live.product.title,
        handle: live.product.handle,
        featuredImage: live.product.featuredImage,
      },
      variant: live.variant,
    };
  }

  const product = PREVIEW_PRODUCTS.find((item) =>
    item.variants.some((variant) => variant.id === variantId),
  );
  const variant = product?.variants.find((item) => item.id === variantId);
  if (!product || !variant) return null;
  return {
    product: {
      title: product.title,
      handle: product.handle,
      featuredImage: product.featuredImage,
    },
    variant,
  };
}

async function toCart(state: PreviewCartState): Promise<Cart | null> {
  const lines: CartLine[] = [];

  for (const line of state.lines) {
    const item = await resolveCatalogItem(line.variantId);
    if (!item) continue;

    const unit = Number(item.variant.price.amount);
    const lineTotal = money(unit * line.quantity);

    lines.push({
      id: `preview-line:${item.variant.id}`,
      quantity: line.quantity,
      cost: {
        amountPerQuantity: item.variant.price,
        subtotalAmount: lineTotal,
        totalAmount: lineTotal,
      },
      merchandise: {
        id: item.variant.id,
        title: item.variant.title,
        price: item.variant.price,
        image: item.product.featuredImage,
        product: { title: item.product.title, handle: item.product.handle },
        selectedOptions: item.variant.selectedOptions,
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
  const item = await resolveCatalogItem(variantId);
  if (!item) {
    throw new Error("That piece is not in the launch catalog.");
  }

  const state = readState((await cookies()).get(PREVIEW_CART_COOKIE)?.value);
  const existing = state.lines.find((line) => line.variantId === variantId);
  if (existing) existing.quantity += quantity;
  else state.lines.push({ variantId, quantity });

  await writePreviewCart(state);
  const cart = await toCart(state);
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

export function isPreviewCartLineId(lineId: string): boolean {
  return lineId.startsWith("preview-line:");
}
