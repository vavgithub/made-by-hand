import Link from "next/link";

type BrandLogoProps = {
  tone?: "burgundy" | "ivory";
  className?: string;
  preload?: boolean;
};

export default function BrandLogo({
  className = "",
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Made by Hand — home"
      className={`inline-flex shrink-0 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/made-script.svg"
        alt="Made"
        width={110}
        height={46}
      />
    </Link>
  );
}
