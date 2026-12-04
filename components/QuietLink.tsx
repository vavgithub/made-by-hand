import Link from "next/link";

type QuietLinkProps = {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  className?: string;
};

export default function QuietLink({
  href,
  children,
  light = false,
  className = "",
}: QuietLinkProps) {
  return (
    <Link
      href={href}
      className={`italic transition-opacity hover:opacity-60 ${light ? "text-ivory" : "text-burgundy"} ${className}`}
    >
      {children}
    </Link>
  );
}
