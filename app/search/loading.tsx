import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function SearchLoading() {
  return (
    <main>
      <div className="border-b rule-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="h-4 w-40 animate-pulse bg-linen" />
          <div className="mt-5 h-10 w-2/3 max-w-sm animate-pulse bg-linen" />
          <div className="mt-8 h-11 w-full max-w-md animate-pulse bg-linen" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="border-b rule-soft pb-6">
          <div className="h-3 w-32 animate-pulse bg-linen" />
        </div>
        <div className="mt-14">
          <ProductGridSkeleton count={3} />
        </div>
      </div>
    </main>
  );
}
