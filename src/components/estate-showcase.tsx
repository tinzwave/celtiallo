"use client";

import Link from "next/link";
import { useState } from "react";
import { estates, fromPrice, homeLabel, naira } from "@/lib/estates";
import { HomeImage } from "./home-image";

export function EstateShowcase() {
  const [active, setActive] = useState(0);
  const e = estates[active];
  return (
    <div className="mt-14 lg:mt-20">
      <div role="group" aria-label="Choose an estate" className="no-bar -mx-5 flex gap-x-8 overflow-x-auto border-b border-plaster/20 px-5 lg:mx-0 lg:justify-between lg:px-0">
        {estates.map((x, i) => (
          <button key={x.slug} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="relative shrink-0 cursor-pointer py-5 font-serif text-3xl text-plaster/60 transition-colors duration-500 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-700 after:ease-lux hover:text-plaster aria-pressed:text-plaster aria-pressed:after:scale-x-100 xl:text-[2.6rem]">
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-6" aria-live="polite">
        <p className="lead text-plaster/80">{e.summary}</p>
        <p className="text-plaster/80">From <strong className="ml-1 text-3xl font-semibold text-plaster tabular-nums">{naira(fromPrice(e))}</strong></p>
      </div>
      <ul key={e.slug} className="swap no-bar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0">
        {e.homes.map((h) => (
          <li key={h.id} className="w-[82%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
            <Link href={`/estates/${e.slug}#${h.id}`} className="group block">
              <HomeImage home={h} sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 33vw" />
              <div className="mt-5 flex items-start justify-between gap-5">
                <h3 className="text-[1.75rem] leading-[1.1]">{homeLabel(h)}</h3>
                <span className="shrink-0 pt-0.5 text-xl font-semibold tabular-nums">{naira(h.price)}</span>
              </div>
              <p className="mt-2 text-plaster/70">{h.sqm} sqm</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link href={`/estates/${e.slug}`} className="btn btn-primary">Explore {e.name}</Link>
        <Link href="/estates" className="btn btn-line">Compare all 15 homes</Link>
      </div>
    </div>
  );
}
