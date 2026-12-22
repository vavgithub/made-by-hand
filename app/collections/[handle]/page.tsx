import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PreviewNotice from "@/components/PreviewNotice";
import ProductGrid from "@/components/ProductGrid";
import { getCollectionByHandle, isPreviewCatalogActive } from "@/lib/shopify";

export async function generateMetadata(
  props: PageProps<"/collections/[handle]">,
) {
  const { handle } = await props.params;
  const collection = await getCollectionByHandle(handle);

  if (!collection) notFound();

  return {
    title: collection.title,
    description:
      collection.description.slice(0, 155) ||
      `${collection.title} from Made by Hand.`,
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
      {isPreviewCatalogActive() || collection.id.startsWith("preview:") ? (
        <PreviewNotice />
      ) : null}
      <PageHeader
        eyebrow="Collection"
        title={collection.title}
        description={collection.description || undefined}
      />

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b rule-soft pb-6">
          <p className="text-sm uppercase tracking-[0.16em] text-ink-soft">
            {collection.products.length}{" "}
            {collection.products.length === 1 ? "piece" : "pieces"}
          </p>
          <Link
            href="/collections"
            className="inline-flex min-h-11 items-center text-sm uppercase tracking-[0.16em] text-racing"
          >
            All collections
          </Link>
        </div>

        <div className="mt-14">
          <ProductGrid
            products={collection.products}
            emptyMessage="This collection is empty for now."
          />
        </div>
      </div>
    </main>
  );
}
