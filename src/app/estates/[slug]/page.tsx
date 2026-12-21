import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flyer } from "@/components/flyer";
import { HomeImage } from "@/components/home-image";
import { PageHero } from "@/components/page-hero";
import { PriceNote } from "@/components/price-note";
import { estates, fromPrice, homeLabel, naira } from "@/lib/estates";
import { flyers } from "@/lib/media";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => estates.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = estates.find((x) => x.slug === slug);
  if (!e) return {};
  return {
    title: `${e.name} estate`,
    description: `${e.summary} Listed from ${naira(fromPrice(e))}.`,
    alternates: { canonical: `/estates/${slug}` },
  };
}

export default async function EstatePage({ params }: Props) {
  const { slug } = await params;
  const i = estates.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = estates[i];
  const next = estates[(i + 1) % estates.length];
  const sizes = e.homes.map((h) => h.sqm);

  return (
    <>
    <PageHero title={e.name} intro={e.summary}>
      <dl className="mt-12 grid gap-x-10 gap-y-5 border-t border-plaster/20 pt-7 sm:grid-cols-3">
        <Fact term="Listed from" value={naira(fromPrice(e))} />
        <Fact term="Sizes" value={`${Math.min(...sizes)} to ${Math.max(...sizes)} sqm`} />
        <Fact term="Title" value={e.title ?? "Ask us for the title documents"} />
      </dl>
    </PageHero>
    <div className="wrap on-light pt-10 pb-[clamp(5rem,10vw,9rem)]">
      <Link href="/estates" className="link">All estates</Link>
      <h2 className="sr-only">Homes at {e.name}</h2>
      <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-3">
        {e.homes.map((h, n) => (
          <li key={h.id} id={h.id} className="flex scroll-mt-28 flex-col">
            <HomeImage home={h} sizes="(max-width: 768px) 100vw, 33vw" priority={n === 0} />
            <h3 className="mt-5 text-[2rem]">{homeLabel(h)}</h3>
            <p className="mt-2 text-soft">{h.sqm} sqm</p>
            <p className="mt-3 mb-6 text-4xl font-semibold tracking-tight tabular-nums">{naira(h.price)}</p>
            <Link href={`/contact?home=${h.id}`} className="btn btn-primary mt-auto">Enquire about this home</Link>
          </li>
        ))}
      </ul>
      <PriceNote className="mt-16" />

      <section className="mt-24" aria-labelledby="flyer-title">
        <h2 id="flyer-title" className="h-md">{e.name} price flyers</h2>
        <div className="mt-8 grid items-start gap-7 lg:grid-cols-[2.6fr_1fr]">
          {flyers.filter((x) => x.estates.includes(slug)).reverse().map((x) => <Flyer key={x.image} flyer={x} sizes={x.width > x.height ? "(max-width: 1024px) 100vw, 70vw" : "(max-width: 1024px) 100vw, 30vw"} />)}
        </div>
        <p className="mt-6 text-soft">Where the August flyer and the October 2026 list differ, the October list applies.</p>
      </section>

      <section className="mt-20 flex flex-wrap items-center justify-between gap-8 rounded-soft bg-stone p-8 lg:p-14">
        <div>
          <h2 className="h-md">See {e.name} for yourself</h2>
          <p className="mt-3 text-soft">Tell us when suits you and we will arrange to meet you there.</p>
        </div>
        <a href={whatsappLink(`Hello Celtiallo, I'd like to visit ${e.name}. When could we go?`)} target="_blank" rel="noopener" className="btn btn-line">Arrange a visit</a>
      </section>
      <p className="mt-14 text-xl">Next: <Link href={`/estates/${next.slug}`} className="link">{next.name}, from {naira(fromPrice(next))}</Link></p>
    </div>
    </>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return <div><dt className="text-plaster/70">{term}</dt><dd className="mt-1 text-xl font-semibold">{value}</dd></div>;
}
