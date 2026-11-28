import { promises as fs } from 'fs';
import path from 'path';

/**
 * Tiny JSONL store so the donate / signup / volunteer forms do real work
 * in this starter. Each submission is appended as one line.
 *
 * NOTE FOR PRODUCTION: on serverless hosts the filesystem is read-only or
 * ephemeral. Swap these three functions for your database (Postgres, Airtable,
 * Supabase, …) and wire the donate route to Stripe. See README.md.
 */

const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), 'data');

export type Collection = 'donations' | 'subscribers' | 'volunteers' | 'messages';

async function append(collection: Collection, record: Record<string, unknown>) {
  const dir = path.join(DATA_DIR, collection);
  await fs.mkdir(dir, { recursive: true });
  const stamp = new Date().toISOString().slice(0, 10);
  const file = path.join(dir, `${stamp}.jsonl`);
  const line = JSON.stringify({ at: new Date().toISOString(), ...record }) + '\n';
  await fs.appendFile(file, line, 'utf8');
}

export async function save<T extends Record<string, unknown>>(collection: Collection, record: T) {
  try {
    await append(collection, record);
    return { ok: true as const };
  } catch (error) {
    console.error(`[store] failed to save to ${collection}`, error);
    return { ok: false as const };
  }
}

/** Very small in-memory throttle. Good enough for a starter; use a real limiter at scale. */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, max = 8, windowMs = 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length <= max;
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || 'local';
}
