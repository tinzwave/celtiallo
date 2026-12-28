import type { Metadata } from "next";
import { EstateCards } from "@/components/estate-cards";
import { PageHero } from "@/components/page-hero";
import { estates } from "@/lib/estates";

export const metadata: Metadata = {
  title: "Estates",
  description: `Celtiallo property across Abuja: ${estates.map((e) => e.name).join(", ")}. Land banking in Kuje and Apo Gude, and mortgage homes in Yelwa Karu.`,
  alternates: { canonical: "/estates" },
};

export default function EstatesPage() {
  return (
    <>
    <PageHero title={<>Our <em>estates</em></>} intro={`${estates.length} locations across Abuja. Open one to see what we offer there, or ask us for prices.`} />
    <div className="wrap on-light pt-10 pb-[clamp(5rem,10vw,9rem)]">
      <EstateCards />
    </div>
    </>
  );
}
