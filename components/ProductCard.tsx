import Link from "next/link";
import ShopifyImage from "@/components/ShopifyImage";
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
    <Link
      href={`/products/${product.handle}`}
      className="group block text-center text-black"
    >
      {product.featuredImage ? (
        <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-white">
          <ShopifyImage
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            width={product.featuredImage.width}
            height={product.featuredImage.height}
            sizes={sizes}
            priority={eager}
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex aspect-square items-center justify-center bg-beige text-sm italic text-black/60">
          Photograph coming
        </div>
      )}

      <h3 className="mt-5 text-base">{product.title}</h3>
      <p className="mt-2">{formatMoney(product.priceRange.minVariantPrice)}</p>
    </Link>
  );
}
