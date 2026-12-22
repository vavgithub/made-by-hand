import PageHeader from "@/components/PageHeader";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function ShopLoading() {
  return (
    <main>
      <PageHeader
        eyebrow="The first collection."
        title="Shop"
        description="Cushion covers and fabric gift bags. Bedding and table linens are not in the shop yet."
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
