import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductGrid from "@/components/ProductGrid";
import { getCollectionByHandle } from "@/lib/shopify";

export async function generateMetadata(
  props: PageProps<"/collections/[handle]">,
) {
  const { handle } = await props.params;
  const collection = await getCollectionByHandle(handle);

  if (!collection) return { title: "Collection not found" };

  return {
    title: collection.title,
    description:
      collection.description.slice(0, 155) ||
      `Handmade pieces from the ${collection.title} collection.`,
  };
}

export default async function CollectionPage(
  props: PageProps<"/collections/[handle]">,
) {
  const { handle } = await props.params;
  const collection = await getCollectionByHandle(handle);

  if (!collection) notFound();

  return (
    <main>
      <PageHeader
        eyebrow="Collection"
        title={collection.title}
        description={collection.description || undefined}
      />

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b rule-soft pb-6">
          <p className="text-xs uppercase tracking-[0.16em] text-ink-soft">
            {collection.products.length}{" "}
            {collection.products.length === 1 ? "piece" : "pieces"}
          </p>
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-clay"
          >
            All collections
          </Link>
        </div>

        <div className="mt-14">
          <ProductGrid
            products={collection.products}
            emptyMessage="This collection is empty for now. Add products to it in your Shopify admin."
          />
        </div>
      </div>
    </main>
  );
}
