import {
  nearestShopifyWidth,
  shopifyImageUrl,
  shopifyNativeUrl,
  shopifySrcSet,
} from "@/lib/shopify-image";

type ShopifyImageProps = {
  src: string;
  alt: string;
  width?: number | null;
  height?: number | null;
  sizes?: string;
  className?: string;
  priority?: boolean;
  nativeOriginal?: boolean;
};

export default function ShopifyImage({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  className = "",
  priority = false,
  nativeOriginal = false,
}: ShopifyImageProps) {
  const nativeWidth = width ?? null;
  const fallbackWidth = nearestShopifyWidth(nativeWidth ?? 1200, nativeWidth);

  return (
    // Shopify CDN negotiates format and size once; Next must not re-encode.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={
        nativeOriginal
          ? shopifyNativeUrl(src)
          : shopifyImageUrl(src, fallbackWidth, nativeWidth)
      }
      srcSet={nativeOriginal ? undefined : shopifySrcSet(src, nativeWidth)}
      sizes={nativeOriginal ? undefined : sizes}
      alt={alt}
      width={width ?? undefined}
      height={height ?? undefined}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
