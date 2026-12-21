"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { QuickFind } from "./quick-find";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const stopped = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stopped.current = true;
      v.pause();
      return;
    }
    const play = () => !stopped.current && v.play().catch(() => {});
    play();
    // Rest while off screen, resume when the visitor returns to it.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()));
    io.observe(v);
    const back = () => !document.hidden && play();
    document.addEventListener("visibilitychange", back);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", back);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-plaster" aria-label="Introduction">
      <video ref={video} className="absolute inset-0 -z-20 size-full object-cover" muted loop playsInline autoPlay preload="auto" poster="/images/hero-poster.jpg" aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="/video/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px) and (orientation: portrait)" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_18_24/.94)_0%,rgb(16_18_24/.6)_38%,rgb(16_18_24/.08)_68%,rgb(16_18_24/.5)_100%)]" />

      <div className="wrap relative z-10 pt-32 pb-24 lg:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h1 className="h-xl">
            <span className="rise"><span style={d(2.25)}>Classy homes.</span></span>
            <span className="rise"><span style={d(2.38)}><em>Luxury</em> living.</span></span>
          </h1>
          <div className="fade-up max-w-sm pb-2" style={d(2.5)}>
            <p className="leading-relaxed text-plaster/85 lg:text-lg">Smart homes and estates in and around Abuja, from first survey to front door.</p>
            <button type="button" onClick={toggle} className="mt-2 min-h-11 text-sm text-plaster/75 underline decoration-plaster/40 underline-offset-4 hover:text-plaster">{playing ? "Pause film" : "Play film"}</button>
          </div>
        </div>
        <div className="fade-up mt-4 lg:mt-8" style={d(2.3)}><QuickFind /></div>
      </div>
    </section>
  );
}
