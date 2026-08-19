import MakerStory from "@/components/MakerStory";
import PageHeader from "@/components/PageHeader";
import { getProducts } from "@/lib/shopify";

export const metadata = {
  title: "Meet the maker",
  description:
    "The story behind Made by Hand — two pairs of hands, one small studio, and a lot of patience while things dry.",
};

const beliefs = [
  {
    title: "Slow beats scale",
    body: "We would rather make forty good mugs a month than four hundred forgettable ones.",
  },
  {
    title: "Honest materials",
    body: "Clay, linen, hardwood, plant oil. Nothing that pretends to be something else.",
  },
  {
    title: "Built to be repaired",
    body: "If we can fix it rather than replace it, we will. Write to us and we'll sort it out.",
  },
];

export default async function AboutPage() {
  const products = await getProducts({ first: 3 });
  const storyImage = products[1]?.featuredImage ?? products[0]?.featuredImage;

  return (
    <main>
      <PageHeader
        eyebrow="Who makes your things"
        title="A small studio, two pairs of hands"
        description="We are Ana and Tom. We make everything in this shop ourselves, in a single room with north-facing light and a kiln that we have named but will not tell you about."
      />

      <MakerStory
        imageUrl={storyImage?.url}
        imageAlt={storyImage?.altText ?? undefined}
      />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="script-accent">What we hold to</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Three things we believe</h2>

        <dl className="mt-14 grid gap-10 sm:grid-cols-3">
          {beliefs.map((belief) => (
            <div key={belief.title} className="border-t rule-soft pt-6">
              <dt className="font-display text-xl">{belief.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-ink-soft">
                {belief.body}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y rule-soft bg-linen">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="script-accent">In their words</p>
          <blockquote className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
            &ldquo;I bought one bowl to try it. Four years later it&rsquo;s the
            one I reach for every single morning.&rdquo;
          </blockquote>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ink-soft">
            Priya, customer since 2022
          </p>
        </div>
      </section>
    </main>
  );
}
