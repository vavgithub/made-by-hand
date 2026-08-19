import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getCollections } from "@/lib/shopify";

export const metadata = {
  title: "Collections",
  description:
    "Browse the studio by material and craft — ceramics, textiles and wood.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <main>
      <PageHeader
        eyebrow="Grouped by hand"
        title="Collections"
        description="Each collection gathers pieces that share a material or a technique, so you can find things that sit well together on a shelf."
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        {collections.length === 0 ? (
          <p className="text-[0.95rem] text-ink-soft">
            No collections yet. Create one in your Shopify admin under Products
            &rarr; Collections and it will show up here.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
            {collections.map((collection, index) => (
              <li key={collection.id}>
                <Link
                  href={`/collections/${collection.handle}`}
                  className="group block"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-linen">
                    {collection.image ? (
                      <Image
                        src={collection.image.url}
                        alt={collection.image.altText ?? collection.title}
                        fill
                        sizes="(min-width: 640px) 45vw, 90vw"
                        loading={index === 0 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center text-sm text-ink-soft">
                        {collection.title}
                      </div>
                    )}
                  </div>

                  <h2 className="mt-4 text-2xl transition-colors group-hover:text-clay">
                    {collection.title}
                  </h2>
                  {collection.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                      {collection.description}
                    </p>
                  )}
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-clay">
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
