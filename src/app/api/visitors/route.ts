import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), ".data");
const PRIMARY_FILE = path.join(DATA_DIR, "visitors.json");
const FALLBACK_FILE = "/tmp/aman-portfolio-visitors.json";
const KV_KEY = "aman_portfolio:visitors";

// Serialize local file reads/writes in-process to prevent lost increments
let writeQueue: Promise<unknown> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => {});
  return next;
}

async function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

async function readLocalCount(): Promise<number> {
  for (const file of [PRIMARY_FILE, FALLBACK_FILE]) {
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw) as { count?: number };
      if (typeof parsed.count === "number" && Number.isFinite(parsed.count)) {
        return parsed.count;
      }
    } catch {
      // Try next location
    }
  }
  return PROFILE.visitorBase;
}

async function writeLocalCount(count: number): Promise<void> {
  const payload = JSON.stringify({ count, updatedAt: new Date().toISOString() });
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(PRIMARY_FILE, payload, "utf8");
  } catch {
    await fs.writeFile(FALLBACK_FILE, payload, "utf8");
  }
}

async function getCount(): Promise<number> {
  const redis = await getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${KV_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result: string | null };
        if (data.result !== null) {
          const parsed = parseInt(data.result, 10);
          if (!Number.isNaN(parsed)) return parsed;
        }
        // Seed KV if empty
        await fetch(`${redis.url}/set/${KV_KEY}/${PROFILE.visitorBase}`, {
          headers: { Authorization: `Bearer ${redis.token}` },
          cache: "no-store",
        });
        return PROFILE.visitorBase;
      }
    } catch {
      // Fallback to local file storage
    }
  }
  return readLocalCount();
}

async function incrementCount(): Promise<number> {
  const redis = await getRedisConfig();
  if (redis) {
    try {
      const current = await getCount();
      if (current < PROFILE.visitorBase) {
        await fetch(`${redis.url}/set/${KV_KEY}/${PROFILE.visitorBase}`, {
          headers: { Authorization: `Bearer ${redis.token}` },
          cache: "no-store",
        });
      }
      const res = await fetch(`${redis.url}/incr/${KV_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result: number };
        return data.result;
      }
    } catch {
      // Fallback to local file storage
    }
  }

  return withLock(async () => {
    const current = await readLocalCount();
    const next = current + 1;
    await writeLocalCount(next);
    return next;
  });
}

export async function GET() {
  const count = await getCount();
  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

export async function POST() {
  const count = await incrementCount();
  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
