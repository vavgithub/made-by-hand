import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductPurchase from "@/components/ProductPurchase";
import { getProductByHandle, getProducts } from "@/lib/shopify";

const craftNotes = [
  {
    title: "Materials",
    body: "Natural, locally sourced and finished with food-safe glaze or plant-based oil.",
  },
  {
    title: "Care",
    body: "Wash by hand in warm water. Avoid the dishwasher and sudden temperature changes.",
  },
  {
    title: "Making time",
    body: "Made to order in the studio. Allow 5–7 days before we pack and ship it.",
  },
];

export async function generateMetadata(
  props: PageProps<"/products/[handle]">,
) {
  const { handle } = await props.params;
  const product = await getProductByHandle(handle);

  if (!product) return { title: "Product not found" };

  return {
    title: product.title,
    description: product.description.slice(0, 155),
  };
}

export default async function ProductPage(
  props: PageProps<"/products/[handle]">,
) {
  const { handle } = await props.params;
  const [product, allProducts] = await Promise.all([
    getProductByHandle(handle),
    getProducts({ first: 8 }),
  ]);

  if (!product) notFound();

  const related = allProducts
    .filter((item) => item.handle !== product.handle)
    .slice(0, 3);

  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <nav className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-soft">
          <Link href="/shop" className="transition-colors hover:text-clay">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{product.title}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="flex flex-col gap-4">
          {product.images.length === 0 ? (
            <div className="aspect-[4/5] bg-linen" />
          ) : (
            product.images.map((image, index) => (
              <div
                key={image.url}
                className={`relative overflow-hidden bg-linen ${
                  index === 0 ? "aspect-[4/5]" : "aspect-square"
                }`}
              >
                <Image
                  src={image.url}
                  alt={image.altText ?? product.title}
                  fill
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  className="object-cover"
                  preload={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            ))
          )}
        </div>

        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="script-accent">One of a kind</p>
          <h1 className="mt-3 text-4xl leading-tight">{product.title}</h1>

          <div className="mt-8 border-t rule-soft pt-8">
            <ProductPurchase variants={product.variants} />
          </div>

          {product.descriptionHtml && (
            <div
              className="prose-craft mt-10 border-t rule-soft pt-8"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          )}

          <dl className="mt-10 flex flex-col gap-6 border-t rule-soft pt-8">
            {craftNotes.map((note) => (
              <div key={note.title}>
                <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                  {note.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {note.body}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 bg-linen px-7 py-6">
            <p className="script-accent">A note from the studio</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Small variations in colour, texture and size are part of the
              process — they&rsquo;re the proof a person made this, not a machine.
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t rule-soft">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="script-accent">You might also like</p>
                <h2 className="mt-2 text-3xl">From the same bench</h2>
              </div>
              <Link
                href="/shop"
                className="border-b border-ink/30 pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
              >
                View everything
              </Link>
            </div>

            <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
