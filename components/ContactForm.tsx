'use client';

import { useState } from 'react';
import styles from './ContactForm.module.css';

const topics = ['I need tutoring for a child', 'I want to volunteer', 'Donations & partnerships', 'Press', 'Something else'];

type Status = { kind: 'idle' } | { kind: 'loading' } | { kind: 'done' } | { kind: 'error'; message: string };

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: topics[0], message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'A valid email, please.';
    if (form.message.trim().length < 10) next.message = 'Please write at least a sentence.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === 'loading') return;
    if (!validate()) return;

    setStatus({ kind: 'loading' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'Something went wrong.');
      setStatus({ kind: 'done' });
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  if (status.kind === 'done') {
    return (
      <div className={styles.done} role="status">
        <span className={styles.tick} aria-hidden="true">
          ✓
        </span>
        <h3 className="h3">Message received.</h3>
        <p>A real person will reply to {form.email} within two working days.</p>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => {
            setForm({ name: '', email: '', topic: topics[0], message: '' });
            setStatus({ kind: 'idle' });
          }}
        >
          Send another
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
      <div className={styles.grid2}>
        <div className="form-row">
          <label className="label" htmlFor="c-name">
            Name
          </label>
          <input
            id="c-name"
            className="input"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="form-row">
          <label className="label" htmlFor="c-email">
            Email
          </label>
          <input
            id="c-email"
            className="input"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
      </div>

      <div className="form-row">
        <label className="label" htmlFor="c-topic">
          What’s this about?
        </label>
        <select id="c-topic" className="select" value={form.topic} onChange={(e) => update('topic', e.target.value)}>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <label className="label" htmlFor="c-message">
          Message
        </label>
        <textarea
          id="c-message"
          className="textarea"
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          maxLength={2000}
          placeholder="A sentence is enough to start."
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="error">{errors.message}</p>}
      </div>

      {status.kind === 'error' && (
        <p className="error" role="alert">
          {status.message}
        </p>
      )}

      <button type="submit" className="btn btn--clay" disabled={status.kind === 'loading'}>
        {status.kind === 'loading' ? 'Sending…' : 'Send message'}
      </button>
      <p className={styles.note}>We never share your details. Replies come from a person, not a ticket robot.</p>
    </form>
  );
}
