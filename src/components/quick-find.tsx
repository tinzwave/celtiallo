import { estates } from "@/lib/estates";

const areas = [...new Set(estates.map((e) => e.area))];

/** A plain GET form, so it works before JavaScript loads. */
export function QuickFind() {
  const fields = [
    { name: "area", label: "Where", any: "All areas", options: areas.map((a) => [a, a]) },
    { name: "beds", label: "Bedrooms", any: "Any", options: ["2", "3", "4"].map((b) => [b, `${b} bedrooms`]) },
    { name: "max", label: "Price up to", any: "No limit", options: ["5", "8", "12", "15"].map((m) => [m, `₦${m} million`]) },
  ];
  return (
    <form action="/estates" role="search" aria-label="Find a home" className="grid grid-cols-2 overflow-hidden rounded-soft bg-plaster text-ink shadow-[0_30px_80px_rgb(0_0_0/.45)] lg:grid-cols-[1.2fr_1fr_1fr_auto]">
      {fields.map((f) => (
        <div key={f.name} className="relative border-b border-line transition-colors first:col-span-2 hover:bg-white lg:border-r lg:border-b-0 lg:first:col-span-1 [&:nth-child(2)]:border-r">
          <label htmlFor={`qf-${f.name}`} className="pointer-events-none absolute top-3 left-5 text-[0.8125rem] font-semibold text-soft lg:top-4 lg:left-7">{f.label}</label>
          <select id={`qf-${f.name}`} name={f.name} defaultValue="" className="w-full cursor-pointer appearance-none truncate bg-[url(/chevron.svg)] bg-[position:right_1.25rem_center] bg-no-repeat pt-8 pr-10 pb-3 pl-5 text-lg font-semibold focus-visible:outline-offset-[-3px] lg:pt-10 lg:pb-5 lg:pl-7 lg:text-xl">
            <option value="">{f.any}</option>
            {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      ))}
      <button className="col-span-2 min-h-14 cursor-pointer bg-orange px-12 text-lg font-bold transition-colors duration-500 hover:bg-ink hover:text-plaster lg:col-span-1">Find my home</button>
    </form>
  );
}
