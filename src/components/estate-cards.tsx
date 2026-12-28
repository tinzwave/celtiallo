import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { estates, type Estate } from "@/lib/estates";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Large photo cards, one per location. */
export function EstateCards({ as: H = "h2", className = "" }: { as?: "h2" | "h3"; className?: string }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 ${className}`}>
      {estates.map((x, i) => (
        <li key={x.slug}>
          <div className="curtain h-full" style={d((i % 3) * 0.1)}>
            <EstateCard estate={x} as={H} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function EstateCard({ estate: x, as: H }: { estate: Estate; as: "h2" | "h3" }) {
  const cover = x.photos[0];
  return (
    <Link href={`/estates/${x.slug}`} className="group zoom relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-soft bg-ink text-plaster">
      {cover ? (
        <>
          <Image src={cover.src} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="-z-20 object-cover" style={{ objectPosition: cover.position }} />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_18_24/.9),rgb(16_18_24/.25)_50%,rgb(16_18_24/0))]" />
        </>
      ) : (
        <div className="grain absolute inset-0 -z-10 grid place-items-center bg-ink-2" aria-hidden="true">
          <span className="grid grid-cols-2 gap-1.5 opacity-90"><i className="size-7 bg-orange" /><i className="size-7 bg-orange" /><i className="size-7 bg-orange" /><i className="size-7 bg-orange" /></span>
        </div>
      )}
      <div className="flex items-end justify-between gap-6 p-6 sm:p-7 xl:p-8">
        <div>
          <H className="font-serif text-[clamp(2rem,2.6vw,2.6rem)] leading-none">{x.name}</H>
          <p className="mt-3 flex items-center gap-2 font-medium text-plaster/85">
            <Pin />
            {x.offer ?? "Abuja"}{!cover && <span className="text-plaster/60">· Photos coming soon</span>}
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-2 pb-1 font-semibold">
          <span className="hidden sm:inline">View</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="transition-transform duration-500 ease-lux group-hover:translate-x-1.5"><path d="m9 5 7 7-7 7" /></svg>
        </span>
      </div>
    </Link>
  );
}

export function Pin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="shrink-0 text-orange">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
