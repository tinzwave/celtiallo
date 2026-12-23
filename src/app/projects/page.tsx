import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FlyerWall } from "@/components/flyer-wall";
import { PageHero } from "@/components/page-hero";
import { PriceNote } from "@/components/price-note";
import { estates, fromPrice, naira } from "@/lib/estates";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Celtiallo estates for sale in Kuje, Kabusa, Apo Gude and Yelwa Karu, the Presidential View design for Maitama, and completed engineering work.",
  alternates: { canonical: "/projects" },
};

// The home image that shows each estate best.
const cover: Record<string, string> = {
  "kuje-phase-1": "kuje-1-terrace",
  kabusa: "kabusa-detached",
  "apo-gude": "apo-terrace",
  "yelwa-karu": "yelwa-3bed",
  "kuje-phase-2": "kuje-2-terrace",
};
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function ProjectsPage() {
  return (
    <>
      <PageHero title={<>Our <em>projects</em></>} intro="Five estates on sale now, a signature design for Maitama, and the engineering work that came first." image="/images/signature/lawn-dusk.jpg" alt="Presidential View seen across its lawn at dusk" position="40% 60%" />

      <section id="for-sale" className="wrap section on-light" aria-labelledby="sale-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="sale-title" className="h-lg reveal">Estates <em className="text-ember">for sale</em></h2>
          <Link href="/estates" className="link">Compare every home and price</Link>
        </div>
        <ul className="mt-14 grid gap-x-7 gap-y-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-6">
          {estates.map((e, i) => {
            const sizes = e.homes.map((h) => h.sqm);
            const beds = e.homes.map((h) => h.beds);
            return (
              <li key={e.slug} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <Link href={`/estates/${e.slug}`} className="group block">
                  <div><div className="curtain" style={d((i % 3) * 0.1)}><div className="zoom relative aspect-[3/2] rounded-soft bg-stone">
                    <Image src={`/images/estates/${cover[e.slug]}.jpg`} alt={`Example home at ${e.name}`} fill sizes={i < 2 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"} className="object-cover" />
                  </div></div></div>
                  <div className="mt-6 flex items-baseline justify-between gap-5">
                    <h3 className="text-[2.1rem] transition-colors duration-500 group-hover:text-ember xl:text-[2.5rem]">{e.name}</h3>
                    <p className="shrink-0 text-soft">From <strong className="text-xl font-semibold text-ink tabular-nums">{naira(fromPrice(e))}</strong></p>
                  </div>
                  <p className="mt-3 text-soft">{Math.min(...beds)} to {Math.max(...beds)} bedrooms, {Math.min(...sizes)} to {Math.max(...sizes)} sqm{e.title ? ", C of O" : ""}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <PriceNote className="mt-16" />
      </section>

      <section id="price-flyers" className="section on-light bg-stone" aria-labelledby="flyers-title">
        <div className="wrap">
          <h2 id="flyers-title" className="h-lg reveal">Our <em className="text-ember">price flyers</em></h2>
          <FlyerWall />
        </div>
      </section>

      <section id="presidential-view" className="on-light bg-ink text-plaster" aria-labelledby="pv-title">
        <div className="relative aspect-[4/5] sm:aspect-video">
          <Image src="/images/signature/facade-dusk.jpg" alt="Presidential View in Maitama at dusk, its white facade set with planted orange recesses" fill sizes="(max-width: 640px) 220vw, 100vw" className="object-cover object-[42%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(16_18_24),rgb(16_18_24/0)_45%)]" />
        </div>
        <div className="wrap grid gap-8 pt-4 pb-12 lg:grid-cols-[1.4fr_1fr] lg:pb-16 lg:items-end lg:gap-20">
          <h2 id="pv-title" className="h-lg reveal">Presidential View, <em>Maitama</em></h2>
          <div className="reveal">
            <p className="lead text-plaster/80">Our signature design. Planted recesses cover the street face, and a pool terrace and gym open off the ground floor. Ask us about availability.</p>
            <a href={whatsappLink("Hello Celtiallo, I'd like to know more about Presidential View, Maitama.")} target="_blank" rel="noopener" className="btn btn-primary mt-7">Ask about Presidential View</a>
          </div>
        </div>
        <div className="wrap grid gap-4 pb-[clamp(5rem,9vw,9rem)] sm:grid-cols-2 lg:gap-7">
          <div className="curtain overflow-hidden rounded-soft"><Image src="/images/signature/sign.jpg" alt="The Celtiallo Presidential View Estate Maitama sign below the planted facade" width={1280} height={720} sizes="(max-width: 640px) 100vw, 50vw" className="w-full" /></div>
          <div className="curtain overflow-hidden rounded-soft"><Image src="/images/signature/driveway.jpg" alt="Cars parked along the front of the Presidential View terraces" width={1280} height={720} sizes="(max-width: 640px) 100vw, 50vw" className="w-full" /></div>
        </div>
      </section>

      <section id="completed" className="wrap section on-light grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-24" aria-labelledby="done-title">
        <div className="max-w-md"><div className="curtain overflow-hidden rounded-soft"><Image src="/images/water-treatment-ecowas.jpg" alt="Two stainless steel water treatment vessels with red valves" width={498} height={755} sizes="(max-width: 1024px) 90vw, 448px" className="w-full" /></div></div>
        <div className="reveal">
          <h2 id="done-title" className="h-lg">Clean water for <em className="text-ember">ECOWAS</em></h2>
          <p className="lead mt-7 text-soft">We built the water treatment plant at the ECOWAS Commission headquarters in Asokoro, Abuja.</p>
          <p className="mt-4 max-w-[36em] text-soft">Celtiallo also takes on building projects, roads, drainage, electrical works and boreholes.</p>
          <Link href="/services#engineering" className="link mt-7">See our engineering work</Link>
        </div>
      </section>
    </>
  );
}
