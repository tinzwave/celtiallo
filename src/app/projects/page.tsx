import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EstateCards } from "@/components/estate-cards";
import { PageHero } from "@/components/page-hero";
import { estates } from "@/lib/estates";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Celtiallo estates in ${estates.map((e) => e.name).join(", ")}, the Presidential View design for Maitama, and completed engineering work.`,
  alternates: { canonical: "/projects" },
};


export default function ProjectsPage() {
  return (
    <>
      <PageHero title={<>Our <em>projects</em></>} intro={`${estates.length} locations across Abuja, a signature design for Maitama, and the engineering work that came first.`} image="/images/signature/lawn-dusk.jpg" alt="Presidential View seen across its lawn at dusk" position="40% 60%" />

      <section id="for-sale" className="wrap section on-light" aria-labelledby="sale-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="sale-title" className="h-lg reveal">Our <em className="text-ember">estates</em></h2>
          <Link href="/estates" className="link">See all estates</Link>
        </div>
        <EstateCards as="h3" className="mt-14 lg:mt-20" />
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
