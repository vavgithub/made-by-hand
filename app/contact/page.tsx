import type { Metadata } from "next";
import NoteForm from "@/components/NoteForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Made by Hand. A studio address will be published before the shop opens.",
};

export default function ContactPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">Write to the house.</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Contact</h1>
        <p className="mt-6 text-lg leading-relaxed">
          A postal address, a studio email and opening hours will be published
          before the shop opens. Until then, there is no public desk to visit
          and no address to invent.
        </p>
      </header>

      <section className="px-6 pt-6 pb-24">
        <NoteForm />
      </section>
    </main>
  );
}
