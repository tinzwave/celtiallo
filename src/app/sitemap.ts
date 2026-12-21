import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { estates } from "@/lib/estates";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...estates.map((e) => `/estates/${e.slug}`), ...articles.map((a) => `/articles/${a.slug}`)].map((p) => ({ url: site.url + p }));
}
