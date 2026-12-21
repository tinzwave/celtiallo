export const site = {
  name: "Celtiallo",
  legalName: "Celtiallo Nigeria Limited",
  url: "https://celtiallo.com",
  tagline: "Classy homes, luxury living",
  phone: "+234 806 078 0211",
  phoneHref: "tel:+2348060780211",
  phoneAlt: "+234 803 236 0595",
  phoneAltHref: "tel:+2348032360595",
  email: "info@celtiallo.com",
  whatsapp: "2348060780211",
  address: "C28 Iyemi Plaza, Gudu District, Abuja",
  // Celtiallo's own Google Maps listing.
  map: "https://www.google.com/maps?cid=7799070772173432927",
  mapEmbed: "https://www.google.com/maps?cid=7799070772173432927&output=embed",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Celtiallo%2C%20Iyemi%20Plaza%2C%20Gudu%20District%2C%20Abuja",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/celtiallo" },
    { label: "Facebook", href: "https://web.facebook.com/celtiallo.celtiallo.3" },
    { label: "YouTube", href: "https://www.youtube.com/@celtialloGroup" },
    { label: "TikTok", href: "https://www.tiktok.com/@celtiallo" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/celtiallo-luxury-smart-homes-1933b5288" },
    { label: "X", href: "https://x.com/Celtiallo" },
  ],
};

export const nav = [
  { href: "/estates", label: "Estates" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
