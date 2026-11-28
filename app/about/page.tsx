import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import { org, values, money, stats, faqs } from '@/lib/content';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Who we are, how we work, and the numbers we publish twice a year — including the months that went the wrong way.',
};

const timeline = [
  {
    year: '2026',
    title: 'Two tables, one borrowed room',
    body: 'We start with eight students, six volunteers, and a room in a Rīga community centre lent to us on Tuesday afternoons.',
  },
  {
    year: '2027',
    title: 'Homework Club opens',
    body: 'Parents kept asking if siblings could come. We add drop-in hours and a paid staff member to keep the room open four afternoons a week.',
  },
  {
    year: '2028',
    title: 'Bridges, and our first graduates',
    body: 'The students from that first Tuesday are old enough for exam prep. We launch Bridges and hire a part-time university advisor.',
  },
  {
    year: '2030',
    title: 'Three buildings, still 40 a year',
    body: 'We grow into Kuldīga and Daugavpils — but deliberately, keeping the intake capped so every match stays a relationship, not a case file.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className={styles.masthead}>
        <div className={`wrap ${styles.mastheadInner}`}>
          <Reveal as="p" className="eyebrow">
            About {org.name}
          </Reveal>
          <Reveal as="h1" className={`display ${styles.pageTitle}`} delay={0.06}>
            We started because someone finally{' '}
            <span className="italic-accent">stayed</span>.
          </Reveal>
          <Reveal as="p" className={styles.pageLede} delay={0.12}>
            {org.name} exists for the students that programmes tend to lose — the ones who are not in crisis
            enough to get emergency help, and not confident enough to ask for it. We built the thing we wished
            had existed for us.
          </Reveal>
        </div>
      </section>

      {/* story */}
      <section className={`section section--tight ${styles.story}`}>
        <div className={`wrap ${styles.storyGrid}`}>
          <Reveal className={styles.storyImage}>
            <Image
              src="/images/story.jpg"
              alt="Volunteers setting up tables in a community room before an afternoon session"
              width={1122}
              height={1402}
              sizes="(max-width: 900px) 90vw, 40vw"
              className={styles.storyPhoto}
            />
            <p className={styles.imageCaption}>
              Our room, a Tuesday morning, before anyone arrives.
            </p>
          </Reveal>

          <div className={styles.storyCopy}>
            <Reveal>
              <h2 className="h2">Tutoring was never the hard part.</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="body-lg">
                Our founder spent four years volunteering with a well-run mentoring charity. The training was
                excellent, the curriculum was solid, and the students still disappeared — because every
                September the programme reset, volunteers were reshuffled, and the kids had to start over with
                a new adult who did not know their name yet.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                {org.name} is a reaction to that. We fixed the two structural things we could control: the
                length of the relationship, and the number of people who can walk out of a child&apos;s life
                without explanation. Tutors commit for a school year and get matched again the following one,
                by preference. Students stay as long as they need.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                We are small on purpose. We publish our retention rate next to our results, because a
                programme that only reports the students who stayed is lying to you a little bit.
              </p>
            </Reveal>
            <Reveal className={styles.pullQuote} delay={0.2}>
              <blockquote>
                “The kids who need this most are the ones least likely to ask for it. So we made asking
                small: one hour, one table, one person who remembers you.”
              </blockquote>
              <p className={styles.pullBy}>
                <strong>Marta Ozola</strong>
                <span>Founder & director</span>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* values */}
      <section className={`section section--tinted`}>
        <div className="wrap">
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">What we believe</p>
            <h2 className="h2">Four opinions we are willing to be held to.</h2>
          </Reveal>
          <div className={styles.values}>
            {values.map((v, i) => (
              <Reveal key={v.title} className={styles.value} delay={i * 0.06}>
                <span className={styles.valueNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{v.title}</h3>
                <p>{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* numbers */}
      <section className="section" id="numbers">
        <div className="wrap">
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">Our numbers</p>
            <h2 className="h2">Published twice a year, wins and losses both.</h2>
            <p className={styles.headNote}>
              Reporting period: September 2026 – June 2027. Sample figures for this demo.
            </p>
          </Reveal>

          <div className={styles.bigStats}>
            {stats.map((s, i) => (
              <Reveal key={s.label} className={styles.bigStat} delay={i * 0.06}>
                <p className={styles.bigStatValue}>
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className={styles.bigStatLabel}>{s.label}</p>
                <p className={styles.bigStatNote}>{s.note}</p>
              </Reveal>
            ))}
          </div>

          <div className={styles.moneyGrid}>
            <Reveal className={styles.moneyCard}>
              <h3 className="h3">Where the money goes</h3>
              <ul className={styles.moneyList}>
                {money.map((m) => (
                  <li key={m.label}>
                    <div className={styles.moneyTop}>
                      <span>{m.label}</span>
                      <span className={styles.moneyPct}>{m.pct}%</span>
                    </div>
                    <div className={styles.moneyBar} role="presentation">
                      <span style={{ width: `${m.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className={styles.moneyNote}>
                For every €100 donated, €78 goes straight to tutoring and mentoring hours. Our full accounts
                are published annually.
              </p>
            </Reveal>

            <Reveal className={styles.moneyCard} delay={0.08}>
              <h3 className="h3">Timeline</h3>
              <ol className={styles.timeline}>
                {timeline.map((t) => (
                  <li key={t.year}>
                    <span className={styles.tlYear}>{t.year}</span>
                    <div>
                      <p className={styles.tlTitle}>{t.title}</p>
                      <p className={styles.tlBody}>{t.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className={`section section--tinted`} id="faq">
        <div className={`wrap ${styles.faqGrid}`}>
          <Reveal className={styles.faqHead}>
            <p className="eyebrow">Questions</p>
            <h2 className="h2">The things people ask before they trust us.</h2>
            <p className={styles.faqHeadNote}>
              Something missing? <Link href="/contact" className={styles.inlineLink}>Write to us</Link> — a
              person answers, usually within two days.
            </p>
          </Reveal>

          <div className={styles.faqList}>
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className={styles.faq} name="faq">
                  <summary>
                    <span>{f.q}</span>
                    <span className={styles.faqIcon} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.cta}`}>
        <div className={`wrap ${styles.ctaInner}`}>
          <Reveal>
            <h2 className="h2">However you show up, show up on a Tuesday.</h2>
            <p className={styles.ctaText}>
              Give an hour a week, give €35 a month, or give us your afternoon. All of it goes to the same
              table.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/donate" className="btn btn--clay">
                Donate
              </Link>
              <Link href="/get-involved" className="btn btn--ghost">
                Get involved
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
