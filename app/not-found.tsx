import Link from 'next/link';
import css from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={css.wrapper}>
      <h1>404 — Page not found </h1>
      <p>Unfortunately, the page you are looking for does not exist.</p>
      <Link href="/">Return to home page</Link>
    </main>
  );
}
