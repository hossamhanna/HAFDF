import { NextResponse, type NextRequest } from "next/server";
import { isIP } from "node:net";
import { countryFromHeaders, languageForCountry } from "@/lib/languages";

export const dynamic = "force-dynamic";

function publicIp(request: NextRequest): string | null {
  const raw = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip")?.trim() || "";
  if (!isIP(raw)) return null;
  if (isIP(raw) === 4 && /^(?:10\.|127\.|0\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(raw)) return null;
  if (isIP(raw) === 6 && /^(?:::1|fc|fd|fe80)/i.test(raw)) return null;
  return raw;
}

export async function GET(request: NextRequest) {
  let country = countryFromHeaders(request.headers);
  let source = country ? "edge" : "none";

  if (!country) {
    const ip = publicIp(request);
    if (ip) {
      try {
        const response = await fetch(`https://api.country.is/${encodeURIComponent(ip)}`, {
          signal: AbortSignal.timeout(1800), cache: "no-store",
        });
        if (response.ok) {
          const data = await response.json() as { country?: string };
          if (/^[A-Z]{2}$/.test(data.country || "")) {
            country = data.country || null;
            source = "ip";
          }
        }
      } catch { /* The client falls back to browser geo + navigator.language. */ }
    }
  }

  return NextResponse.json({ country, language: languageForCountry(country), source }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
