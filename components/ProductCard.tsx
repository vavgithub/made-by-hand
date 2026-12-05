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
    <Link href={`/products/${product.handle}`} className="group block text-center text-navy">
      <div className="relative aspect-[3/4] overflow-hidden bg-beige">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center px-6 italic">
            Photograph coming soon
          </div>
        )}
      </div>

      <h3 className="mt-5 text-base">{product.title}</h3>
      <p className="mt-2 italic">Made by hand</p>
      <p className="mt-2">{formatMoney(product.priceRange.minVariantPrice)}</p>
    </Link>
  );
}
