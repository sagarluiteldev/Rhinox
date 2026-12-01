import type { FC, ReactNode } from 'react';

interface SubpageHeroProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  titleVariant?: 'standard' | 'ghost';
  children?: ReactNode;
}

/** Rounded #f0f0f0 bottom-curved hero tray shared across subpages. */
export const SubpageHero: FC<SubpageHeroProps> = ({
  kicker,
  title,
  subtitle,
  titleVariant = 'standard',
  children,
}) => (
  <section className="subpage-hero-tray">
    <div className="container subpage-hero-inner">
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <h1
        className={
          titleVariant === 'ghost' ? 'section-title-ghost' : 'subpage-hero-title'
        }
      >
        {title}
      </h1>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      {children}
    </div>
  </section>
);
