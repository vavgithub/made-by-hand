import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="script-accent">Not in the shop.</p>
      <h1 className="mt-3 text-5xl">Product not found</h1>
      <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed">
        This piece is not in the current collection. It may have been retired,
        or the address may be incomplete.
      </p>
      <p className="mt-12 text-lg italic">
        <Link href="/shop" className="text-black">
          Return to the shop
        </Link>
      </p>
    </main>
  );
}
