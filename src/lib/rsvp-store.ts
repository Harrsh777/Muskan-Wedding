import "server-only";
import { promises as fs } from "fs";
import path from "path";

export interface RsvpRecord {
  id: string;
  name: string;
  guests: number;
  attending: boolean;
  message: string;
  created_at: string;
}

type Provider = "supabase" | "webhook" | "file";

function provider(): Provider {
  const p = (process.env.RSVP_PROVIDER || "").toLowerCase();
  if (p === "supabase" || p === "webhook" || p === "file") return p;
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return "supabase";
  if (process.env.RSVP_WEBHOOK_URL) return "webhook";
  return "file";
}

const FILE = path.join(process.cwd(), "data", "rsvps.json");

async function readFile(): Promise<RsvpRecord[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as RsvpRecord[];
  } catch {
    return [];
  }
}

function supabase() {
  const url = process.env.SUPABASE_URL!.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const table = process.env.SUPABASE_RSVP_TABLE || "rsvps";
  return {
    endpoint: `${url}/rest/v1/${encodeURIComponent(table)}`,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
  };
}

export async function saveRsvp(r: RsvpRecord): Promise<void> {
  const p = provider();

  if (p === "supabase") {
    const { endpoint, headers } = supabase();
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify(r),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Supabase insert failed (${res.status})`);
    return;
  }

  if (p === "webhook") {
    const res = await fetch(process.env.RSVP_WEBHOOK_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...r, secret: process.env.RSVP_WEBHOOK_SECRET || undefined }),
      cache: "no-store",
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Webhook failed (${res.status})`);
    return;
  }

  // Local JSON file — perfect for development. Serverless hosts (Vercel) have a read-only disk: use supabase or webhook there.
  const all = await readFile();
  all.push(r);
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(all, null, 2), "utf8");
}

export async function listRsvps(): Promise<RsvpRecord[] | null> {
  const p = provider();
  if (p === "supabase") {
    const { endpoint, headers } = supabase();
    const res = await fetch(`${endpoint}?select=*&order=created_at.desc`, { headers, cache: "no-store" });
    if (!res.ok) throw new Error(`Supabase select failed (${res.status})`);
    return (await res.json()) as RsvpRecord[];
  }
  if (p === "file") return (await readFile()).reverse();
  return null; // webhook: read them in your Google Sheet
}
