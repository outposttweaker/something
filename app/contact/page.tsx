import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { org } from '@/lib/content';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Write to us, visit the room, or call. A person answers — usually within two working days.',
};

const details = [
  {
    label: 'Email',
    value: org.email,
    href: `mailto:${org.email}`,
    note: 'Best for referrals, volunteering and everything else.',
  },
  {
    label: 'Phone',
    value: org.phone,
    href: `tel:${org.phone.replace(/\s/g, '')}`,
    note: `${org.hours}. A person, not a menu.`,
  },
  {
    label: 'Visit',
    value: org.address,
    href: 'https://maps.google.com/?q=Lacplesa+iela+12+Riga',
    note: 'Ring the bell marked Hearthlight. There is a ramp and a lift.',
  },
];

export default function ContactPage() {
  return (
    <>
      <section className={styles.masthead}>
        <div className={`wrap ${styles.mastheadInner}`}>
          <div className={styles.copyCol}>
            <Reveal as="p" className="eyebrow">
              Contact
            </Reveal>
            <Reveal as="h1" className={`display ${styles.pageTitle}`} delay={0.06}>
              Come in. The kettle’s on.
            </Reveal>
            <Reveal as="p" className={styles.pageLede} delay={0.12}>
              Referrals, questions, offers of help, or a note to say the site is broken — all go to the same
              inbox, and a real person reads it.
            </Reveal>

            <Reveal className={styles.details} delay={0.16}>
              {details.map((d) => (
                <div key={d.label} className={styles.detail}>
                  <p className={styles.detailLabel}>{d.label}</p>
                  <a href={d.href} className={styles.detailValue} target={d.label === 'Visit' ? '_blank' : undefined} rel={d.label === 'Visit' ? 'noreferrer' : undefined}>
                    {d.value}
                  </a>
                  <p className={styles.detailNote}>{d.note}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className={styles.hours} delay={0.2}>
              <p className={styles.hoursLabel}>Opening hours</p>
              <p className={styles.hoursValue}>{org.hours}</p>
              <p className={styles.hoursNote}>
                Family Table is the first Friday of each month, 18:00. Everyone welcome, no booking needed.
              </p>
            </Reveal>
          </div>

          <Reveal className={styles.formCard} delay={0.1}>
            <h2 className={styles.formTitle}>Send a message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={`wrap ${styles.mapWrap}`}>
          <Reveal className={styles.mapCard}>
            <div className={styles.mapArt} aria-hidden="true">
              <svg viewBox="0 0 800 300" className={styles.mapSvg} preserveAspectRatio="xMidYMid slice">
                <rect width="800" height="300" fill="#f4ebdd" />
                <g stroke="rgba(36,31,26,0.09)" strokeWidth="10">
                  <path d="M-20 90 H820" />
                  <path d="M-20 210 H820" />
                  <path d="M120 -20 V320" />
                  <path d="M380 -20 V320" />
                  <path d="M640 -20 V320" />
                </g>
                <g stroke="rgba(36,31,26,0.06)" strokeWidth="4">
                  <path d="M0 150 H800" />
                  <path d="M250 0 V300" />
                  <path d="M520 0 V300" />
                  <path d="M720 0 V300" />
                </g>
                <path d="M-20 260 Q200 230 380 250 T820 235" stroke="rgba(92,114,98,0.3)" strokeWidth="16" fill="none" />
                <g>
                  <circle cx="380" cy="150" r="9" fill="#c0502f" />
                  <circle cx="380" cy="150" r="20" fill="rgba(192,80,47,0.18)" />
                </g>
              </svg>
              <span className={styles.mapPin}>Hearthlight</span>
            </div>
            <div className={styles.mapInfo}>
              <p className={styles.mapLabel}>The room</p>
              <p className={styles.mapAddress}>{org.address}</p>
              <p className={styles.mapNote}>
                Tram 11 to Lāčplēša iela, or 8 minutes on foot from the central market. Bikes can be left in
                the courtyard.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
