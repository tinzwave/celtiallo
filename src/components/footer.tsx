import Image from "next/image";
import Link from "next/link";
import { estates } from "@/lib/estates";
import { form } from "@/lib/media";
import { nav, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-plaster">
      <div className="grain relative isolate flex min-h-[85svh] items-end overflow-hidden">
        <Image src="/images/signature/lawn-dusk.jpg" alt="" fill sizes="(max-width: 640px) 240vw, 100vw" className="-z-20 object-cover object-[40%_60%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_18_24)_0%,rgb(16_18_24/.6)_35%,rgb(16_18_24/.1)_75%)]" />
        <div className="wrap relative z-10 flex flex-wrap items-end justify-between gap-8 pt-40 pb-14">
          <h2 className="h-xl reveal">Come and <em>walk</em><br />the land.</h2>
          <div className="reveal flex flex-wrap gap-3 pb-3">
            <a href={whatsappLink("Hello Celtiallo, I'd like to arrange a site visit.")} target="_blank" rel="noopener" className="btn btn-primary">Arrange a visit</a>
            <a href={site.phoneHref} className="btn btn-line">Call the office</a>
          </div>
        </div>
      </div>
      <div className="wrap pb-10">
        <div className="grid gap-12 border-t border-plaster/20 py-16 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
          <div>
            <Image src="/brand/celtiallo-white.png" alt="Celtiallo" width={1874} height={438} sizes="260px" className="h-auto w-60" />
            <address className="mt-8 grid gap-1.5 text-plaster/80 not-italic">
              <a href={site.map} target="_blank" rel="noopener" className="hover:text-orange">{site.address}</a>
              <a href={site.phoneHref} className="hover:text-orange">{site.phone}</a>
              <a href={site.phoneAltHref} className="hover:text-orange">{site.phoneAlt}</a>
              <a href={`mailto:${site.email}`} className="hover:text-orange">{site.email}</a>
            </address>
          </div>
          <FooterList title="Estates" items={estates.map((e) => ({ href: `/estates/${e.slug}`, label: e.name }))} />
          <FooterList title="Company" items={[...nav, { href: form.href, label: "Celtiallo form (PDF)" }]} />
          <div>
            <h3 className="text-2xl">Follow</h3>
            <ul className="mt-4 grid gap-2">
              {site.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener" className="text-plaster/80 hover:text-orange">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <p className="text-sm text-plaster/65">© 2026 {site.legalName}. House images show design examples. Finished homes may differ.</p>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-2xl">{title}</h3>
      <ul className="mt-4 grid gap-2">
        {items.map((i) => <li key={i.href}>{i.href.endsWith(".pdf") ? <a href={i.href} download className="text-plaster/80 hover:text-orange">{i.label}</a> : <Link href={i.href} className="text-plaster/80 hover:text-orange">{i.label}</Link>}</li>)}
      </ul>
    </div>
  );
}
