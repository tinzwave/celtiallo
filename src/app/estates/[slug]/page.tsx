import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pin } from "@/components/estate-cards";
import { PageHero } from "@/components/page-hero";
import { estates } from "@/lib/estates";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => estates.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = estates.find((x) => x.slug === slug);
  if (!e) return {};
  return {
    title: e.offer ? `${e.offer} in ${e.name}` : `${e.name} estate`,
    description: e.summary,
    alternates: { canonical: `/estates/${slug}` },
  };
}

export default async function EstatePage({ params }: Props) {
  const { slug } = await params;
  const i = estates.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = estates[i];
  const next = estates[(i + 1) % estates.length];
  const [cover, ...more] = e.photos;
  const ask = whatsappLink(`Hello Celtiallo, I'd like details${e.offer ? ` of ${e.offer.toLowerCase()}` : ""} in ${e.name}: what is available and the prices.`);

  return (
    <>
    <PageHero title={e.name} intro={e.summary} image={cover?.src} alt={cover?.alt} position={cover?.position}>
      <p className="mt-8 flex items-center gap-2 text-lg font-medium"><Pin />{e.offer ?? "Abuja"}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={ask} target="_blank" rel="noopener" className="btn btn-primary">Ask for details and prices</a>
        <Link href={`/contact?area=${e.slug}#enquiry`} className="btn btn-line">Send an enquiry</Link>
      </div>
      {e.examples && <p className="mt-6 text-sm text-plaster/70">Pictured: a Celtiallo home elsewhere in Abuja.</p>}
    </PageHero>
    <div className="wrap on-light pt-10 pb-[clamp(5rem,10vw,9rem)]">
      <Link href="/estates" className="link">All estates</Link>

      {more.length > 0 && (
        <section className="mt-14" aria-labelledby="photos-title">
          <h2 id="photos-title" className="h-md">{e.examples ? "Celtiallo homes" : `${e.name} in pictures`}</h2>
          {e.examples && <p className="mt-3 text-soft">These pictures show Celtiallo homes elsewhere in Abuja. Ask us and we will send you photos of {e.name}.</p>}
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:gap-7">
            {more.map((p, n) => (
              <li key={p.src} className={more.length % 2 && n === 0 ? "sm:col-span-2" : ""}>
                <div className="curtain relative aspect-[3/2] overflow-hidden rounded-soft bg-stone">
                  <Image src={p.src} alt={p.alt} fill sizes={more.length % 2 && n === 0 ? "100vw" : "(max-width: 640px) 100vw, 50vw"} className="object-cover" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!cover && <p className="lead mt-14 text-soft">Photos of {e.name} are on their way. Ask us and we will send you pictures and current details on WhatsApp.</p>}

      <section className="mt-20 flex flex-wrap items-center justify-between gap-8 rounded-soft bg-stone p-8 lg:p-14">
        <div>
          <h2 className="h-md">See {e.name} for yourself</h2>
          <p className="mt-3 text-soft">Tell us when suits you and we will arrange to meet you there.</p>
        </div>
        <a href={whatsappLink(`Hello Celtiallo, I'd like to visit ${e.name}. When could we go?`)} target="_blank" rel="noopener" className="btn btn-line">Arrange a visit</a>
      </section>
      <p className="mt-14 text-xl">Next: <Link href={`/estates/${next.slug}`} className="link">{next.name}{next.offer ? `, ${next.offer.toLowerCase()}` : ""}</Link></p>
    </div>
    </>
  );
}
