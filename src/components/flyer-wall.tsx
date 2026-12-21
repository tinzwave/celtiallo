import { flyers } from "@/lib/media";
import { Flyer } from "./flyer";

const half = "(max-width: 1024px) 100vw, 50vw";
const third = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

export function FlyerWall() {
  const [a, b, ...rest] = flyers;
  return (
    <>
      <div className="mt-14 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
        {[a, b].map((x) => <div key={x.image} className="reveal lg:col-span-4"><Flyer flyer={x} sizes={third} /></div>)}
        <div className="grid content-between gap-y-8 sm:col-span-2 lg:col-span-4">
          {rest.slice(0, 3).map((x) => <div key={x.image} className="reveal"><Flyer flyer={x} sizes={third} /></div>)}
        </div>
        {rest.slice(3).map((x) => <div key={x.image} className="reveal sm:col-span-2 lg:col-span-6"><Flyer flyer={x} sizes={half} /></div>)}
      </div>
      <p className="mt-10 max-w-[44em] text-soft">Select a flyer to enlarge it. Where an August flyer and the October 2026 list differ, the October list applies.</p>
    </>
  );
}
