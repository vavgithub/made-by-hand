import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "What Made by Hand is making now, and what is still being decided.",
};

const questions = [
  {
    q: "What can I buy now?",
    a: "The launch is decorative cushion covers and fabric gift bags. They will appear in the shop as each piece is ready.",
  },
  {
    q: "Are there sheets, quilts or table linens?",
    a: "Not yet. Those categories are being considered. They are not for sale.",
  },
  {
    q: "Where are the cloth and size details?",
    a: "They will be published on the product itself. Thread count and fibre are not stated until they are confirmed.",
  },
  {
    q: "Do you ship, and can I return a piece?",
    a: "Shipping and returns are still being written. Both will be published before the shop opens.",
  },
  {
    q: "Is there a studio to visit?",
    a: "Not at the moment. An address, if there is to be one, will be shared on the contact page.",
  },
  {
    q: "How do I hear about new pieces?",
    a: "The mailing list opens with the collection. The form on the homepage is not storing addresses yet.",
  },
];

export default function FaqPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">Plain answers.</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Questions</h1>
      </header>
      <div className="mx-auto max-w-2xl px-6 pb-24">
        {questions.map((item) => (
          <details
            key={item.q}
            className="group border-b border-burgundy/15 py-5 text-left"
          >
            <summary className="cursor-pointer list-none text-lg marker:content-none">
              <span className="flex items-baseline justify-between gap-6">
                {item.q}
                <span aria-hidden="true" className="text-sm tracking-[0.16em]">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">–</span>
                </span>
              </span>
            </summary>
            <p className="mt-4 text-lg leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
