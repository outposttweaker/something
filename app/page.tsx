import Link from 'next/link';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import { org, programs, stats, testimonials, partners, donors } from '@/lib/content';
import styles from './home.module.css';

const steps = [
  {
    n: '01',
    title: 'A teacher or parent reaches out',
    body: 'School social workers, doctors and families refer a child. No forms with forty fields, no fee, no diagnosis required.',
  },
  {
    n: '02',
    title: 'We find the right person',
    body: 'We match on temperament and timetable, not just subject. Then we ask both sides to commit to one hour a week for a year.',
  },
  {
    n: '03',
    title: 'Everyone keeps showing up',
    body: 'Same table, same window, every week. A staff member checks in monthly, and we stay until the family says they are done.',
  },
];

export default function Home() {
  return (
    <>
      {/* ── hero ───────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Reveal as="p" className="eyebrow">
              A learning charity in {org.city}
            </Reveal>
            <Reveal as="h1" className={`display ${styles.headline}`} delay={0.06}>
              Every kid deserves someone who{' '}
              <span className={styles.keepsShowingUp}>
                keeps showing up
                <svg className={styles.underline} viewBox="0 0 300 18" fill="none" aria-hidden="true" preserveAspectRatio="none">
                  <path
                    d="M3 13.5C58 6.5 121 3.5 186 5.5c41 1.4 76 4.6 111 7.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </Reveal>
            <Reveal as="p" className={styles.sub} delay={0.12}>
              Free after-school tutoring and long-term mentorship. One student, one trained volunteer, one
              afternoon a week — for as long as it takes.
            </Reveal>
            <Reveal className={styles.ctaRow} delay={0.18}>
              <Link href="/donate" className="btn btn--clay">
                Donate monthly
              </Link>
              <Link href="/get-involved" className="btn btn--ghost">
                Become a tutor
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </Reveal>
            <Reveal className={styles.proof} delay={0.24}>
              <div className={styles.avatars} aria-hidden="true">
                <span style={{ backgroundImage: 'url(/images/avatar-1.jpg)' }} />
                <span style={{ backgroundImage: 'url(/images/avatar-2.jpg)' }} />
                <span style={{ backgroundImage: 'url(/images/avatar-3.jpg)' }} />
              </div>
              <p>
                <strong>312 students</strong> matched since we opened. <strong>61 tutors</strong> on the roster.
              </p>
            </Reveal>
          </div>

          <div className={styles.heroMedia}>
            <Reveal className={styles.photoFrame} delay={0.1}>
              <Image
                src="/images/hero.jpg"
                alt="A volunteer tutor and a student reading together at a wooden table by a window"
                width={1024}
                height={1536}
                priority
                sizes="(max-width: 900px) 90vw, 44vw"
                className={styles.heroPhoto}
              />
            </Reveal>
            <Reveal className={styles.floatCard} delay={0.3}>
              <p className={styles.floatLabel}>Tuesday, 16:04</p>
              <p className={styles.floatText}>
                “I got the whole page right. Can we do the next one?”
              </p>
              <p className={styles.floatMeta}>— Artūrs, 9, week 14 with his tutor</p>
            </Reveal>
            <Reveal className={styles.badgeCard} delay={0.42}>
              <span className={styles.badgeNum}>94%</span>
              <span className={styles.badgeLabel}>
                of students feel
                <br />
                more confident
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── partner marquee ─────────────────────────────────── */}
      <div className={styles.marqueeWrap} aria-label="Some of our partners">
        <div className={styles.marquee}>
          <div className={styles.marqueeTrack}>
            {[...partners, ...partners].map((p, i) => (
              <span key={p + i} className={styles.marqueeItem}>
                {p}
                <span className={styles.dot} aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── manifesto ───────────────────────────────────────── */}
      <section className="section">
        <div className={`wrap ${styles.split}`}>
          <Reveal className={styles.splitLeft}>
            <p className="eyebrow">The idea</p>
            <h2 className={`h2 ${styles.manifesto}`}>
              Tutoring is easy to start and hard to keep. We’re built for the{' '}
              <em className="italic-accent">second</em> part.
            </h2>
          </Reveal>
          <Reveal className={styles.splitRight} delay={0.08}>
            <p className="body-lg">
              A child who is falling behind rarely needs a brilliant stranger for six weeks. They need an
              adult who is still there in February, when the novelty is gone and the homework is still hard.
            </p>
            <p className={styles.smallBody}>
              So we measure the boring things: how many weeks a tutor actually showed up, how many students
              stayed past the first term, how many families felt like they had someone to call. The results
              follow from that, slowly, the way most real things do.
            </p>
            <Link href="/about" className="link-arrow">
              Read how we work
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── how it works ────────────────────────────────────── */}
      <section className={`section section--tinted ${styles.stepsSection}`} id="how-it-works">
        <div className="wrap">
          <Reveal className={styles.stepsHead}>
            <p className="eyebrow">How it works</p>
            <h2 className="h2">Three moving parts. None of them complicated.</h2>
          </Reveal>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <Reveal key={s.n} className={styles.step} delay={i * 0.08}>
                <span className={styles.stepNum}>{s.n}</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── programs ────────────────────────────────────────── */}
      <section className="section" id="programs">
        <div className={`wrap ${styles.programsHead}`}>
          <Reveal>
            <p className="eyebrow">Programs</p>
            <h2 className="h2">Four tables, one building.</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <Link href="/programs" className="link-arrow">
              All programs
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>
        </div>

        <div className={`wrap ${styles.programGrid}`}>
          {programs.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link href={`/programs#${p.slug}`} className={styles.programCard}>
                <div className={styles.programImageWrap}>
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    width={1448}
                    height={1086}
                    sizes="(max-width: 700px) 90vw, 40vw"
                    className={styles.programImage}
                  />
                  <span className={styles.programAges}>{p.ages}</span>
                </div>
                <div className={styles.programBody}>
                  <h3 className="h3">{p.name}</h3>
                  <p>{p.summary}</p>
                  <span className={styles.programMeta}>{p.when}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── numbers ─────────────────────────────────────────── */}
      <section className={styles.numbers} id="numbers">
        <div className="wrap">
          <Reveal className={styles.numbersHead}>
            <p className="eyebrow" style={{ color: 'var(--marigold)' }}>
              Our numbers
            </p>
            <h2 className="h2" style={{ color: 'var(--cream)' }}>
              Honest numbers, published twice a year.
            </h2>
          </Reveal>
          <div className={styles.statsGrid}>
            {stats.map((s, i) => (
              <Reveal key={s.label} className={styles.stat} delay={i * 0.07}>
                <p className={styles.statValue}>
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className={styles.statLabel}>{s.label}</p>
                <p className={styles.statNote}>{s.note}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className={styles.numbersFoot} delay={0.2}>
            <p>
              Sample figures for this demo site. In production these should pull from your case-management
              export, with the reporting period printed next to them.
            </p>
            <Link href="/about#numbers" className={styles.numbersLink}>
              How we measure
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── testimonials ────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal className={styles.quoteHead}>
            <p className="eyebrow">From the table</p>
            <h2 className="h2">Three people, three chairs.</h2>
          </Reveal>
          <div className={styles.quotes}>
            {testimonials.map((t, i) => (
              <Reveal key={t.name} className={styles.quote} delay={i * 0.08}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                <blockquote>{t.quote}</blockquote>
                <p className={styles.quoteBy}>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── donate band ─────────────────────────────────────── */}
      <section className={`section ${styles.donateBandWrap}`}>
        <div className="wrap">
          <Reveal className={styles.donateBand}>
            <div className={styles.donateCopy}>
              <p className="eyebrow">Give</p>
              <h2 className={`h2 ${styles.donateH2}`}>
                €35 a month keeps one match going.
              </h2>
              <p className={styles.donateText}>
                Recurring gifts are the least glamorous and most useful thing you can do for us. They let us
                promise a tutor and a family that we will still be here next term.
              </p>
              <div className={styles.donateActions}>
                <Link href="/donate" className="btn btn--clay">
                  Set up a monthly gift
                </Link>
                <Link href="/get-involved" className="link-arrow">
                  Or volunteer instead
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
            <ul className={styles.donateTiers}>
              {donors.map((d) => (
                <li key={d.amount}>
                  <span className={styles.tierAmount}>€{d.amount}</span>
                  <span className={styles.tierLabel}>{d.label}</span>
                  <span className={styles.tierBody}>{d.body}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
