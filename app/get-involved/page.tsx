import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import VolunteerForm from '@/components/VolunteerForm';
import styles from './involved.module.css';

export const metadata: Metadata = {
  title: 'Get involved',
  description:
    'Volunteer as a tutor, mentor a student through exam season, or help in the kitchen. One hour a week changes what a child thinks is possible.',
};

const commitments = [
  {
    title: 'One hour, every week',
    body: 'Same slot, same student, for a full school year. We ask for a year because that is the shortest period in which trust actually forms.',
  },
  {
    title: 'Eight hours of training',
    body: 'Two evenings before you start, then a monthly group session. We teach the awkward parts: silence, setbacks, and what to do when a kid stops showing up.',
  },
  {
    title: 'A check and two references',
    body: 'Standard for anyone working with minors. It takes a week and it is non-negotiable.',
  },
];

const otherWays = [
  {
    title: 'Mentor a school-leaver',
    body: 'Bridges pairs students with an adult in their field of interest for four sessions across exam season. If you remember filling in a university form alone, you are qualified.',
    cta: 'Volunteer as a mentor',
  },
  {
    title: 'Cook a Family Table dinner',
    body: 'One Friday a month, feed 40 people. Our most oversubscribed volunteer shift, for obvious reasons.',
    cta: 'Join the kitchen',
  },
  {
    title: 'Give an hour behind the scenes',
    body: 'Translation, bookkeeping, grant-writing, or fixing the printer that has been broken since March. All useful.',
    cta: 'Offer a skill',
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <section className={styles.masthead}>
        <div className={`wrap ${styles.mastheadInner}`}>
          <div className={styles.mastheadCopy}>
            <Reveal as="p" className="eyebrow">
              Get involved
            </Reveal>
            <Reveal as="h1" className={`display ${styles.pageTitle}`} delay={0.06}>
              An hour a week is not a small thing.
            </Reveal>
            <Reveal as="p" className={styles.pageLede} delay={0.12}>
              To a child who has been let down by adults before, a volunteer who turns up on a wet Tuesday in
              November is not an hour a week. It is proof.
            </Reveal>
            <Reveal className={styles.jumpRow} delay={0.18}>
              <a href="#volunteer" className="btn btn--clay">
                Apply to tutor
              </a>
              <Link href="/donate" className="btn btn--ghost">
                Or give instead
              </Link>
            </Reveal>
          </div>
          <Reveal className={styles.mastheadImage} delay={0.14}>
            <Image
              src="/images/volunteers.jpg"
              alt="Three volunteers laughing while setting up a room for an afternoon session"
              width={1045}
              height={1506}
              priority
              sizes="(max-width: 900px) 90vw, 40vw"
              className={styles.photo}
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">What we ask</p>
            <h2 className="h2">Three things. All of them structural.</h2>
          </Reveal>
          <div className={styles.commitments}>
            {commitments.map((c, i) => (
              <Reveal key={c.title} className={styles.commitment} delay={i * 0.06}>
                <span className={styles.commitmentNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section section--tinted`}>
        <div className="wrap">
          <Reveal className={styles.sectionHead}>
            <p className="eyebrow">Other ways in</p>
            <h2 className="h2">Not everyone should be a tutor. That’s fine.</h2>
          </Reveal>
          <div className={styles.otherWays}>
            {otherWays.map((w, i) => (
              <Reveal key={w.title} className={styles.way} delay={i * 0.06}>
                <h3 className="h3">{w.title}</h3>
                <p>{w.body}</p>
                <a href="#volunteer" className="link-arrow">
                  {w.cta}
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="volunteer">
        <div className={`wrap ${styles.formGrid}`}>
          <div className={styles.formCopy}>
            <Reveal as="p" className="eyebrow">
              Apply
            </Reveal>
            <Reveal as="h2" className="h2" delay={0.05}>
              Tell us about yourself.
            </Reveal>
            <Reveal as="p" className={styles.formLede} delay={0.1}>
              No CV, no interview prep. A person reads every application and replies within five working days.
            </Reveal>
            <Reveal className={styles.formSteps} delay={0.14}>
              <ol>
                <li>
                  <span>1</span> Application (this form)
                </li>
                <li>
                  <span>2</span> A 20-minute call
                </li>
                <li>
                  <span>3</span> Two references + record check
                </li>
                <li>
                  <span>4</span> Training, then your first Tuesday
                </li>
              </ol>
            </Reveal>
            <Reveal className={styles.formNote} delay={0.18}>
              <p>
                Under 18? You can still help — we run a peer-tutoring scheme for students in years 12 and 13.
                Mention your age in the form.
              </p>
            </Reveal>
          </div>

          <Reveal className={styles.formCard} delay={0.1}>
            <VolunteerForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
