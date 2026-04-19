'use client';

import Image from 'next/image';
import css from './HeroBlock.module.css';
import Link from 'next/link';

export default function HeroBlock() {
  return (
    <section className={css.hero}>
      <div className={css.heroContainer}>
        <Image
          src="/hero.png"
          alt="Nature"
          fill
          priority
          className={css.heroImage}
        />
        <div className={css.heroOverlay} />
        <div className={css.heroContent}>
          <h1>Campers of your dreams</h1>
          <p>You can find everything you want in our catalog</p>
          <Link href="/catalog" className={css.homeBtn}>
            View Now
          </Link>
        </div>
      </div>
    </section>
  );
}
