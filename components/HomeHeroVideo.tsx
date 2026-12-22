"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_SRC =
  "https://cdn.shopify.com/videos/c/o/v/c4cb928ec1314e688c626863f97b2ebd.mp4";
const POSTER_SRC =
  "https://cdn.shopify.com/s/files/1/0853/5005/6192/files/preview_images/c4cb928ec1314e688c626863f97b2ebd.thumbnail.0000000000.jpg?v=1797965945";

function prefersStillPlayback() {
  if (typeof window === "undefined") return false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const reducedData = window.matchMedia("(prefers-reduced-data: reduce)").matches;
  const saveData = Boolean(
    "connection" in navigator &&
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData,
  );

  return reducedMotion || reducedData || saveData;
}

export default function HomeHeroVideo({ alt }: { alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stillOnly, setStillOnly] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const syncPreference = () => {
      const nextStillOnly = prefersStillPlayback();
      setStillOnly(nextStillOnly);

      const video = videoRef.current;
      if (!video) return;

      video.muted = true;
      video.defaultMuted = true;

      if (nextStillOnly) {
        video.pause();
        setPlaying(false);
        return;
      }

      void video.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    };

    syncPreference();

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const data = window.matchMedia("(prefers-reduced-data: reduce)");
    motion.addEventListener("change", syncPreference);
    data.addEventListener("change", syncPreference);

    return () => {
      motion.removeEventListener("change", syncPreference);
      data.removeEventListener("change", syncPreference);
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video || stillOnly) return;

    if (video.paused) {
      void video.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
      return;
    }

    video.pause();
    setPlaying(false);
  }

  return (
    <div className="home-hero-media">
      {/* Poster stays under the video to prevent a blank first paint. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={POSTER_SRC}
        alt={alt}
        className="home-hero-photo home-hero-video-media"
        decoding="async"
      />
      {stillOnly ? null : (
        <video
          ref={videoRef}
          className="home-hero-photo home-hero-video-media"
          poster={POSTER_SRC}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      )}
      {stillOnly ? null : (
        <button
          type="button"
          className="home-hero-pause"
          onClick={togglePlayback}
          aria-pressed={playing}
        >
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </div>
  );
}
