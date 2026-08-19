import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function CollectionLoading() {
  return (
    <main>
      <div className="border-b rule-soft">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="h-4 w-28 animate-pulse bg-linen" />
          <div className="mt-5 h-10 w-2/3 max-w-md animate-pulse bg-linen" />
          <div className="mt-6 h-3 w-full max-w-lg animate-pulse bg-linen" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="border-b rule-soft pb-6">
          <div className="h-3 w-24 animate-pulse bg-linen" />
        </div>
        <div className="mt-14">
          <ProductGridSkeleton />
        </div>
      </div>
    </main>
  );
}
