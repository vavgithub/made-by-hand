import type { Metadata } from "next";
import QuietLink from "@/components/QuietLink";
import ShopifyImage from "@/components/ShopifyImage";

const aboutLead =
  "Made by Hand is a home textiles and gifting brand by Tamanna Sharma, born from a love of the small details that make a house feel like home.";
const aboutCollection =
  "Our first collection brings together hand-embroidered cushion covers and fabric gift bags, with playful original illustrations, delicate stitches and crisp white cotton percale.";
const aboutBelief =
  "We believe everyday objects should feel personal, considered and enduring.";
const aboutClose =
  "Our pieces bring a little warmth, comfort and character into the everyday, whether kept or given to somebody special.";

export const metadata: Metadata = {
  title: "Our story",
  description: aboutLead,
};

export default function OurStoryPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">Our story</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">
          Thoughtful things, made by hand.
        </h1>
      </header>

      <section className="mx-auto max-w-2xl px-6 pb-16 text-center text-lg leading-relaxed">
        <p>{aboutLead}</p>
        <p className="mt-6">{aboutCollection}</p>
        <p className="mt-6">{aboutBelief}</p>
        <p className="mt-6">{aboutClose}</p>
      </section>

      <section className="bg-beige px-6 py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="flex aspect-square w-full max-w-xl items-center justify-center bg-white">
            <ShopifyImage
              src="https://cdn.shopify.com/s/files/1/0853/5005/6192/files/mbh-rollout-a1.webp?v=1797962794"
              alt="White cushion cover with black piping and an embroidered dachshund"
              width={2560}
              height={2560}
              sizes="(min-width: 1024px) 36rem, 90vw"
              className="h-full w-full object-contain"
            />
          </div>
          <QuietLink href="/shop" className="mt-10 text-lg">
            Shop the first collection
          </QuietLink>
        </div>
      </section>
    </main>
  );
}
