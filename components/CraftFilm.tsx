import Image from "next/image";

type CraftFilmProps = {
  posterUrl?: string;
  posterAlt?: string;
};

const videoUrl = process.env.NEXT_PUBLIC_CRAFT_VIDEO_URL;

export default function CraftFilm({ posterUrl, posterAlt }: CraftFilmProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-col gap-3 text-center">
        <p className="script-accent">Behind the scenes</p>
        <h2 className="text-3xl sm:text-4xl">Two minutes in the studio</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          No machines, no shortcuts — just hands, tools that have been resharpened
          a hundred times, and a lot of patience while things dry.
        </p>
      </div>

      <div className="relative mt-12 aspect-video overflow-hidden bg-sand">
        {videoUrl ? (
          <video
            className="h-full w-full object-cover"
            src={videoUrl}
            poster={posterUrl}
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <>
            {posterUrl && (
              <Image
                src={posterUrl}
                alt={posterAlt ?? "Work in progress in the studio"}
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 grid place-items-center bg-ink/25">
              <div className="flex flex-col items-center gap-4 text-cream">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-cream/70">
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-1 h-6 w-6 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <p className="text-xs uppercase tracking-[0.22em]">
                  Studio film coming soon
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
