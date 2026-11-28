'use client';

import { useState } from 'react';
import styles from './NewsletterForm.module.css';

type State = 'idle' | 'loading' | 'done' | 'error';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === 'loading') return;
    setState('loading');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'Something went wrong.');
      setState('done');
      setMessage(data?.message ?? 'You are on the list.');
      setEmail('');
    } catch (err) {
      setState('error');
      setMessage(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (state === 'done') {
    return (
      <p className={styles.done} role="status">
        <span aria-hidden="true">✓</span> {message}
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <div className={styles.row}>
        <input
          id="newsletter-email"
          className={styles.input}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={state === 'error' ? 'newsletter-error' : undefined}
        />
        <button type="submit" className={styles.submit} disabled={state === 'loading'}>
          {state === 'loading' ? 'Sending…' : 'Join'}
        </button>
      </div>
      {state === 'error' && (
        <p id="newsletter-error" className={styles.error} role="alert">
          {message}
        </p>
      )}
      <p className={styles.hint}>No spam. Unsubscribe any time.</p>
    </form>
  );
}
