'use client';

import { useState } from 'react';
import { donors } from '@/lib/content';
import styles from './DonationForm.module.css';

const presets = [15, 35, 75, 150, 300, 600];
const frequencies = ['one-time', 'monthly'] as const;
type Frequency = (typeof frequencies)[number];

type Status = { kind: 'idle' } | { kind: 'loading' } | { kind: 'done'; ref: string } | { kind: 'error'; message: string };

export default function DonationForm() {
  const [amount, setAmount] = useState<number | ''>(35);
  const [custom, setCustom] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('monthly');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const effectiveAmount = custom ? Number(custom) : amount;

  function validate() {
    const next: Record<string, string> = {};
    const value = Number(effectiveAmount);
    if (!Number.isFinite(value) || value < 3) next.amount = 'Please give at least €3.';
    if (value > 50000) next.amount = 'For gifts over €50,000 please email us directly.';
    if (!name.trim()) next.name = 'We need a name for the receipt.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = 'Please add a valid email.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === 'loading') return;
    if (!validate()) return;

    setStatus({ kind: 'loading' });
    try {
      const res = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Number(effectiveAmount),
          frequency,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'Something went wrong.');
      setStatus({ kind: 'done', ref: data.reference });
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  if (status.kind === 'done') {
    return (
      <div className={styles.success} role="status">
        <div className={styles.successIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path d="M5 13l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="h3">Thank you, {name.split(' ')[0]}.</h3>
        <p className={styles.successBody}>
          Your {frequency === 'monthly' ? 'monthly' : 'one-time'} gift of{' '}
          <strong>€{Number(effectiveAmount).toFixed(0)}</strong> is recorded as a pledge.
        </p>
        <p className={styles.ref}>
          Reference <code>{status.ref}</code>
        </p>
        <p className={styles.note}>
          This is a demo — no card was charged. To take real gifts, connect Stripe in{' '}
          <code>app/api/donate/route.ts</code>.
        </p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus({ kind: 'idle' })}>
          Make another pledge
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <p className="sr-only" role="status" aria-live="polite">
        {errorCount > 0
          ? `${errorCount} ${errorCount === 1 ? 'field needs' : 'fields need'} attention.`
          : status.kind === 'error'
            ? status.message
            : ''}
      </p>
      <fieldset className={styles.group}>
        <legend className="label">How often?</legend>
        <div className={styles.toggle} role="radiogroup" aria-label="Donation frequency">
          {frequencies.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={frequency === f}
              className={`${styles.toggleBtn} ${frequency === f ? styles.toggleActive : ''}`}
              onClick={() => setFrequency(f)}
            >
              {f === 'monthly' ? 'Monthly' : 'One-time'}
              {f === 'monthly' && <span className={styles.badge}>most impact</span>}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className="label">Amount (EUR)</legend>
        <div className={styles.amounts}>
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={!custom && amount === p}
              className={`${styles.amount} ${!custom && amount === p ? styles.amountActive : ''}`}
              onClick={() => {
                setAmount(p);
                setCustom('');
                setErrors((e) => ({ ...e, amount: '' }));
              }}
            >
              €{p}
            </button>
          ))}
        </div>
        <div className={styles.customRow}>
          <span className={styles.euro} aria-hidden="true">
            €
          </span>
          <input
            className={`${styles.customInput} input`}
            inputMode="decimal"
            type="number"
            min={3}
            max={50000}
            placeholder="Other amount"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            aria-label="Custom amount in euro"
          />
        </div>
        {errors.amount && <p className="error">{errors.amount}</p>}
        <p className={styles.impact}>
          {amountLabel(Number(effectiveAmount))}
        </p>
      </fieldset>

      <div className={styles.grid2}>
        <div className="form-row">
          <label className="label" htmlFor="donor-name">
            Name
          </label>
          <input
            id="donor-name"
            className="input"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="form-row">
          <label className="label" htmlFor="donor-email">
            Email
          </label>
          <input
            id="donor-email"
            className="input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
      </div>

      <div className="form-row">
        <label className="label" htmlFor="donor-message">
          Leave a note <span className={styles.optional}>(optional)</span>
        </label>
        <textarea
          id="donor-message"
          className="textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          placeholder="Dedicate this gift, or tell us why this matters to you."
        />
      </div>

      {status.kind === 'error' && (
        <p className="error" role="alert">
          {status.message}
        </p>
      )}

      <button type="submit" className={`btn btn--clay ${styles.submit}`} disabled={status.kind === 'loading'}>
        {status.kind === 'loading'
          ? 'Recording…'
          : `Pledge €${Number(effectiveAmount) || 0} ${frequency === 'monthly' ? 'per month' : 'once'}`}
      </button>

      <p className={styles.fineprint}>
        Demo checkout: no card details are collected and no money moves. Receipts and tax-deductible status
        are issued once registration is final.
      </p>
    </form>
  );
}

function amountLabel(value: number) {
  if (!Number.isFinite(value) || value < 3) return 'Every gift keeps a table warm.';
  const monthly = Math.round(value * 12);
  const closest = [...donors].reverse().find((d) => value >= d.amount);
  if (!closest) return 'Enough for a student’s first afternoon — and the snack.';
  return `That’s ${closest.label.toLowerCase()} — ${closest.body.toLowerCase()}${
    value >= 75 ? ` Over a year that’s €${monthly.toLocaleString('en-US')}.` : ''
  }`;
}
