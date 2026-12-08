import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductPhoto from "@/components/ProductPhoto";
import ProductPurchase from "@/components/ProductPurchase";
import { getProductByHandle, getProducts } from "@/lib/shopify";

const craftNotes = [
  {
    title: "Material",
    body: "Named on this piece once the cloth is confirmed. It is not guessed here.",
  },
  {
    title: "Dimensions",
    body: "Published with the piece. Sizes are not estimated in advance.",
  },
  {
    title: "Care",
    body: "Wash and keeping instructions travel with the piece, because embroidery and weave differ.",
  },
  {
    title: "Shipping and returns",
    body: "Both will be confirmed before the shop opens. See the notes in the footer.",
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
          <Link href="/shop" className="text-burgundy">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{product.title}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="flex flex-col gap-4">
          {product.images.length === 0 ? (
            <ProductPhoto
              eager
              sizes="(min-width: 1024px) 55vw, 92vw"
              className="aspect-[4/5]"
            />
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
          <p className="script-accent">From the collection</p>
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

          <div className="mt-10 bg-beige px-7 py-6 text-center">
            <p className="script-accent">Included</p>
            <p className="mt-2 text-base leading-relaxed">
              The piece as it is described above. Packaging details are still
              being composed and are not listed as a finished set.
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t rule-soft">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="script-accent">Alongside it.</p>
                <h2 className="mt-2 text-3xl">Other pieces</h2>
              </div>
              <Link
                href="/shop"
                className="text-burgundy"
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
