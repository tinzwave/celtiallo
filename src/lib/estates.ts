export type Photo = { src: string; alt: string; position?: string };

export type Estate = {
  slug: string;
  name: string;
  /** What Celtiallo offers there, as the client listed it. */
  offer?: "Land banking" | "Mortgage";
  summary: string;
  photos: Photo[];
  /** True when the photos show Celtiallo homes elsewhere, until the client sends pictures of this area. */
  examples?: true;
};

const e = (n: string) => `/images/estates/${n}.jpg`;
const sig = (n: string) => `/images/signature/${n}.jpg`;
/** A Presidential View photo used as an example of Celtiallo's work. */
const ex = (n: string, what: string): Photo => ({ src: sig(n), alt: `${what}, at Celtiallo's Presidential View estate in Maitama` });

/** Celtiallo's locations, in the order the client listed them (December 2026). */
export const estates: Estate[] = [
  {
    slug: "asokoro",
    name: "Asokoro",
    summary: "Celtiallo property in Asokoro. Ask us what is available and we will send you the details.",
    examples: true,
    photos: [
      ex("gatehouse", "The gatehouse of a Celtiallo estate"),
      ex("facade", "The planted white facade of a Celtiallo terrace"),
      ex("lawn", "The lawn in front of Celtiallo terrace homes"),
    ],
  },
  {
    slug: "maitama",
    name: "Maitama",
    summary: "Home of Presidential View, our signature design, with planted recesses across its street face. Ask us about availability.",
    photos: [
      { src: sig("facade-dusk"), alt: "Presidential View in Maitama at dusk, its white facade set with planted orange recesses", position: "42% 50%" },
      { src: sig("street-dusk"), alt: "The terrace elevation seen from the street at dusk" },
      { src: sig("sign"), alt: "The Celtiallo Presidential View Estate Maitama sign below the planted facade" },
      { src: sig("driveway"), alt: "Cars parked along the front of the Presidential View terraces" },
    ],
  },
  {
    slug: "apo-dutse",
    name: "Apo Dutse",
    summary: "Celtiallo property in Apo Dutse. Ask us what is available and we will send you the details.",
    examples: true,
    photos: [
      ex("corner", "The corner of a Celtiallo terrace block"),
      ex("street", "Celtiallo terrace homes seen from the street"),
      ex("terrace-day", "Celtiallo terrace homes by day"),
    ],
  },
  {
    slug: "guzape",
    name: "Guzape",
    summary: "Terrace homes at Celtiallo Estate Guzape. Ask us what is available and we will send you the details.",
    photos: [
      { src: e("guzape-street"), alt: "A row of grey and white terrace homes with cars parked in front, from our Guzape estate designs" },
      { src: e("guzape-row"), alt: "Terrace homes along the estate road, from our Guzape estate designs" },
      { src: e("guzape-terrace"), alt: "White terrace homes with red front doors, from our Guzape estate designs" },
    ],
  },
  {
    slug: "gaduwa",
    name: "Gaduwa",
    summary: "Celtiallo Estate Gaduwa. Ask us what is available and we will send you the details.",
    examples: true,
    photos: [
      ex("corner-dusk", "A Celtiallo terrace block at dusk"),
      ex("lawn-dusk", "The lawn in front of Celtiallo terrace homes at dusk"),
      ex("terrace-dusk", "Celtiallo terrace homes lit at dusk"),
    ],
  },
  {
    slug: "kuje",
    name: "Kuje",
    offer: "Land banking",
    summary: "Land banking in Kuje: secure land now and hold it while the area grows. Ask us for plot sizes and prices.",
    photos: [
      { src: e("kuje-1-terrace"), alt: "Terrace duplex design from our Kuje estate" },
      { src: e("kuje-1-detached"), alt: "Fully detached duplex design from our Kuje estate" },
      { src: e("kuje-2-semi"), alt: "Semi-detached duplex design from our Kuje estate" },
    ],
  },
  {
    slug: "yelwa-karu",
    name: "Yelwa Karu",
    offer: "Mortgage",
    summary: "Homes in Yelwa Karu on mortgage, so you can move in and spread the cost. Ask us for the terms.",
    photos: [
      { src: e("yelwa-3bed"), alt: "Three-bedroom bungalow design from our Yelwa Karu estate" },
      { src: e("yelwa-2bed"), alt: "Two-bedroom bungalow design from our Yelwa Karu estate" },
      { src: e("yelwa-4bed"), alt: "Four-bedroom bungalow design from our Yelwa Karu estate" },
    ],
  },
  {
    slug: "wasa",
    name: "Wasa",
    summary: "Celtiallo property in Wasa. Ask us what is available and we will send you the details.",
    examples: true,
    photos: [
      ex("aerial", "An aerial view of Celtiallo terrace homes"),
      ex("planters", "Planted recesses on a Celtiallo facade"),
      ex("street-dusk", "Celtiallo terrace homes seen from the street at dusk"),
    ],
  },
  {
    slug: "apo-gude",
    name: "Apo Gude",
    offer: "Land banking",
    summary: "Land banking in Apo Gude: secure land now and hold it while the area grows. Ask us for plot sizes and prices.",
    photos: [
      { src: e("apo-terrace"), alt: "Terrace duplex design from our Apo Gude estate" },
      { src: e("apo-detached"), alt: "Fully detached duplex design from our Apo Gude estate" },
    ],
  },
];

export const interests = ["Buying a home", "Land banking", "Mortgage"] as const;
