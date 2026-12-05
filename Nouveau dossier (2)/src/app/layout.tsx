/* eslint-disable @next/next/no-page-custom-font -- This is the shared App Router root layout, loaded on every page. */
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies, headers } from "next/headers";
import { SiteProvider } from "@/components/SiteProvider";
import { db } from "@/db";
import { translationCache } from "@/db/schema";
import { eq } from "drizzle-orm";
import { CONTACT } from "@/lib/content";
import { countryFromHeaders, getLanguage, languageForCountry, normalizeLanguage } from "@/lib/languages";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f7f4",
};

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const scheme = h.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const origin = process.env.NEXT_PUBLIC_SITE_URL || `${scheme}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: { default: "HA Services — Digital design that moves you forward", template: "%s | HA Services" },
    description: "HA Services creates thoughtful websites, online stores and WordPress experiences for ambitious brands worldwide. تصميم مواقع إلكترونية ومتاجر إلكترونية وووردبريس من الجزائر للعالم.",
    applicationName: "HA Services",
    icons: { icon: "/images/ha-logo.jpg", apple: "/images/ha-logo.jpg" },
    keywords: ["Web Design Services", "Website Development", "WordPress Website Design", "E-commerce Website Development", "تصميم مواقع إلكترونية", "تصميم متاجر إلكترونية", "تصميم مواقع ووردبريس"],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website", siteName: "HA Services", title: "HA Services — Websites that make an impact",
      description: "Independent digital design studio. Based in Algeria, creating for the world.",
      images: [{ url: "/images/hero-studio.png", width: 1200, height: 900, alt: "HA Services creative studio" }],
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [cookieStore, h] = await Promise.all([cookies(), headers()]);
  const remembered = normalizeLanguage(cookieStore.get("ha-language")?.value || "");
  const countryLanguage = languageForCountry(countryFromHeaders(h));
  const initialLocale = remembered || countryLanguage || "ar";
  const initialSource = remembered ? "saved" : countryLanguage ? "country" : "default";
  const dir = getLanguage(initialLocale)?.dir || "ltr";

  let initialTranslations: Record<string, string> = {};
  if (!["ar", "en", "fr"].includes(initialLocale)) {
    try {
      const rows = await db.select({ key: translationCache.stringKey, text: translationCache.translatedText })
        .from(translationCache).where(eq(translationCache.language, initialLocale));
      initialTranslations = Object.fromEntries(rows.map((row) => [row.key, row.text]));
    } catch { /* The site still works with English while a translation cache is offline. */ }
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "HA Services",
    description: "Independent web design, e-commerce and WordPress development studio.",
    email: CONTACT.email,
    telephone: CONTACT.whatsapp,
    areaServed: "Worldwide",
    address: { "@type": "PostalAddress", addressCountry: "DZ" },
    sameAs: [CONTACT.instagram, CONTACT.whatsappHref],
  };

  return (
    <html lang={initialLocale} dir={dir} data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght,SOFT,WONK@9..144,400,40,0;9..144,500,40,0&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('ha-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <SiteProvider initialLocale={initialLocale} initialSource={initialSource} initialTranslations={initialTranslations}>{children}</SiteProvider>
      </body>
    </html>
  );
}
