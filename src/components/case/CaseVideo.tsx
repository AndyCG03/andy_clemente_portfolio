"use client";
import { useEffect, useRef } from "react";

/** Plays muted while it is on screen. The headlines are part of the picture, so it works without sound. */
export function CaseVideo({ src, poster, captions, label, lang }: { src: string; poster: string; captions: string; label: string; lang: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paused = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Respect a manual pause and don't restart a finished video.
          if (!paused && !video.ended) video.play().catch(() => {});
        } else {
          paused = video.paused && video.currentTime > 0 && !video.ended;
          video.pause();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className="caseVideo" poster={poster} width={1440} height={810} muted playsInline controls preload="none" aria-label={label}>
      <source src={src} type="video/mp4" />
      <track kind="captions" src={captions} srcLang={lang} label={lang === "es" ? "Español" : "English"} />
    </video>
  );
}
