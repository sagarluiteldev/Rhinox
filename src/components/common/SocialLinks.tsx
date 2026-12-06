import type { FC } from 'react';
import { socialLinks } from '@/data';

type SocialIcon = (typeof socialLinks)[number]['icon'];

const renderIcon = (icon: SocialIcon) => {
  switch (icon) {
    case 'facebook':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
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
    case 'threads':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.513-2.259 4.477-2.259h.044c3.193.02 5.09 2.005 5.266 5.49.11.045.22.092.327.143 1.322.617 2.275 1.547 2.755 2.69.726 1.727.78 4.432-1.466 6.625-1.85 1.81-4.088 2.615-7.246 2.636zm.697-11.055c-.226 0-.452.007-.678.021-1.726.1-2.71.883-2.648 1.989.06 1.068 1.193 1.815 2.752 1.73 1.662-.09 2.785-1.08 2.948-2.987-.737-.5-1.563-.753-2.374-.753z" />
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
    {socialLinks.map((item) => (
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
