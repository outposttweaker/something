'use client';

import { useState } from 'react';
import styles from './VolunteerForm.module.css';

const roles = ['Tutor — Tuesday Table', 'Tutor — Homework Club', 'Mentor — Bridges', 'Kitchen — Family Table', 'Behind the scenes'];
const availability = ['Weekday afternoons', 'Weekday evenings', 'Weekends', 'Flexible'];

type Status = { kind: 'idle' } | { kind: 'loading' } | { kind: 'done' } | { kind: 'error'; message: string };

export default function VolunteerForm() {
  const [form, setForm] = useState({ name: '', email: '', role: roles[0], availability: availability[0], about: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'A valid email, please.';
    if (form.about.trim().length < 20) next.about = 'A sentence or two about why you want to help (at least 20 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === 'loading') return;
    if (!validate()) return;

    setStatus({ kind: 'loading' });
    try {
      const res = await fetch('/api/volunteer', {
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
        <h3 className="h3">Thank you, {form.name.split(' ')[0]}.</h3>
        <p>
          Your application is in. We read every one by hand — expect a reply within five working days, followed
          by a 20-minute call and a reference check.
        </p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus({ kind: 'idle' })}>
          Submit another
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
          <label className="label" htmlFor="vol-name">
            Your name
          </label>
          <input
            id="vol-name"
            className="input"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="form-row">
          <label className="label" htmlFor="vol-email">
            Email
          </label>
          <input
            id="vol-email"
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

      <div className={styles.grid2}>
        <div className="form-row">
          <label className="label" htmlFor="vol-role">
            Where would you like to help?
          </label>
          <select
            id="vol-role"
            className="select"
            value={form.role}
            onChange={(e) => update('role', e.target.value)}
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label className="label" htmlFor="vol-avail">
            When are you free?
          </label>
          <select
            id="vol-avail"
            className="select"
            value={form.availability}
            onChange={(e) => update('availability', e.target.value)}
          >
            {availability.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <label className="label" htmlFor="vol-about">
          Why this? Anything we should know?
        </label>
        <textarea
          id="vol-about"
          className="textarea"
          value={form.about}
          onChange={(e) => update('about', e.target.value)}
          maxLength={1000}
          placeholder="Your subject strengths, languages you speak, or the tutor who once did this for you."
          aria-invalid={!!errors.about}
        />
        {errors.about && <p className="error">{errors.about}</p>}
      </div>

      {status.kind === 'error' && (
        <p className="error" role="alert">
          {status.message}
        </p>
      )}

      <button type="submit" className="btn btn--clay" disabled={status.kind === 'loading'}>
        {status.kind === 'loading' ? 'Sending…' : 'Apply to volunteer'}
      </button>
      <p className={styles.note}>
        All tutors complete an interview, a criminal-record check, two references and eight hours of training
        before meeting a student.
      </p>
    </form>
  );
}
