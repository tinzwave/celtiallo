import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export function ArticleCard({ article: a, as: H = "h2" }: { article: Article; as?: "h2" | "h3" }) {
  return (
    <Link href={`/articles/${a.slug}`} className="group block">
      <div className="zoom relative aspect-[4/3] rounded-soft bg-stone">
        <Image src={a.image} alt={a.alt} fill sizes="(max-width: 768px) 135vw, 45vw" className="object-cover" style={{ objectPosition: a.position }} />
      </div>
      <H className="mt-6 text-[2rem] leading-[1.08] transition-colors duration-500 group-hover:text-ember">{a.title}</H>
      <p className="mt-3 text-soft">{a.summary}</p>
    </Link>
  );
}
