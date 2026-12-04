import ProductCard from "@/components/ProductCard";
import type { ProductListItem } from "@/lib/shopify";

type ProductGridProps = {
  products: ProductListItem[];
  emptyMessage?: string;
};

export default function ProductGrid({
  products,
  emptyMessage = "Nothing here yet. Pieces will appear as they are ready.",
}: ProductGridProps) {
  if (products.length === 0) {
    return <p className="text-[0.95rem] text-ink-soft">{emptyMessage}</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} eager={index === 0} />
        </li>
      ))}
    </ul>
  );
}
