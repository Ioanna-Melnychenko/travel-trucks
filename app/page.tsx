import type { Metadata } from 'next';
import HeroBlock from '@/components/HeroBlock/HeroBlock';


export const metadata: Metadata = {
  title: 'Home',
  description: 'Campers of your dreams',
  openGraph: {
    title: 'Travel Trucks is a camper rental platform',
    description: 'Rent and relax with pleasure!',
  },
};

export default function HomePage() {
  return (
    <main>
      <HeroBlock />
    </main>
  );
}
