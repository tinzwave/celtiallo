import type { NextConfig } from "next";

// Every public URL from the previous WordPress site keeps working.
const moved: Record<string, string> = {
  "/properties": "/projects",
  "/properties-search": "/estates",
  "/compare-properties": "/estates",
  "/property/celtiallo-estate-kuje-phase-1-2": "/estates/kuje-phase-1",
  "/property/celtiallo-estate-kuje-phase-2": "/estates/kuje-phase-2",
  "/property/celtiallo-estate-kabusa-2": "/estates/kabusa",
  "/property/celtiallo-estate-yelwa-karu": "/estates/yelwa-karu",
  "/property/celtiallo-estate-apo-gude-2": "/estates/apo-gude",
  "/property/:slug": "/estates",
  "/property-city/:slug": "/estates",
  "/property-type/:slug": "/estates",
  "/property-status/:slug": "/estates",
  "/our-services": "/services",
  "/civil-engineering": "/services",
  "/consultancy-services": "/services",
  "/project-management": "/services",
  "/range-of-projects": "/projects",
  "/construction-of-water-treatment-plant": "/projects",
  "/team": "/about",
  "/our-agents": "/about",
  "/organogram": "/about",
  "/organogram-2": "/about",
  "/philosophy": "/about",
  "/vision-mission": "/about",
  "/vision-mission-promise": "/about",
  "/supervision-foreman": "/about",
  "/agencies": "/about",
  "/faqs": "/contact",
  "/blog": "/articles",
  "/quality-policy": "/about",
  "/safety-environment": "/about",
  "/commitment-to-the-environment": "/about",
};

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
