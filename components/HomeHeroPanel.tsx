import Link from "next/link";

type HomeHeroPanelProps = {
  href: string;
  imageSrc: string;
  imageSrcMobile?: string;
  imageAlt: string;
  heading: [string, string];
  tone: "light" | "dark";
  crop: "cushion" | "bags";
  eager?: boolean;
};

export default function HomeHeroPanel({
  href,
  imageSrc,
  imageSrcMobile,
  imageAlt,
  heading,
  tone,
  crop,
  eager = false,
}: HomeHeroPanelProps) {
  const textClass = tone === "light" ? "text-black" : "text-white";
  const gradientClass =
    tone === "light"
      ? "bg-gradient-to-t from-white/55 via-white/10 to-transparent"
      : "bg-gradient-to-t from-black/55 via-black/15 to-transparent";

  return (
    <section className="home-hero relative w-full overflow-hidden">
      <picture>
        {imageSrcMobile ? (
          <source media="(max-width: 767px)" srcSet={imageSrcMobile} />
        ) : null}
        {/* Local homepage photography from the Hifi frames. */}
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`home-hero-photo home-hero-photo-${crop}`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[48%] ${gradientClass}`}
      />

      <div className={`home-hero-copy ${textClass}`}>
        <h2 className="home-hero-heading">
          <span className="block">{heading[0].toUpperCase()}</span>
          <span className="block">{heading[1].toUpperCase()}</span>
        </h2>
        <p className="home-hero-subtitle">
          Beautifully crafted for everyday living
        </p>
        <Link href={href} className="home-hero-cta">
          Buy now
        </Link>
      </div>
    </section>
  );
}
