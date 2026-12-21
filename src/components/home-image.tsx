import Image from "next/image";
import { homeLabel, type Home } from "@/lib/estates";

export function HomeImage({ home, sizes, priority }: { home: Home; sizes: string; priority?: boolean }) {
  return (
    <div className="zoom relative aspect-[3/2] rounded-soft bg-stone">
      {home.image ? (
        <Image src={home.image} alt={`Example of a ${homeLabel(home)}`} fill sizes={sizes} preload={priority} className="object-cover" />
      ) : (
        <div className="grid h-full place-content-center justify-items-center gap-4 text-soft">
          <span className="grid grid-cols-2 gap-1" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className="size-5 bg-orange" />)}</span>
          <span>Ask us for this design</span>
        </div>
      )}
    </div>
  );
}
