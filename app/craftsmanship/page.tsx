import type { Metadata } from "next";
import QuietLink from "@/components/QuietLink";
import ShopifyImage from "@/components/ShopifyImage";

export const metadata: Metadata = {
  title: "Craftsmanship",
  description:
    "Hand embroidery, block printing, botanical motifs and cloth chosen for comfort. Specifications are published with each piece.",
};

const practices = [
  {
    title: "Hand embroidery",
    body: "Botanical and floral stitches, meant to be seen and also to leave the cloth soft.",
  },
  {
    title: "Hand-block printing",
    body: "A traditional way of putting pattern on cloth, used with a light hand.",
  },
  {
    title: "Borders and piping",
    body: "Edges, outlines and finishing details that keep a piece from feeling unfinished.",
  },
  {
    title: "Cloth",
    body: "Fine cotton, cotton-linen, percale, sateen, muslin and cambric are all being considered. The cloth for each piece will be named when it is settled.",
  },
];

export default function CraftsmanshipPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">How a piece is considered.</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Craftsmanship</h1>
        <p className="mt-6 text-lg leading-relaxed">
          The direction is traditional textile skill, refined enough for a
          contemporary room. Thread counts, fibre blends and the making of any
          one product stay unpublished until they are confirmed.
        </p>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <div className="flex aspect-square items-center justify-center bg-white">
          <ShopifyImage
            src="https://cdn.shopify.com/s/files/1/0853/5005/6192/files/mbh-rollout-a2.webp?v=1797962794"
            alt="Close view of the embroidered dachshund on the cushion cover"
            width={2560}
            height={2560}
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="h-full w-full object-contain"
          />
        </div>
        <ul className="flex flex-col gap-10">
          {practices.map((practice) => (
            <li key={practice.title}>
              <h2 className="text-xl">{practice.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{practice.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white px-6 py-24 text-center text-black">
        <p className="script-accent">Hotel-soft, in time.</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl sm:text-4xl">
          Bedding is an ambition, not a product
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">
          The hope for sheets, pillowcases, quilts and covers is an easy,
          indulgent softness. Those pieces are not in the shop. When they
          arrive, their cloth will be described plainly.
        </p>
        <QuietLink href="/shop" className="mt-8 inline-block text-lg">
          Shop what is here
        </QuietLink>
      </section>
    </main>
  );
}
