import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const scheme = h.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || `${scheme}://${host}`).replace(/\/$/, "");
  return ["/", "/services", "/work", "/work/sa-perfume", "/about", "/contact"].map((path) => ({
    url: `${origin}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.7,
  }));
}
