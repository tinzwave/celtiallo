"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Flyer as FlyerData } from "@/lib/media";

/** A price flyer that opens full size when clicked. */
export function Flyer({ flyer: x, sizes }: { flyer: FlyerData; sizes: string }) {
  const box = useRef<HTMLDialogElement>(null);
  return (
    <figure>
      <button type="button" onClick={() => box.current?.showModal()} aria-label={`Enlarge the ${x.title} price flyer, ${x.date}`} className="zoom block w-full cursor-zoom-in rounded-soft border border-line bg-white">
        <Image src={x.image} alt={`Celtiallo price flyer for ${x.title}, ${x.date}`} width={x.width} height={x.height} sizes={sizes} className="w-full" />
      </button>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-semibold">{x.title}</span><span className="text-sm text-soft">{x.date}</span>
      </figcaption>
      <dialog ref={box} aria-label={`${x.title} price flyer`} onClick={() => box.current?.close()} className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-ink/90">
        <button type="button" className="fixed top-4 right-4 z-10 grid size-12 cursor-pointer place-items-center rounded-full bg-plaster text-ink" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m2 2 12 12M14 2 2 14" /></svg>
        </button>
        <Image src={x.image} alt={`Celtiallo price flyer for ${x.title}, ${x.date}`} width={x.width} height={x.height} sizes="100vw" className="max-h-[92svh] w-auto max-w-[94vw] rounded-soft object-contain" />
      </dialog>
    </figure>
  );
}
