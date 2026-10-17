import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mansionwellness.com";
  return [{ url: base }, ...pages.map((p) => ({ url: `${base}/${p.slug}` }))];
}
