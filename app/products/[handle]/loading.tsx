export default function ProductLoading() {
  return (
    <main className="mx-auto grid max-w-6xl gap-14 px-6 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <div className="aspect-[4/5] animate-pulse bg-linen" />

      <div className="flex flex-col gap-6">
        <div className="h-4 w-32 animate-pulse bg-linen" />
        <div className="h-10 w-3/4 animate-pulse bg-linen" />
        <div className="h-7 w-24 animate-pulse bg-linen" />
        <div className="h-12 w-full animate-pulse bg-linen" />
        <div className="h-3 w-full animate-pulse bg-linen" />
        <div className="h-3 w-5/6 animate-pulse bg-linen" />
      </div>
    </main>
  );
}
