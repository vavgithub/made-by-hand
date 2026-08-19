export default function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul
      className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <li key={index} className="animate-pulse">
          <div className="aspect-[4/5] bg-linen" />
          <div className="mt-4 h-4 w-2/3 bg-linen" />
          <div className="mt-2 h-3 w-1/4 bg-linen" />
        </li>
      ))}
    </ul>
  );
}
