import PageHeader from "@/components/PageHeader";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function ShopLoading() {
  return (
    <main>
      <PageHeader
        eyebrow="Everything we make"
        title="The shop"
        description="Small quantities of each piece. When something sells out it comes back once the next batch has been thrown, dried and fired."
      />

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
