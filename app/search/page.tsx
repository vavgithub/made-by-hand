import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/ProductGrid";
import SearchForm from "@/components/SearchForm";
import { searchProducts } from "@/lib/shopify";

export const metadata = {
  title: "Search",
  description: "Search everything currently made in the studio.",
};

export default async function SearchPage(props: PageProps<"/search">) {
  const { q } = await props.searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const products = query ? await searchProducts(query) : [];

  return (
    <main>
      <PageHeader
        eyebrow="Looking for something?"
        title="Search the studio"
        description="Search by name, material or the kind of thing you need — mug, bowl, apron, board."
      >
        <SearchForm initialQuery={query} />
      </PageHeader>

      <div className="mx-auto max-w-6xl px-6 py-14">
        {!query ? (
          <div className="text-[0.95rem] leading-relaxed text-ink-soft">
            <p>Type something above to begin, or</p>
            <Link
              href="/shop"
              className="mt-3 inline-block border-b border-ink/30 pb-1 text-ink transition-colors hover:border-clay hover:text-clay"
            >
              browse everything in the shop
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
                emptyMessage={`Nothing matched "${query}". Try a broader word like "mug" or "linen".`}
              />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
