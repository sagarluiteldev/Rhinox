import type { FC } from 'react';

interface ArrowProps {
  className?: string;
  direction?: 'right' | 'left';
}

/** Decorative directional arrow icon for buttons and controls. */
export const Arrow: FC<ArrowProps> = ({ className = '', direction = 'right' }) => (
  <span className={`arrow-icon ${className}`.trim()} aria-hidden="true">
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);
