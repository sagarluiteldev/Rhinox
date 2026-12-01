import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { SectionHeading } from '@/components/common';
import { services } from '@/data';
import type { ServiceName } from '@/types';

const SERVICE_NAMES: ServiceName[] = ['Web Design', 'Brand Design', 'Logo Design'];

export const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState<ServiceName>('Web Design');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeService = services[activeTab];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % SERVICE_NAMES.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + SERVICE_NAMES.length) % SERVICE_NAMES.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = SERVICE_NAMES.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextName = SERVICE_NAMES[nextIndex];
      setActiveTab(nextName);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeIdx = SERVICE_NAMES.indexOf(activeTab);

  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <SectionHeading
          id="services-heading"
          kicker="(Services)"
          title="What we do"
          variant="solid"
          align="left"
        />

        <div className="services-tabs-bar" role="tablist" aria-label="Design Services">
          {SERVICE_NAMES.map((name, idx) => {
            const isSelected = activeTab === name;
            return (
              <button
                key={name}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`service-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="service-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                className={`service-tab-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveTab(name)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <span className="service-tab-dot" aria-hidden="true" />
                <span>{name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="service-tabpanel"
        role="tabpanel"
        aria-labelledby={`service-tab-${activeIdx}`}
        className="services-stage"
      >
        <div className="services-marquee-behind" aria-hidden="true">
          <div className="services-marquee-track">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={`${activeTab}-${i}`} className="services-marquee-word">
                {activeTab}
              </span>
            ))}
          </div>
        </div>

        <div className="services-mockup-card">
          <img
            src={activeService.image}
            alt={`${activeTab} preview`}
            className="services-mockup-img"
          />
        </div>

        <div className="services-details-block">
          <p className="services-summary">{activeService.copy}</p>
          <div className="services-deliverables">
            {activeService.details.map((tag) => (
              <span key={tag} className="service-tag-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="services-orange-strip" aria-hidden="true" />
    </section>
  );
};
