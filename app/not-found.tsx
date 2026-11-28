import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className={styles.inner}>
        <p className="eyebrow">404 — page not found</p>
        <h1 className="display">This table is empty.</h1>
        <p className={styles.copy}>
          The page you were looking for has moved, or never existed. Either way, there is a warm room and a
          full one just down the hall.
        </p>
        <div className={styles.actions}>
          <Link href="/" className="btn btn--clay">
            Back to the start
          </Link>
          <Link href="/programs" className="btn btn--ghost">
            See the programs
          </Link>
        </div>
      </div>
    </section>
  );
}
