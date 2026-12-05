import type { MetadataRoute } from "next";
import { sf } from "@/lib/semper-fi";

// Every page that's built. Add each new page here as it's made.
const pages = ["/", "/services", "/reviews", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `${sf.siteUrl}${path === "/" ? "" : path}` }));
}
