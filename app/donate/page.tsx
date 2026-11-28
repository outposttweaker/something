import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import DonationForm from '@/components/DonationForm';
import { donors, money, org } from '@/lib/content';
import styles from './donate.module.css';

export const metadata: Metadata = {
  title: 'Donate',
  description:
    '€35 a month keeps one student and one tutor matched for a year. Recurring gifts are the most useful thing you can give us.',
};

const assurance = [
  { title: '78% to the table', body: 'Most of every euro pays for tutoring and mentoring hours, not overhead.' },
  { title: 'Cancel in one click', body: 'Monthly gifts can be paused or cancelled from the receipt email. No phone call.' },
  { title: 'Receipts, always', body: 'An itemised receipt for every gift, and a yearly summary for your tax return.' },
];

export default function DonatePage() {
  return (
    <>
      <section className={styles.masthead}>
        <div className={`wrap ${styles.mastheadInner}`}>
          <div className={styles.copyCol}>
            <Reveal as="p" className="eyebrow">
              Donate
            </Reveal>
            <Reveal as="h1" className={`display ${styles.pageTitle}`} delay={0.06}>
              Fund a Tuesday afternoon.
            </Reveal>
            <Reveal as="p" className={styles.pageLede} delay={0.12}>
              Not a campaign, not a one-off push — a regular gift that lets us promise a child and a tutor that
              we will still be here in February.
            </Reveal>
            <Reveal className={styles.tiers} delay={0.16}>
              {donors.map((d) => (
                <div key={d.amount} className={styles.tier}>
                  <div className={styles.tierHead}>
                    <span className={styles.tierAmount}>€{d.amount}</span>
                    <span className={styles.tierLabel}>{d.label}</span>
                  </div>
                  <p>{d.body}</p>
                </div>
              ))}
            </Reveal>
            <Reveal className={styles.trustRow} delay={0.2}>
              <p>
                Prefer a bank transfer or want to give from a company?{' '}
                <Link href="/contact" className={styles.inlineLink}>
                  Get in touch
                </Link>{' '}
                — {org.email}
              </p>
            </Reveal>
          </div>

          <Reveal className={styles.formCard} delay={0.1}>
            <div className={styles.formHead}>
              <p className={styles.formEyebrow}>Secure giving</p>
              <h2 className={styles.formTitle}>Choose your gift</h2>
            </div>
            <DonationForm />
          </Reveal>
        </div>
      </section>

      <section className={`section section--tight ${styles.assuranceSection}`}>
        <div className="wrap">
          <div className={styles.assurance}>
            {assurance.map((a, i) => (
              <Reveal key={a.title} className={styles.assuranceItem} delay={i * 0.06}>
                <span className={styles.check} aria-hidden="true">
                  ✓
                </span>
                <div>
                  <p className={styles.assuranceTitle}>{a.title}</p>
                  <p className={styles.assuranceBody}>{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`wrap ${styles.whereGrid}`}>
          <Reveal className={styles.whereCopy}>
            <p className="eyebrow">Where it goes</p>
            <h2 className="h2">No mystery line items.</h2>
            <p className={styles.whereText}>
              For every €100 you give, €78 pays for tutoring and mentoring hours and €14 trains the volunteers
              who deliver them. The remaining €8 keeps the lights on, the books balanced, and the printer
              stubbornly broken.
            </p>
            <p className={styles.whereText}>
              Our full annual accounts — including salaries — are published as a PDF every spring. If
              something in them does not add up, you are welcome to ask.
            </p>
            <Link href="/about#numbers" className="link-arrow">
              See our published numbers
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>

          <Reveal className={styles.donutCard} delay={0.08}>
            <div className={styles.donut} aria-hidden="true">
              <div className={styles.donutCenter}>
                <span className={styles.donutBig}>€78</span>
                <span className={styles.donutSmall}>of every €100</span>
                <span className={styles.donutSmall}>reaches the table</span>
              </div>
            </div>
            <ul className={styles.legend}>
              {money.map((m, i) => (
                <li key={m.label}>
                  <span className={styles.swatch} data-i={i} aria-hidden="true" />
                  <span>{m.label}</span>
                  <span className={styles.legendPct}>{m.pct}%</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className={styles.closing}>
        <div className={`wrap ${styles.closingInner}`}>
          <Reveal>
            <h2 className="h2">Can’t give money? Give an hour.</h2>
            <p className={styles.closingText}>
              We need tutors more than almost anything else. If money is tight, your Tuesday afternoons are
              just as valuable.
            </p>
            <div className={styles.closingButtons}>
              <Link href="/get-involved" className="btn btn--clay">
                Become a tutor
              </Link>
              <Link href="/programs" className="btn btn--ghost">
                See the programs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
