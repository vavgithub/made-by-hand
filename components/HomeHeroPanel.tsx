import Link from "next/link";
import HomeHeroVideo from "@/components/HomeHeroVideo";

type HomeHeroPanelProps = {
  href: string;
  imageSrc: string;
  imageSrcMobile?: string;
  imageAlt: string;
  heading: [string, string];
  tone: "light" | "dark";
  crop: "cushion" | "bags";
  eager?: boolean;
  video?: boolean;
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
  video = false,
}: HomeHeroPanelProps) {
  const textClass = tone === "light" ? "text-black" : "text-white";

  return (
    <section
      className={`home-hero relative w-full overflow-hidden${
        video ? " home-hero-video" : ""
      }`}
    >
      {video ? (
        <HomeHeroVideo alt={imageAlt} />
      ) : (
        <div className="home-hero-media">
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
        </div>
      )}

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
