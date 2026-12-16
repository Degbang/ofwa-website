import React, { useState } from 'react';
import { Lightbox } from '../../components/Lightbox/Lightbox';
import { galleryGroups } from '../../data/gallery';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './Gallery.module.css';

const Gallery: React.FC = () => {
  usePageTitle('Gallery');

  const [group, setGroup] = useState(galleryGroups[0]);
  const [openIdx, setOpenIdx] = useState(-1);

  const count = group.photos.length;
  const images = group.photos.map((photo) => ({
    full: photo.src,
    alt: photo.caption,
    link: photo.post && `/blog/${photo.post}`,
  }));

  return (
    <div className={`${styles.page} snap-frame`}>
      <Lightbox
        images={images}
        currentIndex={openIdx}
        onClose={() => setOpenIdx(-1)}
        onPrev={() => setOpenIdx((i) => (i - 1 + count) % count)}
        onNext={() => setOpenIdx((i) => (i + 1) % count)}
      />

      <div className={['container', styles.inner].join(' ')}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Our Work in Pictures</h1>
            <p className={styles.sub}>OFWA in schools, workshops and events since 2018.</p>
          </div>
          <div className={styles.filters} role="group" aria-label="Choose photos">
            {galleryGroups.map((g) => (
              <button
                key={g.label}
                type="button"
                className={[styles.filter, g === group ? styles.filterActive : ''].join(' ')}
                aria-pressed={g === group}
                onClick={() => setGroup(g)}
              >
                {g.label}
              </button>
            ))}
          </div>
        </header>

        <ul className={styles.grid}>
          {group.photos.map((photo, i) => (
            <li key={photo.src} className={styles.cell}>
              <button
                type="button"
                className={styles.photo}
                onClick={() => setOpenIdx(i)}
                aria-label={`View larger: ${photo.caption}`}
              >
                <img src={photo.src} alt="" style={{ objectPosition: photo.focus }} />
                <span className={styles.caption}>{photo.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Gallery;
