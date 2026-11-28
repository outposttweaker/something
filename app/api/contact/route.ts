import { NextResponse } from 'next/server';
import { clientKey, rateLimit, save } from '@/lib/store';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  if (!rateLimit(`contact:${clientKey(request)}`, 5)) {
    return NextResponse.json({ error: 'Too many messages. Please try again shortly.' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Expected a JSON body.' }, { status: 400 });
  }

  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

  const name = str(body.name, 120);
  const email = str(body.email, 254).toLowerCase();
  const topic = str(body.topic, 120);
  const message = str(body.message, 2000);

  if (!name) return NextResponse.json({ error: 'Please add your name.' }, { status: 422 });
  if (!EMAIL.test(email)) return NextResponse.json({ error: 'Please add a valid email.' }, { status: 422 });
  if (message.length < 10) return NextResponse.json({ error: 'Please write at least a sentence.' }, { status: 422 });

  const result = await save('messages', { name, email, topic, message, status: 'new' });
  if (!result.ok) {
    return NextResponse.json({ error: 'Could not send that right now. Please try again.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
