import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Services",
  description: "Real estate development, smart homes, joint ventures, civil and building construction, land acquisition, mortgage, investment and property management in Abuja.",
  alternates: { canonical: "/services" },
};

const groups = [
  {
    title: "Build",
    intro: "From open land to handover.",
    items: [
      ["Real estate development", "Planning and delivering estates from the ground up."],
      ["Luxury smart homes", "Homes built and sold with smart lighting, climate, security and entertainment."],
      ["Civil and building construction", "Residential and commercial buildings, roads, bridges and culverts."],
      ["Sites and services", "Preparing land with the roads, drainage and utilities a plot needs."],
    ],
  },
  {
    title: "Own",
    intro: "Ways to buy, invest or partner with us.",
    items: [
      ["Joint venture development", "You bring the land or the capital. We bring the development team."],
      ["Land and property acquisition", "Finding and securing land and property."],
      ["Real estate investment", "Putting capital to work in our developments."],
      ["Mortgage", "Talk to us about financing a home."],
    ],
  },
  {
    title: "Manage",
    intro: "Looking after what has been built.",
    items: [
      ["Property management", "Day-to-day care of homes and estates."],
      ["Commercial development and management", "Developing commercial property and running it afterwards."],
    ],
  },
];

const engineering = ["Road construction", "Building construction", "Dam construction", "Borehole drilling", "Water reticulation", "Water treatment plants", "Geotechnics", "Swimming pools and fountains"];

export default function ServicesPage() {
  return (
    <>
      <PageHero title={<>From soil to <em>switch.</em></>} intro="We develop, build, sell and manage property. Come to us for one part of the job, or for all of it." image="/images/signature/street-dusk.jpg" alt="Presidential View at dusk, seen from the street" position="45% 55%" />
      <div className="wrap section on-light grid gap-24 lg:gap-36">
        {groups.map((g) => (
          <section key={g.title} id={g.title.toLowerCase()} className="reveal grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div><h2 className="h-lg">{g.title}</h2><p className="mt-3 text-soft">{g.intro}</p></div>
            <dl className="border-t border-line">
              {g.items.map(([t, d]) => (
                <div key={t} className="grid gap-2 border-b border-line py-7 sm:grid-cols-2 sm:gap-8"><dt className="font-serif text-3xl leading-tight font-medium">{t}</dt><dd className="text-soft">{d}</dd></div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <section id="engineering" className="section grain relative bg-ink text-plaster">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-lg">The engineering <em>underneath</em></h2>
            <p className="mt-6 max-w-[36em] text-lg text-plaster/80">Celtiallo started in construction and waterworks, and still takes on civil engineering work for public and private clients.</p>
          </div>
          <ul className="grid content-start border-t border-plaster/25 sm:grid-cols-2 sm:gap-x-8">
            {engineering.map((x) => <li key={x} className="border-b border-plaster/25 py-4 font-serif text-[1.75rem]">{x}</li>)}
          </ul>
        </div>
      </section>
      <section className="wrap section on-light flex flex-wrap items-end justify-between gap-8">
        <div><h2 className="h-lg max-w-[15ch]">Have land, or a project in mind?</h2><p className="lead mt-5 text-soft">Tell us where it is and what you want it to become.</p></div>
        <Link href="/contact" className="btn btn-primary">Talk to our team</Link>
      </section>
    </>
  );
}
