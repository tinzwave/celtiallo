import type { Metadata } from "next";
import { Suspense } from "react";
import { Finder } from "@/components/finder";
import { PageHero } from "@/components/page-hero";
import { PriceNote } from "@/components/price-note";

export const metadata: Metadata = {
  title: "Estates and prices",
  description: "Compare all 15 Celtiallo homes across Kuje, Kabusa, Apo Gude and Yelwa Karu by area, bedrooms, size and listed price.",
  alternates: { canonical: "/estates" },
};

export default function EstatesPage() {
  return (
    <>
    <PageHero title={<>The <em>estates</em></>} intro="Every size we currently list, side by side. Filter by what matters to you, then open an estate to enquire." />
    <div className="wrap on-light pt-10 pb-[clamp(5rem,10vw,9rem)]">
      <Suspense fallback={<div className="min-h-screen" />}><Finder /></Suspense>
      <PriceNote className="mt-16" />
    </div>
    </>
  );
}
