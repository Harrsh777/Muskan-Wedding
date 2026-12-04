import { NextResponse } from "next/server";
import { randomUUID, timingSafeEqual } from "crypto";
import { wedding } from "@/config/wedding";
import { listRsvps, saveRsvp } from "@/lib/rsvp-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Simple per-IP rate limit (per server instance). Enough to stop casual spam. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

const clean = (s: string, max: number) =>
  s
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

/* Neutralise spreadsheet formula injection when responses land in Google Sheets / CSV exports */
const sheetSafe = (s: string) => (/^[=+\-@]/.test(s) ? `'${s}` : s);

export async function POST(req: Request) {
  if (!wedding.rsvp.enabled) return NextResponse.json({ error: "RSVP is closed." }, { status: 403 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });

  const len = Number(req.headers.get("content-length") || 0);
  if (len > 8_000) return NextResponse.json({ error: "Request too large." }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const name = typeof body.name === "string" ? clean(body.name, 80) : "";
  const attending = body.attending === true;
  const guestsRaw = Number(body.guests);
  const message = typeof body.message === "string" ? clean(body.message, 500) : "";

  if (name.length < 2) return NextResponse.json({ error: "Please tell us your name." }, { status: 400 });
  if (typeof body.attending !== "boolean") return NextResponse.json({ error: "Please choose accept or decline." }, { status: 400 });
  const guests = attending ? Math.trunc(guestsRaw) : 0;
  if (attending && (!Number.isFinite(guests) || guests < 1 || guests > wedding.rsvp.maxGuests)) {
    return NextResponse.json({ error: `Guests must be between 1 and ${wedding.rsvp.maxGuests}.` }, { status: 400 });
  }

  try {
    await saveRsvp({
      id: randomUUID(),
      name: sheetSafe(name),
      guests,
      attending,
      message: sheetSafe(message),
      created_at: new Date().toISOString(),
    });
  } catch (e) {
    console.error("[rsvp] save failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "We couldn't save your response just now. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

/* GET /api/rsvp  with  Authorization: Bearer <RSVP_ADMIN_TOKEN>  → list of responses */
export async function GET(req: Request) {
  const token = process.env.RSVP_ADMIN_TOKEN;
  const auth = req.headers.get("authorization") || "";
  const given = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token || token.length < 16) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const a = Buffer.from(given);
  const b = Buffer.from(token);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const list = await listRsvps();
    if (!list) return NextResponse.json({ message: "Responses are stored in your Google Sheet." });
    const attending = list.filter((r) => r.attending);
    return NextResponse.json({
      total: list.length,
      attending: attending.length,
      guests: attending.reduce((n, r) => n + r.guests, 0),
      responses: list,
    });
  } catch (e) {
    console.error("[rsvp] list failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not load responses." }, { status: 502 });
  }
}
