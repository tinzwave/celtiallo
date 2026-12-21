import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { PageHero } from "@/components/page-hero";
import { articles, articlesDate, type Block } from "@/lib/articles";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.summary, alternates: { canonical: `/articles/${slug}` }, openGraph: { type: "article", title: a.title, description: a.summary, images: [a.image] } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const i = articles.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const a = articles[i];
  const more = [1, 2].map((n) => articles[(i + n) % articles.length]);
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, image: site.url + a.image, datePublished: articlesDate.iso, author: { "@type": "Organization", name: site.legalName, url: site.url } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero size="title" title={a.title} intro={a.summary} image={a.image} alt={a.alt} position={a.position} />
      <div className="wrap section on-light grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[1fr_minmax(0,44rem)_1fr]">
        <div className="text-soft">
          <Link href="/articles" className="link text-ink">All articles</Link>
          <p className="mt-5">Celtiallo<br />{articlesDate.label}</p>
        </div>
        <article className="prose min-w-0">
          {a.body.map((b, n) => <Piece key={n} block={b} />)}
          <p className="mt-12 border-t border-line pt-6 !text-base text-soft">This is general guidance, not legal advice. Rules and fees change, so confirm them with the registry and your own lawyer.</p>
          {a.sources && (
            <div className="mt-8 text-base">
              <h2 className="!mt-0 !text-2xl">Sources</h2>
              <ul className="mt-3 grid gap-2">{a.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener" className="underline decoration-line underline-offset-4 hover:text-ember">{s.label}</a></li>)}</ul>
            </div>
          )}
          <a href={whatsappLink(`Hello Celtiallo, I have a question after reading "${a.title}".`)} target="_blank" rel="noopener" className="btn btn-primary mt-12">Ask us a question</a>
        </article>
      </div>
      <section className="section on-light bg-stone" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="h-lg">Keep <em>reading</em></h2>
          <ul className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-2">{more.map((m) => <li key={m.slug}><ArticleCard article={m} as="h3" /></li>)}</ul>
        </div>
      </section>
    </>
  );
}

function Piece({ block: b }: { block: Block }) {
  if ("h" in b) return <h2>{b.h}</h2>;
  if ("p" in b) return <p>{b.p}</p>;
  if ("list" in b) return <ul className="marks">{b.list.map((x) => <li key={x}>{x}</li>)}</ul>;
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
      <table className="w-full min-w-[36rem] text-left text-base">
        <thead><tr>{b.table.head.map((h) => <th key={h} scope="col" className="border-b border-ink py-3 pr-5 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, n) => n ? <td key={n} className="border-b border-line py-4 pr-5 tabular-nums">{c}</td> : <th key={n} scope="row" className="border-b border-line py-4 pr-5 font-semibold">{c}</th>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
