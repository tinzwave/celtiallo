import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Dark opening band shared by the inner pages; sits under the transparent header. */
export function PageHero({ title, intro, image, alt = "", position = "50% 50%", size = "display", children }: { title: ReactNode; intro?: ReactNode; image?: string; alt?: string; position?: string; size?: "display" | "title"; children?: ReactNode }) {
  return (
    <section className={`grain relative isolate flex flex-col justify-end overflow-hidden bg-ink text-plaster ${image ? "min-h-[82svh]" : ""}`}>
      {image && (
        <>
          <Image src={image} alt={alt} fill preload sizes="(max-width: 640px) 220vw, 100vw" className="-z-20 object-cover" style={{ objectPosition: position }} />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_18_24/.94),rgb(16_18_24/.45)_45%,rgb(16_18_24/.15)_65%,rgb(16_18_24/.78))]" />
          {size === "title" && <div className="absolute inset-0 -z-10 bg-ink/40" />}
        </>
      )}
      <div className="wrap relative z-10 pt-40 pb-12 lg:pt-52 lg:pb-20">
        <h1 className={size === "title" ? "h-lg max-w-[18ch]" : "h-xl max-w-[14ch]"}><span className="rise"><span style={d(0.1)}>{title}</span></span></h1>
        {intro && <p className="lead fade-up mt-7 text-plaster/80" style={d(0.35)}>{intro}</p>}
        {children && <div className="fade-up" style={d(0.5)}>{children}</div>}
      </div>
    </section>
  );
}
