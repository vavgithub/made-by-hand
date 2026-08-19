import Image from "next/image";
import Link from "next/link";
import { formatMoney, type ProductListItem } from "@/lib/shopify";

type ProductCardProps = {
  product: ProductListItem;
  eager?: boolean;
  sizes?: string;
};

export default function ProductCard({
  product,
  eager = false,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
}: ProductCardProps) {
  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-linen">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-ink-soft">
            Photograph coming soon
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-lg leading-snug transition-colors group-hover:text-clay">
          {product.title}
        </h3>
        <p className="shrink-0 text-sm tabular-nums text-ink-soft">
          {formatMoney(product.priceRange.minVariantPrice)}
        </p>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-soft/70">
        Made by hand
      </p>
    </Link>
  );
}
