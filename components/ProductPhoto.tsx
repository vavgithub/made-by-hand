type ProductPhotoProps = {
  className?: string;
  sizes?: string;
  eager?: boolean;
  alt?: string;
  zoom?: boolean;
};

export default function ProductPhoto({
  className = "aspect-[3/4]",
  alt = "Photograph not available",
}: ProductPhotoProps) {
  return (
    <div
      className={`flex items-center justify-center bg-beige text-sm italic text-black/60 ${className}`}
    >
      <span>{alt}</span>
    </div>
  );
}
