'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { org } from '@/lib/content';
import styles from './Nav.module.css';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/get-involved', label: 'Get involved' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <nav className={styles.inner} aria-label="Main">
          <Link href="/" className={styles.brand} aria-label={`${org.name} home`}>
            <span className={styles.flame} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path
                  d="M12 3c1.2 2.6.2 3.9-.9 5.2-1.3 1.6-2.6 3.2-2.6 5.4a5.5 5.5 0 0 0 11 0c0-1.4-.5-2.5-1.2-3.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path d="M12 21a3.2 3.2 0 0 1-3.2-3.2c0-1.9 1.9-2.9 3.2-5.3 1.3 2.4 3.2 3.4 3.2 5.3A3.2 3.2 0 0 1 12 21Z" fill="currentColor" />
              </svg>
            </span>
            <span className={styles.wordmark}>{org.name}</span>
          </Link>

          <div className={styles.links}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.link} ${pathname === l.href ? styles.active : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="/donate" className="btn btn--clay btn--sm">
              Donate
            </Link>
            <button
              type="button"
              className={styles.burger}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={open ? styles.bar1 : ''} />
              <span className={open ? styles.bar2 : ''} />
            </button>
          </div>
        </nav>
      </header>

      <div id="mobile-menu" className={`${styles.sheet} ${open ? styles.sheetOpen : ''}`} hidden={!open}>
        <div className={styles.sheetInner}>
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.sheetLink}
              style={{ transitionDelay: open ? `${0.05 + i * 0.045}s` : '0s' }}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/donate" className="btn btn--clay" style={{ marginTop: '1.25rem' }}>
            Donate
          </Link>
          <a href={`mailto:${org.email}`} className={styles.sheetMail}>
            {org.email}
          </a>
        </div>
      </div>
    </>
  );
}
