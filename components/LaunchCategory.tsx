import type { Metadata } from "next";
import PreviewNotice from "@/components/PreviewNotice";
import ProductGrid from "@/components/ProductGrid";
import QuietLink from "@/components/QuietLink";
import { getLaunchProducts, type LaunchCategory } from "@/lib/categories";
import { isPreviewCatalogActive } from "@/lib/shopify";

const copy = {
  cushions: {
    title: "Cushion covers",
    eyebrow: "For the places you sit.",
    description:
      "Decorative cushion covers are part of the first collection. Cloth, embroidery and size are listed on each piece.",
  },
  bags: {
    title: "Gift bags",
    eyebrow: "Cloth, instead of paper.",
    description:
      "Fabric gift bags for presents that deserve better than a crumpled sheet. Cloth and size are listed on each piece.",
  },
} as const;

export function categoryMetadata(category: LaunchCategory): Metadata {
  return {
    title: copy[category].title,
    description: copy[category].description,
  };
}

export default async function LaunchCategoryPage({
  category,
}: {
  category: LaunchCategory;
}) {
  const products = await getLaunchProducts(category);
  const text = copy[category];

  return (
    <main>
      {isPreviewCatalogActive() ? <PreviewNotice /> : null}
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">{text.eyebrow}</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">{text.title}</h1>
        <p className="mt-6 text-lg leading-relaxed">{text.description}</p>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <ProductGrid
          products={products}
          emptyMessage="Nothing from this edit is in the shop yet. The pieces will appear here as they are finished."
        />
        <div className="mt-16 text-center">
          <QuietLink href="/shop" className="text-lg">
            All of the shop
          </QuietLink>
        </div>
      </div>
    </main>
  );
}
