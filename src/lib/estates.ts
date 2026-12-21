export type HomeType = "Terrace duplex" | "Semi-detached duplex" | "Fully detached duplex" | "Semi-detached bungalow" | "Fully detached bungalow";

export type Home = {
  id: string;
  beds: 2 | 3 | 4;
  type: HomeType;
  sqm: number;
  /** Listed price in millions of naira. */
  price: number;
  image?: string;
};

export type Estate = {
  slug: string;
  name: string;
  area: string;
  summary: string;
  title?: string;
  homes: Home[];
};

/** Source: Celtiallo price lists published on celtiallo.com in October 2026. */
export const priceListDate = "October 2026";

const img = (n: string) => `/images/estates/${n}.jpg`;

export const estates: Estate[] = [
  {
    slug: "kuje-phase-1",
    name: "Kuje Phase 1",
    area: "Kuje",
    summary: "Terrace, semi-detached and fully detached duplexes in Kuje, south-west of the city.",
    title: "Certificate of Occupancy (C of O)",
    homes: [
      { id: "kuje-1-terrace", beds: 3, type: "Terrace duplex", sqm: 200, price: 9.8, image: img("kuje-1-terrace") },
      { id: "kuje-1-semi", beds: 4, type: "Semi-detached duplex", sqm: 350, price: 11.5, image: img("kuje-1-semi") },
      { id: "kuje-1-detached", beds: 4, type: "Fully detached duplex", sqm: 400, price: 13.5, image: img("kuje-1-detached") },
    ],
  },
  {
    slug: "kabusa",
    name: "Kabusa",
    area: "Kabusa",
    summary: "Three- and four-bedroom duplexes in Kabusa, at the top of our current price range.",
    title: "Certificate of Occupancy (C of O)",
    homes: [
      { id: "kabusa-terrace", beds: 3, type: "Terrace duplex", sqm: 200, price: 12.5, image: img("kabusa-terrace") },
      { id: "kabusa-semi", beds: 4, type: "Semi-detached duplex", sqm: 350, price: 14.5, image: img("kabusa-semi") },
      { id: "kabusa-detached", beds: 4, type: "Fully detached duplex", sqm: 400, price: 16.5, image: img("kabusa-detached") },
    ],
  },
  {
    slug: "apo-gude",
    name: "Apo Gude",
    area: "Apo",
    summary: "Three- and four-bedroom duplexes in Apo Gude, on plans from 200 to 450 sqm.",
    homes: [
      { id: "apo-terrace", beds: 3, type: "Terrace duplex", sqm: 200, price: 5.5, image: img("apo-terrace") },
      { id: "apo-semi", beds: 4, type: "Semi-detached duplex", sqm: 350, price: 6.5 },
      { id: "apo-detached", beds: 4, type: "Fully detached duplex", sqm: 450, price: 7.5, image: img("apo-detached") },
    ],
  },
  {
    slug: "yelwa-karu",
    name: "Yelwa Karu",
    area: "Karu",
    summary: "Single-storey living east of the city: two-, three- and four-bedroom bungalows.",
    homes: [
      { id: "yelwa-2bed", beds: 2, type: "Semi-detached bungalow", sqm: 180, price: 6.5, image: img("yelwa-2bed") },
      { id: "yelwa-3bed", beds: 3, type: "Semi-detached bungalow", sqm: 220, price: 7.5, image: img("yelwa-3bed") },
      { id: "yelwa-4bed", beds: 4, type: "Fully detached bungalow", sqm: 350, price: 8.5, image: img("yelwa-4bed") },
    ],
  },
  {
    slug: "kuje-phase-2",
    name: "Kuje Phase 2",
    area: "Kuje",
    summary: "The lowest entry price we list, across terrace, semi-detached and fully detached duplexes.",
    homes: [
      { id: "kuje-2-terrace", beds: 3, type: "Terrace duplex", sqm: 200, price: 2.5, image: img("kuje-2-terrace") },
      { id: "kuje-2-semi", beds: 4, type: "Semi-detached duplex", sqm: 350, price: 3.5, image: img("kuje-2-semi") },
      { id: "kuje-2-detached", beds: 4, type: "Fully detached duplex", sqm: 450, price: 4.5, image: img("kuje-2-detached") },
    ],
  },
];

export const naira = (m: number) => `₦${m.toFixed(1)}m`;
export const fromPrice = (e: Estate) => Math.min(...e.homes.map((h) => h.price));
export const homeLabel = (h: Home) => `${h.beds}-bedroom ${h.type.toLowerCase()}`;
export const allHomes = estates.flatMap((e) => e.homes.map((h) => ({ ...h, estate: e })));
