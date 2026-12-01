import type { FC } from 'react';

interface TickerProps {
  items: readonly string[];
  variant: 'dark' | 'orange';
  reverse?: boolean;
  repeatCount?: number;
}

/** Seamless infinite ribbon marquee strip. */
export const Ticker: FC<TickerProps> = ({
  items,
  variant,
  reverse = false,
  repeatCount = 6,
}) => {
  const repeated = Array.from({ length: repeatCount }, () => items).flat();

  return (
    <div className={`ticker-strip ticker-strip--${variant}`} aria-hidden="true">
      <div
        className={`ticker-track ${
          reverse ? 'ticker-track--reverse' : 'ticker-track--forward'
        }`}
      >
        {repeated.map((label, idx) => (
          <span className="ticker-item" key={`${label}-${idx}`}>
            <span>{label}</span>
            <span className="ticker-sep" />
          </span>
        ))}
      </div>
    </div>
  );
};
