import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { programs } from '@/lib/content';
import styles from './programs.module.css';

export const metadata: Metadata = {
  title: 'Programs',
  description:
    'Four programs under one roof: the Tuesday Table, Homework Club, Bridges, and Family Table. Free, always, for ages 8 to 18.',
};

export default function ProgramsPage() {
  return (
    <>
      <section className={styles.masthead}>
        <div className={`wrap ${styles.mastheadInner}`}>
          <Reveal as="p" className="eyebrow">
            Programs
          </Reveal>
          <Reveal as="h1" className={`display ${styles.pageTitle}`} delay={0.06}>
            One building. Four ways in.
          </Reveal>
          <Reveal as="p" className={styles.pageLede} delay={0.12}>
            Everything we do is free, and nothing requires paperwork from a parent in crisis. Start wherever
            fits — most families end up using more than one.
          </Reveal>
          <Reveal className={styles.jumpRow} delay={0.18}>
            {programs.map((p) => (
              <a key={p.slug} href={`#${p.slug}`} className={styles.jump}>
                {p.name}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {programs.map((p, i) => (
        <section
          key={p.slug}
          id={p.slug}
          className={`section ${i % 2 === 1 ? 'section--tinted' : ''} ${styles.programSection}`}
        >
          <div className={`wrap ${styles.programRow} ${i % 2 === 1 ? styles.reversed : ''}`}>
            <Reveal className={styles.imageCol}>
              <Image
                src={p.image}
                alt={p.imageAlt}
                width={880}
                height={660}
                sizes="(max-width: 900px) 90vw, 46vw"
                className={styles.image}
              />
            </Reveal>
            <div className={styles.copyCol}>
              <Reveal className={styles.index} delay={0.04}>
                {String(i + 1).padStart(2, '0')} / {String(programs.length).padStart(2, '0')}
              </Reveal>
              <Reveal as="h2" className="h2" delay={0.06}>
                {p.name}
              </Reveal>
              <Reveal className={styles.metaRow} delay={0.1}>
                <span className="chip">{p.ages}</span>
                <span className="chip">{p.when}</span>
                <span className="chip">Free</span>
              </Reveal>
              <Reveal as="p" className="body-lg" delay={0.13}>
                {p.summary}
              </Reveal>
              <Reveal as="p" className={styles.detail} delay={0.17}>
                {p.detail}
              </Reveal>
              <Reveal className={styles.actions} delay={0.2}>
                <Link href="/contact" className="btn btn--sm">
                  Ask about a place
                </Link>
                <Link href="/get-involved" className="link-arrow">
                  Help run this
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className={styles.cta}>
        <div className={`wrap ${styles.ctaInner}`}>
          <Reveal>
            <h2 className="h2">Not sure where you fit?</h2>
            <p className={styles.ctaText}>
              Write to us with a sentence about your kid, your timetable, or your subject. We will point you at
              the right table.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/contact" className="btn btn--clay">
                Talk to a person
              </Link>
              <Link href="/get-involved" className="btn btn--ghost">
                Volunteer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
