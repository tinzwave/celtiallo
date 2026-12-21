import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <PageHero title={<>No one <em>lives</em> here.</>} intro="This page has moved or never existed. The estates are all still where we left them." image="/images/signature/corner-dusk.jpg">
      <Link href="/estates" className="btn btn-primary mt-10">See the estates</Link>
    </PageHero>
  );
}
