'use client';

import { useCampers } from '@/lib/huks';
import { CamperFilters } from '@/types/camper';
import { useState } from 'react';
import css from './CatalogePage.module.css';
import CamperCard from '@/components/CamperCard/CamperCard';
import Filter from '@/components/Filter/Filter';

export default function CatalogePage() {
  const [filters, setFilters] = useState<CamperFilters>({});

  const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage } =
    useCampers(filters);

  const campers = data?.pages.flatMap(page => page.items ?? []) ?? [];

  if (isLoading) {
    return <p className={css.status}>Loading...</p>;
  }

  return (
    <section className={css.container}>
      <div className={css.sidebar}>
        <Filter filters={filters} setFilters={setFilters} />
      </div>
      <div className={css.content}>
        <ul className={css.item}>
          {campers.map(camper => (
            <CamperCard key={camper.id} camper={camper} />
          ))}
        </ul>

        {hasNextPage && (
          <button className={css.btn} onClick={() => fetchNextPage()}>
            {isFetchingNextPage ? 'Loading...' : 'Load More'}
          </button>
        )}
      </div>
    </section>
  );
}
