import type { MetadataRoute } from "next";
import { sf } from "@/lib/semper-fi";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${sf.siteUrl}/sitemap.xml`,
  };
}
