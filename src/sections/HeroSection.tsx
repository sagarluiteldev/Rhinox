import type { MouseEvent } from 'react';
import { Arrow } from '@/components/common';
import { heroAvatars, siteConfig } from '@/data';

export const HeroSection = () => {
  const handleViewWorks = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('works');
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero-section">
      <div className="container hero-content">
        <h1 className="hero-headline">
          We’re Building{' '}
          <span className="hero-insert hero-insert--1" aria-hidden="true">
            <img
              src={heroAvatars[0]}
              alt=""
              className="hero-insert-img"
              decoding="sync"
              fetchPriority="high"
            />
          </span>{' '}
          Products &amp; Brands Worth Talking{' '}
          <span className="hero-insert hero-insert--2" aria-hidden="true">
            <img
              src={heroAvatars[1]}
              alt=""
              className="hero-insert-img"
              decoding="sync"
              fetchPriority="high"
            />
          </span>{' '}
          About{' '}
          <span className="hero-insert hero-insert--3" aria-hidden="true">
            <img
              src={heroAvatars[2]}
              alt=""
              className="hero-insert-img"
              decoding="sync"
              fetchPriority="high"
            />
          </span>
        </h1>

        <p className="hero-subtitle">{siteConfig.description}</p>

        <div className="hero-cta-wrap">
          <a href="#works" className="btn-pill btn-pill--dark" onClick={handleViewWorks}>
            <span>View Works</span>
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
};
