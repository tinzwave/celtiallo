import { estates, fromPrice, naira } from "./estates";
import { nav } from "./site";

export type MenuItem = { label: string; note: string; href: string; image: string };
export type Panel = { intro: string; all: string; items: MenuItem[] };
export type Menu = { href: string; label: string; panel?: Panel };

const sig = (n: string) => `/images/signature/${n}.jpg`;

/** Main links listed here get a dropdown; the rest are plain links. */
const panels: Record<string, Panel> = {
  "/estates": {
    intro: "Five estates, with every listed price.",
    all: "Compare all homes",
    items: estates.map((e) => ({ label: e.name, note: `From ${naira(fromPrice(e))}`, href: `/estates/${e.slug}`, image: e.homes[0].image! })),
  },
  "/services": {
    intro: "One team, from open land to handover.",
    all: "See all services",
    items: [
      { label: "Build", note: "Estates, smart homes and construction", href: "/services#build", image: sig("street-dusk") },
      { label: "Own", note: "Joint ventures, land, investment and mortgage", href: "/services#own", image: sig("terrace-day") },
      { label: "Manage", note: "Looking after homes and commercial property", href: "/services#manage", image: sig("gatehouse") },
      { label: "Engineering", note: "Roads, dams, boreholes and water", href: "/services#engineering", image: "/images/water-treatment-ecowas.jpg" },
    ],
  },
  "/about": {
    intro: "Builders first, since 2010.",
    all: "Read our story",
    items: [
      { label: "Vision, mission and promise", note: "What we are working towards", href: "/about#vision", image: sig("corner-dusk") },
      { label: "The team", note: "The people you’ll deal with", href: "/about#team", image: "/images/site-visit.jpg" },
      { label: "Our standards", note: "Quality, safety, environment and ethics", href: "/about#standards", image: sig("aerial") },
    ],
  },
};

export const menus: Menu[] = nav.map((n) => ({ ...n, panel: panels[n.href] }));
