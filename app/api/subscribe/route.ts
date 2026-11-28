import { NextResponse } from 'next/server';
import { clientKey, rateLimit, save } from '@/lib/store';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  if (!rateLimit(`subscribe:${clientKey(request)}`)) {
    return NextResponse.json({ error: 'Too many requests. Try again in a minute.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Expected a JSON body.' }, { status: 400 });
  }

  const email = typeof (body as { email?: unknown })?.email === 'string' ? (body as { email: string }).email.trim().toLowerCase() : '';

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'That email address does not look right.' }, { status: 422 });
  }

  const result = await save('subscribers', { email, source: 'footer' });
  if (!result.ok) {
    return NextResponse.json({ error: 'Could not save that right now. Please try again.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, message: 'You are on the list — thank you.' });
}
