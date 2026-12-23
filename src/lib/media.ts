/** Price flyers as published by Celtiallo on its Projects page. */
export type Flyer = { image: string; title: string; date: string; width: number; height: number; estates: string[] };

const f = (name: string, title: string, date: string, width: number, height: number, estates: string[]): Flyer => ({ image: `/images/flyers/${name}.jpg`, title, date, width, height, estates });

export const flyers: Flyer[] = [
  f("october-kuje-1-kabusa", "Kuje Phase 1 and Kabusa", "October 2026", 1810, 2560, ["kuje-phase-1", "kabusa"]),
  f("october-yelwa-kuje-2-apo", "Yelwa Karu, Kuje Phase 2 and Apo Gude", "October 2026", 1810, 2560, ["yelwa-karu", "kuje-phase-2", "apo-gude"]),
];

export const videos = [
  { id: "Ji2m24Dr33U", title: "Presidential View, Maitama", image: "/images/videos/presidential-view.jpg" },
  { id: "i4o6xY4Atm4", title: "Celtiallo homes", image: "/images/videos/celtiallo-homes.jpg" },
  { id: "VoAMx_0gTsk", title: "Own a slice of paradise", image: "/images/videos/slice-of-paradise.jpg" },
];

export const form = { href: "/documents/celtiallo-form.pdf", label: "Download the Celtiallo form", note: "PDF, 1 page, 360 KB" };
