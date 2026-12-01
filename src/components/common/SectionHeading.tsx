import type { FC } from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  variant?: 'solid' | 'ghost';
  align?: 'center' | 'left';
  id?: string;
}

/** Shared kicker + display headline block supporting solid or giant ghost display style. */
export const SectionHeading: FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  variant = 'solid',
  align = 'center',
  id,
}) => {
  const alignClass =
    align === 'left' ? 'section-header-block--left' : 'section-header-block--center';

  return (
    <div className={`section-header-block ${alignClass}`}>
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <h2
        id={id}
        className={variant === 'ghost' ? 'section-title-ghost' : 'section-title-solid'}
      >
        {title}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
};
