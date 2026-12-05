import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { and, count, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { normalizeLanguage } from "@/lib/languages";

export const dynamic = "force-dynamic";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots often fill fields that are hidden from real visitors.
  if (body.website) return NextResponse.json({ ok: true });

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 180);
  const projectType = String(body.projectType || "other").trim().slice(0, 80);
  const message = String(body.message || "").trim().slice(0, 5000);
  const language = normalizeLanguage(String(body.language || "ar")) || "ar";

  if (name.length < 2 || !emailPattern.test(email) || message.length < 10) {
    return NextResponse.json({ error: "Please provide a valid name, email and message." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "anonymous";
  const ipHash = createHash("sha256").update(`${process.env.CONTACT_RATE_SALT || "ha-services-contact"}:${ip}`).digest("hex");

  try {
    const recent = await db.select({ total: count() }).from(contactMessages)
      .where(and(eq(contactMessages.ipHash, ipHash), gte(contactMessages.createdAt, new Date(Date.now() - 60 * 60 * 1000))));
    if ((recent[0]?.total ?? 0) >= 3) {
      return NextResponse.json({ error: "Too many messages. Please try WhatsApp or email." }, { status: 429 });
    }

    await db.insert(contactMessages).values({ name, email, projectType, message, language, ipHash });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Message could not be saved. Please use WhatsApp or email." }, { status: 500 });
  }
}
