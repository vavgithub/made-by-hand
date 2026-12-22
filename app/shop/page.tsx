import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PreviewNotice from "@/components/PreviewNotice";
import ProductGrid from "@/components/ProductGrid";
import SortSelect from "@/components/SortSelect";
import { getProducts, isPreviewCatalogActive } from "@/lib/shopify";
import { parseSort, sortToQuery } from "@/lib/sort";

export const metadata = {
  title: "Shop",
  description:
    "Cushion covers and fabric gift bags from Made by Hand. Further home textiles will follow.",
};

const edits = [
  { href: "/shop/cushion-covers", label: "Cushion covers" },
  { href: "/shop/gift-bags", label: "Gift bags" },
];

export default async function ShopPage(props: PageProps<"/shop">) {
  const { sort } = await props.searchParams;
  const activeSort = parseSort(sort);
  const products = await getProducts({
    first: 24,
    ...sortToQuery(activeSort),
  });

  return (
    <main>
      {isPreviewCatalogActive() ? <PreviewNotice /> : null}
      <PageHeader
        eyebrow="The first collection."
        title="Shop"
        description="Cushion covers and fabric gift bags. Bedding and table linens are not in the shop yet."
      />

      <nav className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-3 px-6 pt-4 italic">
        {edits.map((edit) => (
          <Link
            key={edit.href}
            href={edit.href}
            className="transition-opacity hover:opacity-60"
          >
            {edit.label}
          </Link>
        ))}
      </nav>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-navy/15 pb-6">
          <p className="text-sm tracking-[0.16em] uppercase">
            {products.length === 0
              ? "No pieces yet"
              : `${products.length} ${products.length === 1 ? "piece" : "pieces"}`}
          </p>
          <SortSelect value={activeSort} />
        </div>

        <div className="mt-16">
          <ProductGrid
            products={products}
            emptyMessage="The shop is being prepared. Pieces will appear here as they are ready to sell."
          />
        </div>
      </div>
    </main>
  );
}
