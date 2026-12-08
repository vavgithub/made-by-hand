import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductPhoto from "@/components/ProductPhoto";
import { getCollections } from "@/lib/shopify";

export const metadata = {
  title: "Collections",
  description:
    "Groups of pieces from the Made by Hand shop, when the store has published them.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <main>
      <PageHeader
        eyebrow="Grouped together."
        title="Collections"
        description="These are the groups published in the shop. Cushion covers and gift bags also have their own pages."
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        {collections.length === 0 ? (
          <p className="text-[0.95rem] text-ink-soft">
            No collections have been published yet. Cushion covers and gift bags
            can still be browsed from the shop.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
            {collections.map((collection, index) => (
              <li key={collection.id}>
                <Link
                  href={`/collections/${collection.handle}`}
                  className="group block text-navy"
                >
                  {collection.image ? (
                    <div className="relative aspect-[3/2] overflow-hidden bg-linen">
                      <Image
                        src={collection.image.url}
                        alt={collection.image.altText ?? collection.title}
                        fill
                        sizes="(min-width: 640px) 45vw, 90vw"
                        loading={index === 0 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <ProductPhoto
                      eager={index === 0}
                      sizes="(min-width: 640px) 45vw, 90vw"
                      zoom
                      className="aspect-[3/2]"
                    />
                  )}

                  <h2 className="mt-4 text-2xl">
                    {collection.title}
                  </h2>
                  {collection.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                      {collection.description}
                    </p>
                  )}
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-burgundy">
                    View collection
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
