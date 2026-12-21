"use client";

import Image from "next/image";
import { useState } from "react";

/** Drag from day to dusk: the same terrace, with the house lighting itself. */
export function Dusk() {
  const [v, setV] = useState(12);
  const mins = Math.round((15 * 60 + v * 2.7) / 5) * 5;
  const time = `${Math.floor(mins / 60) - 12}:${String(mins % 60).padStart(2, "0")} pm`;
  const dusk = Math.min(1, Math.max(0, (v - 8) / 84));
  const image = "object-cover object-[66%_50%] lg:object-[50%_60%]";

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-plaster" aria-labelledby="dusk-title">
      <Image src="/images/signature/terrace-day.jpg" alt="Pool terrace with loungers, a parasol and a glazed gym" fill sizes="(max-width: 640px) 260vw, 100vw" className={`-z-30 ${image}`} />
      <Image src="/images/signature/terrace-dusk.jpg" alt="" fill sizes="(max-width: 640px) 260vw, 100vw" className={`-z-20 ${image}`} style={{ opacity: dusk }} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_18_24/.95)_0%,rgb(16_18_24/.72)_28%,rgb(16_18_24/0)_62%)]" />
      <div className="wrap grid gap-x-20 gap-y-8 pt-[42svh] lg:pt-[55svh] pb-24 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:pb-28">
        <div>
          <h2 id="dusk-title" className="h-lg">A house that knows <em>it&rsquo;s evening.</em></h2>
          <p className="lead mt-5 text-plaster/85">Lighting, climate, security and entertainment, all controlled from your phone or by voice.</p>
        </div>
        <div>
          <div className="flex items-end justify-between gap-4">
            <label htmlFor="dusk" className="font-semibold">Drag to bring on the evening</label>
            <span className="shrink-0 font-serif text-4xl leading-none whitespace-nowrap sm:text-5xl lining-nums tabular-nums" aria-hidden="true">{time}</span>
          </div>
          <input id="dusk" type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={time} className="dusk-range mt-4" />
          <p className="mt-2 text-sm text-plaster/70">Presidential View, Maitama. Design illustration, evening lighting simulated.</p>
        </div>
      </div>
    </section>
  );
}
