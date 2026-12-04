import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  tone?: "burgundy" | "ivory";
  className?: string;
  preload?: boolean;
};

export default function BrandLogo({
  tone = "burgundy",
  className = "",
  preload = false,
}: BrandLogoProps) {
  const src =
    tone === "ivory"
      ? "/brand/made-wordmark-white.png"
      : "/brand/made-wordmark.png";

  return (
    <Link
      href="/"
      aria-label="Made by Hand — home"
      className={`inline-flex shrink-0 ${className}`}
    >
      <Image
        src={src}
        alt="Made"
        width={300}
        height={122}
        preload={preload}
        className="h-auto w-[168px] sm:w-[196px]"
      />
    </Link>
  );
}
