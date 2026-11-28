import { NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { clientKey, rateLimit, save } from '@/lib/store';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = {
  amount?: unknown;
  frequency?: unknown;
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  if (!rateLimit(`donate:${clientKey(request)}`, 5)) {
    return NextResponse.json({ error: 'Too many attempts. Give it a minute.' }, { status: 429 });
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: 'Expected a JSON body.' }, { status: 400 });
  }

  const amount = Number(body.amount);
  const frequency = body.frequency === 'monthly' ? 'monthly' : 'one-time';
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 500) : '';

  if (!Number.isFinite(amount) || amount < 3 || amount > 50_000) {
    return NextResponse.json({ error: 'Amount must be between €3 and €50,000.' }, { status: 422 });
  }
  if (!name) {
    return NextResponse.json({ error: 'Please add a name for the receipt.' }, { status: 422 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: 'Please add a valid email address.' }, { status: 422 });
  }

  // ─────────────────────────────────────────────────────────────────────
  // DEMO: this route records a pledge only. To take real money:
  //   1. npm i stripe
  //   2. create a Checkout Session here (mode: 'payment' | 'subscription')
  //   3. return { url: session.url } and window.location.assign() it client-side
  //   4. handle the webhook in app/api/stripe/webhook/route.ts and save the
  //      confirmed gift to your database instead of this JSONL file.
  // ─────────────────────────────────────────────────────────────────────
  const reference = `HL-${randomBytes(3).toString('hex').toUpperCase()}`;

  const result = await save('donations', {
    reference,
    amount: Math.round(amount * 100) / 100,
    currency: 'EUR',
    frequency,
    name,
    email,
    message,
    status: 'pledged',
  });

  if (!result.ok) {
    return NextResponse.json({ error: 'Could not record that pledge. Please try again.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, reference, amount, frequency });
}
