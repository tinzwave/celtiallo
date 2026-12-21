import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles",
  description: "Plain guides to buying property in Abuja: checking a title, R of O and C of O, buying from abroad, choosing a house type and visiting a plot.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const [first, ...rest] = articles;
  return (
    <>
      <PageHero title={<>Read before <em>you pay</em></>} intro="Plain guides to buying property in and around Abuja." />
      <div className="wrap section on-light">
        <Link href={`/articles/${first.slug}`} className="group grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-14">
          <div className="zoom relative aspect-[3/2] rounded-soft bg-stone">
            <Image src={first.image} alt={first.alt} fill preload sizes="(max-width: 1024px) 100vw, 62vw" className="object-cover" style={{ objectPosition: first.position }} />
          </div>
          <div>
            <h2 className="text-[clamp(2.4rem,4.2vw,4rem)] transition-colors duration-500 group-hover:text-ember">{first.title}</h2>
            <p className="lead mt-5 text-soft">{first.summary}</p>
            <span className="link mt-6">Read the guide</span>
          </div>
        </Link>
        <ul className="mt-20 grid gap-x-7 gap-y-16 md:grid-cols-2 lg:mt-28">
          {rest.map((a) => <li key={a.slug} className="reveal"><ArticleCard article={a} /></li>)}
        </ul>
      </div>
    </>
  );
}
