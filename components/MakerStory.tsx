import Image from "next/image";

type MakerStoryProps = {
  imageUrl?: string;
  imageAlt?: string;
};

export default function MakerStory({ imageUrl, imageAlt }: MakerStoryProps) {
  return (
    <section className="border-y rule-soft bg-linen">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt ?? "At work in the studio"}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center px-8 text-center text-sm text-ink-soft">
              A portrait of the maker belongs here
            </div>
          )}
          <span className="absolute bottom-0 left-0 bg-cream px-5 py-3 text-xs uppercase tracking-[0.2em] text-ink-soft">
            The studio, 6am
          </span>
        </div>

        <div>
          <p className="script-accent">Meet the maker</p>
          <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
            Everything here is made in one small room, by two pairs of hands.
          </h2>

          <div className="mt-6 flex flex-col gap-5 text-[0.95rem] leading-relaxed text-ink-soft">
            <p>
              We started with a secondhand wheel in a garage and a stubborn
              belief that the things you use every day should be worth keeping.
              Nothing is mass produced, nothing is outsourced, and nothing leaves
              the studio until it feels right in the hand.
            </p>
            <p>
              Each piece is thrown, trimmed, stitched or planed one at a time,
              then left to rest and cure on its own schedule. That&rsquo;s why an
              order sometimes takes a week — and why the glaze on your mug will
              never appear on anyone else&rsquo;s.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t rule-soft pt-8">
            {[
              { value: "1 by 1", label: "Made to order" },
              { value: "6 yrs", label: "In the studio" },
              { value: "100%", label: "Natural materials" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl">{stat.value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-ink-soft">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
