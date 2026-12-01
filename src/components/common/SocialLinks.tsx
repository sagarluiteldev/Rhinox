import type { FC } from 'react';

interface SocialLinkItem {
  label: string;
  href: string;
  icon: 'x' | 'dribbble' | 'instagram';
}

const SOCIAL_ITEMS: SocialLinkItem[] = [
  { label: 'X (Twitter)', href: 'https://x.com', icon: 'x' },
  { label: 'Dribbble', href: 'https://dribbble.com', icon: 'dribbble' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
];

const renderIcon = (icon: SocialLinkItem['icon']) => {
  switch (icon) {
    case 'x':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'dribbble':
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M3.6 9.5c4.5 0 11.4-.6 16.5 4.2" />
          <path d="M8.5 3.1c3.4 4.5 5.8 9.9 6.6 17.7" />
          <path d="M19.8 6.4c-3.8 4.4-9.5 6.4-16.8 6.6" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
};

interface SocialLinksProps {
  className?: string;
}

/** Shared row of circular frosted social media icon links. */
export const SocialLinks: FC<SocialLinksProps> = ({ className = '' }) => (
  <div className={className}>
    {SOCIAL_ITEMS.map((item) => (
      <a
        key={item.icon}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="social-circle-link"
        aria-label={item.label}
      >
        {renderIcon(item.icon)}
      </a>
    ))}
  </div>
);
