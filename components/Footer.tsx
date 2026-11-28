import Link from 'next/link';
import { org } from '@/lib/content';
import NewsletterForm from './NewsletterForm';
import styles from './Footer.module.css';

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/programs', label: 'Programs' },
      { href: '/get-involved', label: 'Get involved' },
      { href: '/donate', label: 'Donate' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/contact', label: 'Contact' },
      { href: '/about#faq', label: 'FAQ' },
      { href: '/about#numbers', label: 'Our numbers' },
      { href: '/get-involved#volunteer', label: 'Become a tutor' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <p className={styles.brand}>{org.name}</p>
            <p className={styles.mission}>
              Free after-school tutoring and long-term mentorship for kids who could use a steady hand.
            </p>
            <address className={styles.address}>
              {org.address}
              <br />
              <a href={`mailto:${org.email}`}>{org.email}</a>
              <br />
              <a href={`tel:${org.phone.replace(/\s/g, '')}`}>{org.phone}</a>
            </address>
          </div>

          <div className={styles.linkCols}>
            {columns.map((col) => (
              <nav key={col.title} className={styles.col} aria-label={col.title}>
                <p className={styles.colTitle}>{col.title}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className={styles.newsletter}>
            <p className={styles.colTitle}>Letters from the table</p>
            <p className={styles.newsletterCopy}>
              A short note every couple of months: what we learned, what went sideways, what we need.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <hr className={styles.rule} />

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {org.name}. {org.regNumber}
          </p>
          <p className={styles.finePrint}>
            Built with care. Demo site — forms store data locally, no payments are processed.
          </p>
          <p className={styles.madeIn}>
            Made in {org.city}, {org.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
