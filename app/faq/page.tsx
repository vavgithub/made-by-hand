import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "What Made by Hand is making for the first collection.",
};

const questions = [
  {
    q: "What is in the first collection?",
    a: "The first collection is decorative cushion covers and fabric gift bags.",
  },
  {
    q: "Are there sheets, quilts or table linens?",
    a: "Not yet. Those categories are not for sale.",
  },
  {
    q: "Where are the cloth and size details?",
    a: "Cloth and size are listed on each product page.",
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
            className="group border-b border-navy/15 py-5 text-left"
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
