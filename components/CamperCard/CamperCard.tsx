'use client';

import { Camper } from '@/types/camper';
import css from './CamperCard.module.css';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '../Icon/Icon';

interface CemperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CemperCardProps) {
  return (
    <article className={css.card}>
      <Image src={camper.coverImage} alt={camper.name} className={css.image} />
      <div className={css.information}>
        <div className={css.title}>
          <h3>{camper.name}</h3>
          <p className={css.price}>€{camper.price}</p>
        </div>
        <p className={css.ratingLoc}>
          ⭐ {camper.rating} ({camper.totalReviews} Reviews){' '}
          <Icon id="map" className={css.metaIcon} />
          {camper.location}
        </p>
        <p className={css.description}>
          {camper.name} camper — perfect for your trip...
        </p>

        <div className={css.tags}>
          <div className={css.tag}>
            <Icon id="gas-pump" className={css.tagIcon} />
            {camper.engine}
          </div>

          <div className={css.tag}>
            <Icon
              id={camper.transmission === 'automatic' ? 'automatic' : 'manual'}
              className={css.tagIcon}
            />
            {camper.transmission}
          </div>

          <div className={css.tag}>
            <Icon
              id={
                camper.form === 'panel_van'
                  ? 'van'
                  : camper.form === 'alcove'
                    ? 'van'
                    : camper.form === 'integrated'
                      ? 'van'
                      : 'van'
              }
              className={css.tagIcon}
            />
            {camper.form}
          </div>
        </div>
      </div>
      <Link href={`/catalog/${camper.id}`} target="_blank" className={css.btn}>
        Show more
      </Link>
    </article>
  );
}
