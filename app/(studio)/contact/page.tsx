import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Visit & contact",
  description:
    "Studio hours, where to find us, and how to reach the people who make your order.",
};

const details = [
  {
    heading: "Write to us",
    lines: ["hello@madebyhand.studio", "We reply within two working days."],
  },
  {
    heading: "The studio",
    lines: ["14 Kiln Lane", "Open Saturdays, 10am – 4pm"],
  },
  {
    heading: "Custom orders",
    lines: [
      "Sets, wedding gifts and restaurant work welcome.",
      "Allow four to six weeks.",
    ],
  },
  {
    heading: "Repairs",
    lines: [
      "Chipped or cracked? Send a photo.",
      "We repair or replace, no receipt needed.",
    ],
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Come say hello"
        title="Visit & contact"
        description="The studio is a working space rather than a shop, but we open the doors on Saturdays and you're very welcome to come and watch something being thrown."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {details.map((detail) => (
            <div key={detail.heading} className="border-t rule-soft pt-6">
              <dt className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                {detail.heading}
              </dt>
              <dd className="mt-3 flex flex-col gap-1 text-[0.95rem] leading-relaxed">
                {detail.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 bg-linen px-8 py-10">
          <p className="script-accent">One small ask</p>
          <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            If you&rsquo;re emailing about an existing order, include the order
            number from your confirmation email. It saves us digging through the
            notebook by the kiln.
          </p>
          <a
            href="mailto:hello@madebyhand.studio"
            className="mt-8 inline-block bg-ink px-8 py-3.5 text-sm tracking-wide text-cream transition-colors hover:bg-clay"
          >
            Email the studio
          </a>
        </div>
      </section>
    </main>
  );
}
