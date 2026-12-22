const SHOPIFY_WIDTHS = [480, 768, 1200, 1600, 2560] as const;

export function isShopifyCdnUrl(src: string): boolean {
  try {
    return new URL(src).hostname === "cdn.shopify.com";
  } catch {
    return false;
  }
}

function capWidth(width: number, nativeWidth?: number | null): number {
  const requested = Math.max(1, Math.round(width));
  if (!nativeWidth || nativeWidth <= 0) return requested;
  return Math.min(requested, nativeWidth);
}

export function shopifyImageUrl(
  src: string,
  width: number,
  nativeWidth?: number | null,
): string {
  if (!isShopifyCdnUrl(src)) return src;

  const url = new URL(src);
  url.searchParams.set("width", String(capWidth(width, nativeWidth)));
  return url.toString();
}

export function shopifyNativeUrl(src: string): string {
  if (!isShopifyCdnUrl(src)) return src;

  const url = new URL(src);
  url.searchParams.delete("width");
  url.searchParams.delete("height");
  return url.toString();
}

export function shopifySrcSet(
  src: string,
  nativeWidth?: number | null,
): string | undefined {
  if (!isShopifyCdnUrl(src)) return undefined;

  const widths = SHOPIFY_WIDTHS.filter(
    (width) => !nativeWidth || width <= nativeWidth,
  );
  const unique: number[] = widths.length > 0 ? [...widths] : [nativeWidth ?? 480];

  if (
    nativeWidth &&
    nativeWidth > 0 &&
    unique[unique.length - 1] !== nativeWidth
  ) {
    unique.push(nativeWidth);
  }

  return unique
    .map((width) => `${shopifyImageUrl(src, width, nativeWidth)} ${width}w`)
    .join(", ");
}

export function nearestShopifyWidth(
  requested: number,
  nativeWidth?: number | null,
): number {
  const capped = capWidth(requested, nativeWidth);
  return (
    SHOPIFY_WIDTHS.find((width) => width >= capped) ??
    nativeWidth ??
    SHOPIFY_WIDTHS[SHOPIFY_WIDTHS.length - 1]
  );
}

export function shopifyImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  return shopifyImageUrl(src, width);
}
