'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Logo() {
  return (
    <div>
      <Link href="/">
        <Image
          src="/logo.svg"
          alt="Travel Trucks logo"
          width={136}
          height={16}
        />
      </Link>
    </div>
  );
}
