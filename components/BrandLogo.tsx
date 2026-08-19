import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  className?: string;
  preload?: boolean;
};

export default function BrandLogo({
  className = "",
  preload = false,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Made by Hand — home"
      className={`inline-flex shrink-0 overflow-hidden ${className}`}
    >
      <Image
        src="/brand/logo.png"
        alt="Made by Hand"
        width={140}
        height={56}
        preload={preload}
        className="h-auto w-[140px] mix-blend-multiply"
      />
    </Link>
  );
}
