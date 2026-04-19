'use client';

import Link from 'next/link';
import Logo from '../Logo/Logo';
import css from './Header.module.css';

const Header = () => {
  return (
    <header className={css.header}>
      <section className={css.inner}>
        <div className={css.logo}>
          <Logo />
        </div>
        <nav className={css.navi}>
          <ul className={css.nav}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/catalog">Catalog</Link>
            </li>
          </ul>
        </nav>
      </section>
    </header>
  );
};

export default Header;
