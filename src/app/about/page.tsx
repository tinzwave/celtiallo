import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "About",
  description: "Founded in 2010 as a construction and waterworks firm, Celtiallo now develops smart homes in Abuja. Meet the team and read what we stand for.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  ["Our vision", "To be Africa’s most iconic luxury smart real estate brand, recognised globally for excellence, exclusivity and innovation in lifestyle development."],
  ["Our mission", "To pioneer the future of luxury living in Africa through intelligent, sustainable and awe-inspiring real estate experiences."],
  ["Our promise", "With every structure we deliver, Celtiallo commits to the art of perfection, the power of technology and the prestige of address."],
];

const standards = [
  ["Quality", "Supply work that meets the client’s requirements and is safe in service."],
  ["Safety", "Finish every job with no accidents and no harm to people."],
  ["Environment", "Use less energy, waste less, and protect the site long after we leave it."],
  ["Ethics", "Follow the laws and regulations on safety, quality and environment."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero title={<>Builders first, <em>since 2010.</em></>} image="/images/signature/gatehouse.jpg" alt="Entrance to a Celtiallo terrace with a sign reading Lux Homes by Celtiallo" position="60% 60%" />
      <section className="wrap section on-light grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
        <p className="reveal font-serif text-[clamp(2rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.015em]">We saw a wide gap between what developers promised and what they delivered. So we began building homes ourselves.</p>
        <p className="lead reveal self-end text-soft">Celtiallo was founded to solve construction and waterworks needs. Our clients include the Federal Government of Nigeria, the Federal Capital Territory Authority, ECOWAS, Oxfam and the ICRC.</p>
      </section>
      <section id="vision" className="grain relative bg-ink text-plaster" aria-label="Vision, mission and promise">
        <dl className="wrap section">
          {beliefs.map(([t, d]) => (
            <div key={t} className="reveal grid gap-4 border-t border-plaster/20 py-12 lg:grid-cols-[1fr_2.4fr] lg:gap-10">
              <dt className="text-lg font-semibold text-orange">{t}</dt>
              <dd className="font-serif text-[clamp(1.8rem,3.2vw,3rem)] font-medium leading-[1.12]">{d}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="team" className="section on-light bg-stone" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className="h-lg">The people you&rsquo;ll <em>deal with</em></h2>
          <figure className="reveal mt-12 lg:mt-16">
            <Image src="/images/team/group.jpg" alt="The Celtiallo team standing together in a bright room" width={1280} height={960} sizes="(max-width: 1024px) 100vw, 1100px" className="w-full max-w-[70rem] rounded-soft" />
            <figcaption className="mt-3 text-soft">The Celtiallo team.</figcaption>
          </figure>
          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((p) => (
              <li key={p.name} className="reveal flex items-center gap-5">
                <Image src={p.image} alt={p.name} width={210} height={210} sizes="128px" className="size-28 shrink-0 rounded-soft object-cover sm:size-32" />
                <div><h3 className="text-[1.75rem] leading-[1.05]">{p.name}</h3><p className="mt-2 leading-snug text-soft">{p.role}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="standards" className="section on-light wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20" aria-labelledby="std-title">
        <figure>
          <Image src="/images/site-visit.jpg" alt="Three people walking across open land below a rocky hill" width={810} height={636} sizes="(max-width: 1024px) 100vw, 40vw" className="w-full rounded-soft" />
          <figcaption className="mt-3 text-soft">The Celtiallo team on a site walk.</figcaption>
        </figure>
        <div>
          <h2 id="std-title" className="h-lg">What we hold <em>ourselves</em> to</h2>
          <dl className="mt-10 border-t border-line">
            {standards.map(([t, d]) => <div key={t} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6"><dt className="font-semibold">{t}</dt><dd className="text-soft">{d}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
