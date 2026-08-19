import Image from "next/image";
import Link from "next/link";
import CraftFilm from "@/components/CraftFilm";
import MakerStory from "@/components/MakerStory";
import ProductCard from "@/components/ProductCard";
import { getCollections, getProducts } from "@/lib/shopify";

const craftSteps = [
  {
    step: "01",
    title: "Sourced close to home",
    body: "Local clay, undyed linen and offcut hardwood from a mill two towns over.",
  },
  {
    step: "02",
    title: "Shaped by hand",
    body: "Thrown, stitched or planed one piece at a time — no moulds, no press.",
  },
  {
    step: "03",
    title: "Rested and finished",
    body: "Cured slowly, sanded soft, then signed on the base before it ships.",
  },
];

export default async function Home() {
  const [products, collections] = await Promise.all([
    getProducts({ first: 24 }),
    getCollections(4),
  ]);

  const [heroProduct, ...rest] = products;
  const featured = products.slice(0, 6);
  const storyImage = rest[0]?.featuredImage ?? heroProduct?.featuredImage;

  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pt-24">
        <div>
          <p className="script-accent">Made slowly, in small batches</p>
          <h1 className="mt-4 text-[2.75rem] leading-[1.05] sm:text-6xl">
            Objects with
            <br />
            <span className="italic text-clay">fingerprints</span> on them.
          </h1>
          <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-ink-soft">
            Ceramics, textiles and wood shaped by hand in our studio — the kind of
            things that get better the longer you live with them.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="bg-ink px-8 py-3.5 text-sm tracking-wide text-cream transition-colors hover:bg-clay"
            >
              Shop the collection
            </Link>
            <Link
              href="/about"
              className="border-b border-ink/30 pb-1 text-sm tracking-wide transition-colors hover:border-clay hover:text-clay"
            >
              Meet the maker
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-linen">
            {heroProduct?.featuredImage ? (
              <Image
                src={heroProduct.featuredImage.url}
                alt={heroProduct.featuredImage.altText ?? heroProduct.title}
                fill
                preload
                loading="eager"
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            ) : (
              <div className="grid h-full place-items-center text-sm text-ink-soft">
                Add a product in Shopify to fill this space
              </div>
            )}
          </div>

          {heroProduct && (
            <div className="absolute -bottom-6 left-6 max-w-[15rem] bg-cream px-6 py-5 shadow-[0_1px_24px_rgba(44,40,37,0.08)]">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                New in
              </p>
              <p className="mt-2 leading-snug">{heroProduct.title}</p>
              <Link
                href={`/products/${heroProduct.handle}`}
                className="mt-3 inline-block text-sm text-clay underline decoration-clay/30 underline-offset-4 transition-colors hover:decoration-clay"
              >
                See the piece
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-y rule-soft bg-linen/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 sm:grid-cols-3">
            {craftSteps.map((item) => (
              <div key={item.step}>
                <p className="font-display text-sm text-clay">{item.step}</p>
                <h2 className="mt-3 text-xl">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/process"
            className="mt-12 inline-block border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
          >
            See the whole process
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b rule-soft pb-8">
          <div>
            <p className="script-accent">Fresh from the studio</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Latest pieces</h2>
          </div>
          <Link
            href="/shop"
            className="border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
          >
            View all {products.length} pieces
          </Link>
        </div>

        {featured.length === 0 ? (
          <p className="mt-14 text-ink-soft">
            No products yet — add one in your Shopify admin and it will appear
            here.
          </p>
        ) : (
          <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <li key={product.id}>
                <ProductCard product={product} eager={index === 0} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {collections.length > 0 && (
        <section className="border-y rule-soft bg-linen/60">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="script-accent">Browse by material</p>
                <h2 className="mt-2 text-3xl">Collections</h2>
              </div>
              <Link
                href="/collections"
                className="border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
              >
                All collections
              </Link>
            </div>

            <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {collections.map((collection) => (
                <li key={collection.id}>
                  <Link
                    href={`/collections/${collection.handle}`}
                    className="group block"
                  >
                    <div className="relative aspect-square overflow-hidden bg-sand">
                      {collection.image && (
                        <Image
                          src={collection.image.url}
                          alt={collection.image.altText ?? collection.title}
                          fill
                          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    <h3 className="mt-3 text-lg transition-colors group-hover:text-clay">
                      {collection.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <MakerStory
        imageUrl={storyImage?.url}
        imageAlt={storyImage?.altText ?? undefined}
      />

      <CraftFilm
        posterUrl={heroProduct?.featuredImage?.url}
        posterAlt={heroProduct?.featuredImage?.altText ?? undefined}
      />

      <section className="mx-auto max-w-3xl px-6 pb-8 text-center">
        <p className="script-accent">A small promise</p>
        <h2 className="mt-3 text-2xl leading-snug sm:text-3xl">
          If a piece ever chips, cracks or comes apart at a seam, write to us.
          We&rsquo;ll repair it or make you a new one.
        </h2>
        <Link
          href="/contact"
          className="mt-8 inline-block border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
        >
          How to reach us
        </Link>
      </section>
    </main>
  );
}
