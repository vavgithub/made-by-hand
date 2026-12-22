import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact details for Made by Hand will be published when a public desk is ready.",
};

export default function ContactPage() {
  return (
    <main>
      <header className="mx-auto max-w-2xl px-6 pt-16 pb-8 text-center sm:pt-20">
        <p className="script-accent">Write to the house.</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Contact</h1>
        <p className="mt-6 text-lg leading-relaxed">
          A postal address, a studio email and opening hours are not published
          yet. There is no form on this page, because a note left here would
          not be sent.
        </p>
      </header>
    </main>
  );
}
