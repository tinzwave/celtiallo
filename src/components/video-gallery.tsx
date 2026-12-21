"use client";

import Image from "next/image";
import { useState } from "react";
import { videos } from "@/lib/media";

/** YouTube loads only after a visitor presses play, which keeps the page fast. */
function Clip({ id, title, image, big }: (typeof videos)[number] & { big?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-soft bg-ink-2">
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="absolute inset-0 size-full border-0" />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="zoom group absolute inset-0 size-full cursor-pointer">
            <Image src={image} alt="" fill sizes={big ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"} className="object-cover" />
            <span className="absolute inset-0 bg-ink/25 transition-colors duration-500 group-hover:bg-ink/10" />
            <span className={`absolute top-1/2 left-1/2 grid -translate-1/2 place-items-center rounded-full bg-orange text-ink transition-transform duration-500 ease-lux group-hover:scale-110 ${big ? "size-20 lg:size-24" : "size-16"}`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1 size-[38%]"><path d="M5 2.5v19l16-9.5z" /></svg>
            </span>
          </button>
        )}
      </div>
      <h3 className={`mt-4 ${big ? "text-[2rem]" : "text-[1.6rem]"}`}>{title}</h3>
    </div>
  );
}

export function VideoGallery() {
  const [main, ...rest] = videos;
  return (
    <div className="mt-14 grid gap-7 lg:mt-20 lg:grid-cols-[2fr_1fr]">
      <Clip {...main} big />
      <div className="grid content-between gap-7 sm:grid-cols-2 lg:grid-cols-1">{rest.map((v) => <Clip key={v.id} {...v} />)}</div>
    </div>
  );
}
