import type { Metadata } from "next";
import QuietLink from "@/components/QuietLink";
import ShopifyImage from "@/components/ShopifyImage";

export const metadata: Metadata = {
  title: "Gifting",
  description:
    "Cushion covers and cloth gift bags, presented with care. Packaging details will be confirmed as the shop opens.",
};

export default function GiftingPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">Something to give.</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Gifting</h1>
        <p className="mt-6 text-lg leading-relaxed">
          A present from this house should feel considered before it is opened,
          and useful after. The first gifts are cushion covers and fabric gift
          bags.
        </p>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 lg:grid-cols-2">
        <div className="flex aspect-square items-center justify-center bg-white">
          <ShopifyImage
            src="https://cdn.shopify.com/s/files/1/0853/5005/6192/files/mbh-rollout-g1.webp?v=1797962794"
            alt="Two embroidered gift bags on a wooden table, one with a butterfly and one with lavender"
            width={3200}
            height={2133}
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="h-auto w-full object-contain"
          />
        </div>
        <div className="text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl">The presentation</h2>
          <p className="mt-6 text-lg leading-relaxed">
            Packaging is part of the pleasure of giving. The direction being
            explored is a burgundy box, ivory tissue, and the wordmark. Folding,
            tissue and the final box are still being decided, so they are not
            described here as a finished unboxing.
          </p>
          <p className="mt-6 text-lg leading-relaxed">
            A cloth gift bag can also be the wrapping, kept and used again.
          </p>
          <QuietLink href="/shop/gift-bags" className="mt-8 inline-block text-lg">
            Gift bags
          </QuietLink>
        </div>
      </section>

      <section className="bg-beige px-6 py-24 text-center">
        <p className="script-accent">For a person, or for a room.</p>
        <h2 className="mt-4 text-3xl sm:text-4xl">Either is welcome</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">
          Some pieces will be bought as gifts. Some will be bought for the
          buyer&rsquo;s own house. Both are the point.
        </p>
        <QuietLink href="/shop/cushion-covers" className="mt-8 inline-block text-lg">
          Cushion covers
        </QuietLink>
      </section>
    </main>
  );
}
