import Image from "next/image";

export const standInProductPhoto = {
  src: "/products/embroidered-cushion.jpg",
  alt: "White cushion cover with black piping and an embroidered dachshund holding a red garland",
} as const;

type ProductPhotoProps = {
  className?: string;
  sizes?: string;
  eager?: boolean;
  alt?: string;
  zoom?: boolean;
};

export default function ProductPhoto({
  className = "aspect-[3/4]",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  eager = false,
  alt = standInProductPhoto.alt,
  zoom = false,
}: ProductPhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-beige ${className}`}>
      <Image
        src={standInProductPhoto.src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover object-[22%_center] ${
          zoom
            ? "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            : ""
        }`}
        preload={eager}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}
