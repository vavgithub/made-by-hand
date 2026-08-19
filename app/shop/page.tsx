import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/ProductGrid";
import SortSelect from "@/components/SortSelect";
import { getProducts } from "@/lib/shopify";
import { parseSort, sortToQuery } from "@/lib/sort";

export const metadata = {
  title: "Shop",
  description:
    "Every piece currently available from the studio, made in small batches by hand.",
};

export default async function ShopPage(props: PageProps<"/shop">) {
  const { sort } = await props.searchParams;
  const activeSort = parseSort(sort);
  const products = await getProducts({
    first: 24,
    ...sortToQuery(activeSort),
  });

  return (
    <main>
      <PageHeader
        eyebrow="Everything we make"
        title="The shop"
        description="Small quantities of each piece. When something sells out it comes back once the next batch has been thrown, dried and fired."
      />

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b rule-soft pb-6">
          <p className="text-xs uppercase tracking-[0.16em] text-ink-soft">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          <SortSelect value={activeSort} />
        </div>

        <div className="mt-14">
          <ProductGrid products={products} />
        </div>
      </div>
    </main>
  );
}
