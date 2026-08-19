import CraftFilm from "@/components/CraftFilm";
import PageHeader from "@/components/PageHeader";
import { getProducts } from "@/lib/shopify";

export const metadata = {
  title: "Our process",
  description:
    "How a piece goes from raw clay, linen or hardwood to something that ships in recycled paper.",
};

const stages = [
  {
    step: "01",
    title: "Sourcing",
    body: "Clay from a quarry four hours south, undyed linen from a mill that still uses the same looms, and offcut hardwood we buy by the crate so it doesn't get burned.",
  },
  {
    step: "02",
    title: "Shaping",
    body: "Thrown on the wheel, cut and stitched, or planed by hand. Every piece is made individually, which is why sizes vary by a few millimetres.",
  },
  {
    step: "03",
    title: "Resting",
    body: "Clay dries slowly under cloth for a week so it doesn't crack. Wood is oiled and left to drink it in. Nothing here is rushed to hit a deadline.",
  },
  {
    step: "04",
    title: "Firing & finishing",
    body: "Two firings, glazed in between with food-safe glaze mixed in the studio. Textiles are washed once so they arrive already soft.",
  },
  {
    step: "05",
    title: "Signing & packing",
    body: "Signed on the base, wrapped in recycled paper and shredded card, and posted within a week of the order landing.",
  },
];

export default async function ProcessPage() {
  const products = await getProducts({ first: 1 });
  const poster = products[0]?.featuredImage;

  return (
    <main>
      <PageHeader
        eyebrow="From raw material to your shelf"
        title="How each piece gets made"
        description="There are five stages, and none of them can be hurried. Together they take between one and three weeks depending on what you've ordered."
      />

      <section className="mx-auto max-w-4xl px-6 py-20">
        <ol className="flex flex-col">
          {stages.map((stage) => (
            <li
              key={stage.step}
              className="grid gap-4 border-b rule-soft py-10 first:pt-0 last:border-b-0 sm:grid-cols-[6rem_1fr] sm:gap-8"
            >
              <p className="font-display text-2xl text-clay">{stage.step}</p>
              <div>
                <h2 className="text-2xl">{stage.title}</h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {stage.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="border-t rule-soft">
        <CraftFilm
          posterUrl={poster?.url}
          posterAlt={poster?.altText ?? undefined}
        />
      </div>
    </main>
  );
}
