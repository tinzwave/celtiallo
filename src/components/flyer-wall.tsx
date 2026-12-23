import { flyers } from "@/lib/media";
import { Flyer } from "./flyer";

const half = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 36vw";

export function FlyerWall() {
  return (
    <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
      <p className="lead reveal max-w-[22em] text-soft lg:pt-2">Our current prices for all five estates, from the October 2026 list. Select a flyer to enlarge it.</p>
      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
        {flyers.map((x) => <div key={x.image} className="reveal"><Flyer flyer={x} sizes={half} /></div>)}
      </div>
    </div>
  );
}
