import type { Metadata } from "next";
import ColorPlate from "@/components/ColorPlate";
import QuietLink from "@/components/QuietLink";
import SectionIntro from "@/components/SectionIntro";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Made by Hand is a home textiles house devoted to craftsmanship, comfort and objects that make a house feel like a home.",
};

const beliefs = [
  {
    title: "Craft, kept close",
    body: "Hand embroidery, block printing and finishing details are the point, not a decoration added at the end.",
  },
  {
    title: "Comfort, every day",
    body: "Beauty that only works in a photograph is of little use. The cloth should be a pleasure to live with.",
  },
  {
    title: "Time, not a season",
    body: "The house is interested in pieces that stay. Trend is a poor reason to make something.",
  },
];

export default function OurStoryPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">A house for cloth.</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Our story</h1>
      </header>

      <section className="mx-auto max-w-2xl px-6 pb-20 text-center text-lg leading-relaxed">
        <p>
          Made by Hand is an emerging house for home textiles. The ambition is
          simple to say and slow to do: exceptionally comfortable, carefully
          made objects for ordinary days. Cushion covers and fabric gift bags
          come first. The wider house — bedding, table linens, the rest — will
          follow when it is ready.
        </p>
        <p className="mt-6">
          It is not a general décor shop. The work brings traditional textile
          craft into rooms that are contemporary, warm and actually used.
        </p>
      </section>

      <section className="bg-beige px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <ColorPlate
            tone="rose"
            label="A rose plate beside the story of the house"
          />
          <div className="text-center lg:text-left">
            <p className="script-accent">Why it exists.</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">The human touch</h2>
            <p className="mt-6 text-lg leading-relaxed">
              A house feels like itself in the things you touch without
              thinking. Made by Hand begins there: softness, a considered
              pattern, a small detail of stitching. The people behind the house
              will be introduced properly. Until then, the work can speak first.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <SectionIntro title="What the house holds to" />
        <dl className="mx-auto mt-16 grid max-w-5xl gap-12 sm:grid-cols-3">
          {beliefs.map((belief) => (
            <div key={belief.title} className="text-center">
              <dt className="text-lg tracking-[0.08em] uppercase">
                {belief.title}
              </dt>
              <dd className="mt-4 text-lg leading-relaxed">{belief.body}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 text-center">
          <QuietLink href="/craftsmanship" className="text-lg">
            On craftsmanship
          </QuietLink>
        </div>
      </section>
    </main>
  );
}
