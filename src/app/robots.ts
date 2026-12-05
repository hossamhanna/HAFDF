import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const scheme = h.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || `${scheme}://${host}`).replace(/\/$/, "");
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }], sitemap: `${origin}/sitemap.xml` };
}
