import { SectionHeading } from '@/components/common';
import { whyChooseUsItems } from '@/data';
import type { WhyChooseUsIcon } from '@/types';

const renderPillarIcon = (icon: WhyChooseUsIcon) => {
  switch (icon) {
    case 'engineering':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      );
    case 'creative':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l2.2 6.2L20.5 11.5l-6.3 2.3L12 20l-2.2-6.2L3.5 11.5l6.3-2.3L12 3z" />
        </svg>
      );
    case 'human':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3" />
          <path d="M12 18v3" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
        </svg>
      );
    case 'partnership':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="8.5" cy="12" r="5" />
          <circle cx="15.5" cy="12" r="5" />
        </svg>
      );
  }
};

export const WhyChooseUsSection = () => (
  <section
    className="why-us-section"
    id="why-choose-us"
    aria-labelledby="why-choose-us-heading"
  >
    <div className="container">
      <SectionHeading
        id="why-choose-us-heading"
        kicker="(Why Choose Us)"
        title="Crafted for Lasting Edge"
        variant="solid"
      />
    </div>

    <div className="why-us-grid">
      {whyChooseUsItems.map((item) => (
        <article key={item.title} className="why-us-card" data-reveal>
          <div className="why-us-icon-box" aria-hidden="true">
            {renderPillarIcon(item.icon)}
          </div>

          <div className="why-us-card-body">
            <h3 className="why-us-card-title">{item.title}</h3>
            <p className="why-us-card-desc">{item.description}</p>
          </div>

          <div className="why-us-card-footer">
            <span className="why-us-footer-label">{item.eyebrow}</span>
            <span className="why-us-footer-value">{item.highlight}</span>
          </div>
        </article>
      ))}
    </div>
  </section>
);
