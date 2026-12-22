import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PreviewNotice from "@/components/PreviewNotice";
import ProductGrid from "@/components/ProductGrid";
import SearchForm from "@/components/SearchForm";
import { isPreviewCatalogActive, searchProducts } from "@/lib/shopify";

export const metadata = {
  title: "Search",
  description: "Search cushion covers, gift bags and whatever else is in the shop.",
};

export default async function SearchPage(props: PageProps<"/search">) {
  const { q } = await props.searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const products = query ? await searchProducts(query) : [];

  return (
    <main>
      {isPreviewCatalogActive() ? <PreviewNotice /> : null}
      <PageHeader
        eyebrow="Looking for a piece?"
        title="Search"
        description="Search by name. Cloth and colour can be tried once they are written on the products."
      >
        <SearchForm initialQuery={query} />
      </PageHeader>

      <div className="mx-auto max-w-6xl px-6 py-14">
        {!query ? (
          <div className="text-center text-lg leading-relaxed">
            <p>Type a word above, or</p>
            <Link href="/shop" className="mt-3 inline-block italic">
              browse the shop
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b rule-soft pb-6">
              <p className="text-xs uppercase tracking-[0.16em] text-ink-soft">
                {products.length}{" "}
                {products.length === 1 ? "result" : "results"} for &ldquo;
                {query}&rdquo;
              </p>
            </div>

            <div className="mt-14">
              <ProductGrid
                products={products}
                emptyMessage={`Nothing matched "${query}". Try cushion, bag, or a shorter word.`}
              />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
