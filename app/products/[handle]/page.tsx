import Link from "next/link";
import { notFound } from "next/navigation";
import PreviewNotice from "@/components/PreviewNotice";
import ProductCard from "@/components/ProductCard";
import ProductPhoto from "@/components/ProductPhoto";
import ProductPurchase from "@/components/ProductPurchase";
import ShopifyImage from "@/components/ShopifyImage";
import {
  canUsePreviewCartFallback,
  getProductByHandle,
  getProducts,
  isPreviewCatalogActive,
} from "@/lib/shopify";

export async function generateMetadata(
  props: PageProps<"/products/[handle]">,
) {
  const { handle } = await props.params;
  const product = await getProductByHandle(handle);

  if (!product) notFound();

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
      {isPreviewCatalogActive() || product.id.startsWith("preview:") ? (
        <PreviewNotice />
      ) : null}
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <nav className="flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-ink-soft">
          <Link href="/shop" className="inline-flex min-h-11 items-center text-racing">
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
                className="flex items-center justify-center overflow-hidden bg-white"
              >
                <ShopifyImage
                  src={image.url}
                  alt={image.altText ?? product.title}
                  width={image.width}
                  height={image.height}
                  priority={index === 0}
                  nativeOriginal
                  className="h-auto w-full object-contain"
                />
              </div>
            ))
          )}
        </div>

        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="script-accent">From the collection</p>
          <h1 className="mt-3 text-4xl leading-tight">{product.title}</h1>

          <div className="mt-8 border-t rule-soft pt-8">
            <ProductPurchase
              variants={product.variants}
              previewFallback={product.variants.some((variant) =>
                canUsePreviewCartFallback(product.handle, variant.availableForSale),
              )}
            />
          </div>

          {product.descriptionHtml ? (
            <div
              className="prose-craft mt-10 border-t rule-soft pt-8"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          ) : product.description ? (
            <p className="mt-10 border-t rule-soft pt-8 text-lg leading-relaxed">
              {product.description}
            </p>
          ) : null}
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
