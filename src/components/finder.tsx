"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { allHomes, estates, homeLabel, naira } from "@/lib/estates";
import { HomeImage } from "./home-image";

const areas = [...new Set(estates.map((e) => e.area))];
const kinds = ["Terrace", "Semi-detached", "Fully detached", "Bungalow"];

export function Finder() {
  const params = useSearchParams();
  return <FinderView get={(k) => params.get(k) ?? ""} />;
}

export function FinderView({ get }: { get: (k: string) => string }) {
  const router = useRouter();
  const path = usePathname();
  const [area, beds, max, kind, sort] = ["area", "beds", "max", "kind", "sort"].map(get);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(Object.entries({ area, beds, max, kind, sort }).filter(([, v]) => v));
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(next.size ? `${path}?${next}` : path, { scroll: false });
  };

  const homes = allHomes
    .filter((h) => (!area || h.estate.area === area) && (!beds || h.beds === +beds) && (!max || h.price <= +max) && (!kind || h.type.toLowerCase().includes(kind.toLowerCase())))
    .sort((a, b) => (sort === "size" ? b.sqm - a.sqm : sort === "high" ? b.price - a.price : a.price - b.price));

  const fields = [
    { key: "area", label: "Area", value: area, options: [["", "Anywhere"], ...areas.map((a) => [a, a])] },
    { key: "beds", label: "Bedrooms", value: beds, options: [["", "Any"], ["2", "2"], ["3", "3"], ["4", "4"]] },
    { key: "kind", label: "Home type", value: kind, options: [["", "All types"], ...kinds.map((k) => [k, k])] },
    { key: "max", label: "Listed price up to", value: max, options: [["", "No limit"], ["5", "₦5 million"], ["8", "₦8 million"], ["12", "₦12 million"], ["15", "₦15 million"]] },
    { key: "sort", label: "Sort by", value: sort, options: [["", "Lowest price"], ["high", "Highest price"], ["size", "Largest size"]] },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4 rounded-soft bg-stone p-5 sm:p-7 lg:grid-cols-5">
        {fields.map((f) => (
          <div key={f.key} className="last:col-span-2 lg:last:col-span-1">
            <label className="label" htmlFor={f.key}>{f.label}</label>
            <select id={f.key} className="field" value={f.value} onChange={(e) => set(f.key, e.target.value)}>
              {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
        <p role="status" className="text-xl font-medium">{homes.length} {homes.length === 1 ? "home" : "homes"}</p>
        {(area || beds || max || kind) && <button type="button" className="link min-h-11" onClick={() => router.replace(path, { scroll: false })}>Clear filters</button>}
      </div>
      {homes.length ? (
        <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {homes.map((h, i) => (
            <li key={h.id}>
              <Link href={`/estates/${h.estate.slug}#${h.id}`} className="group block">
                <HomeImage home={h} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" priority={i < 3} />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h2 className="text-3xl">{h.estate.name}</h2>
                  <span className="text-xl font-semibold tabular-nums">{naira(h.price)}</span>
                </div>
                <p className="mt-1 text-soft">{homeLabel(h)}, {h.sqm} sqm</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="lead mt-8">Nothing on the current list matches that. Raise the price limit or choose another area, or ask us what is coming next.</p>
      )}
    </>
  );
}
