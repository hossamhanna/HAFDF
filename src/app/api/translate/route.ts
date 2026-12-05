import { NextResponse, type NextRequest } from "next/server";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { translationCache } from "@/db/schema";
import { COPY, englishCopy } from "@/lib/copy";
import { CONTACT } from "@/lib/content";
import { normalizeLanguage } from "@/lib/languages";

export const dynamic = "force-dynamic";
export const maxDuration = 45;

const SEPARATOR = "\n|||\n";
const MAX_BYTES = 410; // MyMemory's documented limit is 500 UTF-8 bytes per request.
const CONCURRENCY = 6;

type Item = { key: string; text: string };

function batches(items: Item[]): Item[][] {
  const result: Item[][] = [];
  let current: Item[] = [];
  for (const item of items) {
    const candidate = [...current, item];
    const bytes = Buffer.byteLength(candidate.map((entry) => entry.text).join(SEPARATOR), "utf8");
    if (bytes > MAX_BYTES && current.length) {
      result.push(current);
      current = [item];
    } else current = candidate;
  }
  if (current.length) result.push(current);
  return result;
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#(?:039|39|x27);/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

async function translateBatch(batch: Item[], language: string): Promise<Item[]> {
  const query = batch.map((item) => item.text).join(SEPARATOR);
  if (Buffer.byteLength(query, "utf8") > 500) return [];

  const url = new URL("https://api.mymemory.translated.net/get");
  url.searchParams.set("q", query);
  url.searchParams.set("langpair", `en|${language}`);
  // This public business contact address raises the free service's documented
  // daily character allowance. To use a different account, set the env var.
  url.searchParams.set("de", process.env.TRANSLATION_CONTACT_EMAIL || CONTACT.email);

  try {
    const response = await fetch(url.toString(), { signal: AbortSignal.timeout(10000), cache: "no-store" });
    if (!response.ok) return [];
    const data = await response.json() as {
      responseStatus?: number;
      responseData?: { translatedText?: string };
      quotaFinished?: boolean;
    };
    if (data.responseStatus !== 200 || data.quotaFinished || !data.responseData?.translatedText) return [];

    const translated = decodeEntities(data.responseData.translatedText).split(/\s*\|\|\|\s*/);
    if (translated.length !== batch.length) return [];
    return batch.map((item, index) => ({ key: item.key, text: translated[index]?.trim() || "" }))
      .filter((item) => item.text && item.text.length < 1200);
  } catch {
    return [];
  }
}

export async function POST(request: NextRequest) {
  let input: { language?: string };
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const language = normalizeLanguage(input?.language || "");
  if (!language) return NextResponse.json({ error: "Unsupported language" }, { status: 400 });
  if (["ar", "en", "fr"].includes(language)) return NextResponse.json({ translations: {}, partial: false });

  const keys = Object.keys(COPY);
  const result: Record<string, string> = {};
  try {
    const rows = await db.select({ key: translationCache.stringKey, text: translationCache.translatedText })
      .from(translationCache)
      .where(and(eq(translationCache.language, language), inArray(translationCache.stringKey, keys)));
    for (const row of rows) result[row.key] = row.text;
  } catch {
    // Site remains usable if the cache database is temporarily unavailable.
  }

  const missing = keys.filter((key) => !result[key]).map((key) => ({ key, text: englishCopy[key] }));
  const queue = batches(missing);
  const newly: Item[] = [];
  let pointer = 0;

  const workers = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (pointer < queue.length) {
      const batch = queue[pointer++];
      const translated = await translateBatch(batch, language);
      for (const item of translated) {
        result[item.key] = item.text;
        newly.push(item);
      }
    }
  });
  await Promise.all(workers);

  if (newly.length) {
    try {
      await db.insert(translationCache)
        .values(newly.map((item) => ({ language, stringKey: item.key, translatedText: item.text })))
        .onConflictDoNothing();
    } catch { /* Cache is optional; the response still contains translations. */ }
  }

  return NextResponse.json({ translations: result, partial: Object.keys(result).length < keys.length }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
