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
      <h1 className="mt-3 text-4xl">This page did not load</h1>
      <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed">
        This is usually a hiccup talking to the shop. Trying again often sorts
        it.
      </p>

      {error.digest && (
        <p className="mt-4 text-sm tracking-[0.16em] uppercase">
          Reference {error.digest}
        </p>
      )}

      <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
        <button type="button" onClick={() => retry()} className="italic text-lg">
          Try again
        </button>
        <Link href="/" className="italic text-lg">
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
