import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArticleCard } from "@/components/article-card";
import { Dusk } from "@/components/dusk";
import { EstateShowcase } from "@/components/estate-showcase";
import { FlyerWall } from "@/components/flyer-wall";
import { FormDownload } from "@/components/form-download";
import { Hero } from "@/components/hero";
import { LoopVideo } from "@/components/loop-video";
import { VideoGallery } from "@/components/video-gallery";
import { articles } from "@/lib/articles";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const clients = ["ECOWAS Commission", "Federal Government of Nigeria", "Federal Capital Territory Authority", "International Committee of the Red Cross", "Oxfam"];

const smart = [
  ["Lighting", "Set the mood of a room before you walk into it."],
  ["Climate", "Come home to the temperature you like."],
  ["Security", "See who is at the gate, wherever you are."],
  ["Entertainment", "Music and film, called up by voice."],
];

const checks = [
  ["Choose on paper", "Compare every size and listed price here before you speak to anyone."],
  ["Stand on the plot", "Visit with our team. Living abroad? Send someone you trust to walk it for you."],
  ["Verify the title", "Ask for the title documents and have your own lawyer search them at the land registry."],
  ["Agree your deposit", "Start with a deposit. We settle the amount and schedule with you in writing."],
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section on-light" aria-labelledby="statement">
        <div className="wrap">
          <h2 id="statement" className="reveal max-w-[21ch] text-[clamp(2.6rem,6.6vw,6.5rem)] leading-[1.02]">
            We spent years building what cities <em>run on.</em> Now we build where people <em className="text-ember">come home.</em>
          </h2>
          <div className="mt-12 grid gap-8 lg:mt-20 lg:grid-cols-2">
            <p className="lead reveal text-soft lg:col-start-2" style={d(0.15)}>
              Celtiallo began in 2010 as a construction and waterworks firm. Today the same company plans, builds and sells smart homes across five estates in and around Abuja. <Link href="/about" className="link ml-1 text-ink">Read our story</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section grain relative overflow-hidden bg-ink text-plaster" aria-labelledby="estates-title">
        <div className="wrap relative z-10">
          <h2 id="estates-title" className="h-lg reveal">Five estates. <em>Choose yours.</em></h2>
          <EstateShowcase />
        </div>
      </section>

      <section id="price-flyers" className="section on-light bg-stone" aria-labelledby="flyers-title">
        <div className="wrap">
          <h2 id="flyers-title" className="h-lg reveal">Our <em className="text-ember">price flyers</em></h2>
          <FlyerWall />
        </div>
      </section>

      <section className="on-light" aria-labelledby="signature-title">
        <div className="bg-ink"><div className="opens relative aspect-[4/5] sm:aspect-[16/9]">
          <Image src="/images/signature/facade-dusk.jpg" alt="Presidential View in Maitama at dusk, its white facade set with planted orange recesses" fill sizes="(max-width: 640px) 220vw, 100vw" className="object-cover object-[42%_50%]" />
        </div></div>
        <div className="wrap section">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
            <h2 id="signature-title" className="h-lg reveal">Presidential View wears a <em className="text-ember">living</em> wall.</h2>
            <div className="reveal" style={d(0.15)}>
              <p className="lead text-soft">Our signature design for Maitama. Angled planters cover the street face with green and give the building a shape you recognise from the road.</p>
              <Link href="/contact" className="link mt-5">Ask about Presidential View</Link>
            </div>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:mt-24 lg:grid-cols-12 lg:gap-7">
            <div className="relative col-span-2 aspect-[3/2] lg:col-span-8"><div className="curtain absolute inset-0 overflow-hidden rounded-soft"><Image src="/images/signature/street-dusk.jpg" alt="The terrace elevation seen from the street at dusk" fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" /></div></div>
            <div className="relative aspect-[3/4] lg:col-span-4 lg:mt-24 lg:aspect-auto"><div className="curtain absolute inset-0 overflow-hidden rounded-soft" style={d(0.15)}><Image src="/images/signature/planters.jpg" alt="Close view of the angled planters" fill sizes="(max-width: 1024px) 110vw, 60vw" className="object-cover object-[30%_0%]" /></div></div>
            <div className="relative aspect-[3/4] lg:col-span-4 lg:aspect-[4/5]"><div className="curtain absolute inset-0 overflow-hidden rounded-soft" style={d(0.1)}><Image src="/images/signature/aerial.jpg" alt="The building and its parking court from above" fill sizes="(max-width: 1024px) 80vw, 45vw" className="object-cover" /></div></div>
            <div className="relative col-span-2 aspect-[16/10] lg:col-span-8 lg:aspect-auto"><div className="curtain absolute inset-0 overflow-hidden rounded-soft" style={d(0.2)}><Image src="/images/signature/corner-dusk.jpg" alt="The corner of the building among palms at dusk" fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover object-[60%_45%]" /></div></div>
            <div className="relative col-span-2 aspect-[16/9] sm:col-span-1 lg:col-span-6"><div className="curtain absolute inset-0 overflow-hidden rounded-soft"><Image src="/images/signature/sign.jpg" alt="The Celtiallo Presidential View Estate Maitama sign below the planted facade" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" /></div></div>
            <div className="relative col-span-2 aspect-[16/9] sm:col-span-1 lg:col-span-6"><div className="curtain absolute inset-0 overflow-hidden rounded-soft" style={d(0.15)}><Image src="/images/signature/driveway.jpg" alt="Cars parked along the front of the Presidential View terraces" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" /></div></div>
          </div>
        </div>
      </section>

      <Dusk />

      <section className="relative isolate overflow-hidden bg-ink text-plaster" aria-labelledby="smart-title">
        <div className="relative aspect-[4/5] sm:aspect-video lg:aspect-auto lg:h-svh">
          <LoopVideo src="/video/interior.mp4" poster="/images/interior-poster.jpg" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(16_18_24)_0%,rgb(16_18_24/.2)_45%,rgb(16_18_24/0))]" />
          <div className="wrap absolute inset-x-0 bottom-0 pb-8">
            <h2 id="smart-title" className="h-lg reveal max-w-[13ch]">Everything answers <em>to you.</em></h2>
          </div>
        </div>
        <div className="wrap grid gap-x-10 gap-y-9 pt-6 pb-[clamp(5rem,9vw,8rem)] sm:grid-cols-2 lg:grid-cols-4">
          {smart.map(([t, b], i) => (
            <div key={t} className="reveal border-t border-plaster/25 pt-5" style={d(i * 0.1)}>
              <h3 className="text-[2rem]">{t}</h3>
              <p className="mt-2 text-plaster/75">{b}</p>
            </div>
          ))}
          <p className="text-sm text-plaster/65 sm:col-span-2 lg:col-span-4">Interior film shown for style. It is not a Celtiallo property.</p>
        </div>
      </section>

      <section id="videos" className="section border-t border-plaster/15 bg-ink text-plaster" aria-labelledby="videos-title">
        <div className="wrap">
          <h2 id="videos-title" className="h-lg reveal">Watch <em>Celtiallo</em></h2>
          <VideoGallery />
        </div>
      </section>

      <section className="section on-light" aria-labelledby="record-title">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <div>
            <h2 id="record-title" className="h-lg reveal">Trusted with <em className="text-ember">public works</em> first.</h2>
            <ul className="mt-12 border-t border-line lg:mt-20">
              {clients.map((c, i) => <li key={c} className="reveal border-b border-line py-5 font-serif text-[clamp(1.7rem,3vw,2.75rem)] leading-tight" style={d(i * 0.07)}>{c}</li>)}
            </ul>
            <p className="mt-5 text-soft">Organisations Celtiallo has delivered projects for.</p>
          </div>
          <figure className="max-w-sm self-end lg:justify-self-end">
            <div><div className="curtain overflow-hidden rounded-soft"><Image src="/images/water-treatment-ecowas.jpg" alt="Two stainless steel water treatment vessels with red valves" width={498} height={755} sizes="384px" className="w-full" /></div></div>
            <figcaption className="mt-4 text-soft">Water treatment plant, ECOWAS Commission headquarters, Asokoro.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section on-light bg-stone" aria-labelledby="buy-title">
        <div className="wrap">
          <h2 id="buy-title" className="h-lg reveal">Buy with your <em>eyes open.</em></h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {checks.map(([t, b], i) => (
              <li key={t} className="reveal border-t border-ink pt-5" style={d(i * 0.1)}>
                <span className="font-serif text-7xl leading-none text-ember" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-5 text-[2rem]">{t}</h3>
                <p className="mt-3 text-soft">{b}</p>
              </li>
            ))}
          </ol>
          <FormDownload className="mt-16" />
        </div>
      </section>

      <section className="section on-light" aria-labelledby="articles-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="articles-title" className="h-lg reveal">Read before <em className="text-ember">you pay.</em></h2>
            <Link href="/articles" className="link">All articles</Link>
          </div>
          <ul className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-3 lg:mt-20">
            {articles.slice(1, 4).map((a, i) => <li key={a.slug} className="reveal" style={d(i * 0.1)}><ArticleCard article={a} as="h3" /></li>)}
          </ul>
        </div>
      </section>

      <section className="section on-light bg-stone">
        <figure className="wrap">
          <blockquote className="reveal max-w-[24ch] font-serif text-[clamp(2.2rem,5.2vw,5rem)] leading-[1.06] font-medium tracking-[-0.015em] lg:max-w-[26ch]">
            <p>&ldquo;I believe developers have moved their focus from their primary concern of the <em className="font-normal text-ember">client</em> to things that shouldn&rsquo;t simply matter.&rdquo;</p>
          </blockquote>
          <figcaption className="reveal mt-12 flex items-center gap-5" style={d(0.15)}>
            <Image src="/images/team/francis-uzoma.jpg" alt="" width={210} height={210} sizes="96px" className="size-24 rounded-full object-cover" />
            <span><strong className="block text-lg font-semibold">Francis Uzoma</strong><span className="text-soft">Managing Director</span></span>
          </figcaption>
        </figure>
      </section>
    </>
  );
}
