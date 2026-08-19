"use client";

import Link from "next/link";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="script-accent">Something slipped</p>
      <h1 className="mt-3 text-4xl">We couldn&rsquo;t load this page</h1>
      <p className="mx-auto mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
        This is usually a hiccup talking to the shop, not something you did.
        Trying again often sorts it.
      </p>

      {error.digest && (
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-ink-soft/70">
          Reference {error.digest}
        </p>
      )}

      <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => retry()}
          className="bg-ink px-8 py-3.5 text-sm tracking-wide text-cream transition-colors hover:bg-clay"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border-b border-ink/25 pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
