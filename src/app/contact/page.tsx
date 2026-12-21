import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { FormDownload } from "@/components/form-download";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email Celtiallo, or visit the office at C28 Iyemi Plaza, Gudu District, Abuja.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
    <PageHero title={<>Let&rsquo;s <em>talk</em></>} intro="Ask about a home, a site visit, title documents or a joint venture." />
    <div className="wrap section on-light grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
      <div>
        <dl className="grid gap-8 text-xl">
          <div><dt className="text-base text-soft">Phone and WhatsApp</dt><dd className="mt-1"><a className="link" href={site.phoneHref}>{site.phone}</a></dd></div>
          <div><dt className="text-base text-soft">Second line</dt><dd className="mt-1"><a className="link" href={site.phoneAltHref}>{site.phoneAlt}</a></dd></div>
          <div><dt className="text-base text-soft">Email</dt><dd className="mt-1"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt className="text-base text-soft">Office</dt><dd className="mt-1">{site.address}<br /><a className="link mt-2 inline-block text-base" href="#map">See it on the map</a></dd></div>
        </dl>
        <div className="mt-12 border-t border-line pt-8">
          <h2 className="text-3xl">Prefer paper?</h2>
          <p className="mt-3 mb-6 text-soft">Print our form, fill it in block letters and bring it to the office.</p>
          <FormDownload />
        </div>
      </div>
      <div id="enquiry"><Suspense fallback={<div className="min-h-[36rem] bg-stone" />}><EnquiryForm /></Suspense></div>
    </div>
    <section id="map" className="on-light bg-stone" aria-labelledby="map-title">
      <div className="wrap flex flex-wrap items-end justify-between gap-8 pt-[clamp(4.5rem,8vw,8rem)] pb-12">
        <div>
          <h2 id="map-title" className="h-lg">Find the <em className="text-ember">office</em></h2>
          <p className="lead mt-5 text-soft">{site.address}</p>
        </div>
        <a href={site.directions} target="_blank" rel="noopener" className="btn btn-primary">Get directions</a>
      </div>
      <iframe src={site.mapEmbed} title="Google map showing the Celtiallo office in Gudu District, Abuja" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="block h-[70svh] min-h-[26rem] w-full border-0" />
    </section>
    </>
  );
}
