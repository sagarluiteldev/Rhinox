import { Arrow, SubpageHero } from '@/components/common';
import { servicePageCopy, services } from '@/data';
import { ContactSection, FaqSection, WhyChooseUsSection } from '@/sections';
import type { ServiceName } from '@/types';
import { Link } from '@/utils';

const SERVICE_LIST: ServiceName[] = ['Web Design', 'Brand Design', 'Logo Design'];

export const ServicesPage = () => (
  <>
    <SubpageHero
      kicker="(Services)"
      title="What We Do"
      subtitle="Focused creative services designed to take startups from rough vision to standout digital presence."
    />

    <section className="services-breakdown-section" aria-label="Service Offerings">
      <div className="container services-breakdown-list">
        {SERVICE_LIST.map((name) => {
          const service = services[name];
          return (
            <article key={name} className="service-breakdown-card" data-reveal>
              <div className="service-breakdown-media">
                <img
                  src={service.image}
                  alt={`${name} preview`}
                  className="services-mockup-img"
                  loading="lazy"
                />
              </div>

              <div>
                <h2 className="service-breakdown-title">{name}</h2>
                <p className="service-breakdown-copy">{servicePageCopy[name]}</p>

                <div className="service-breakdown-pills">
                  {service.details.map((detail) => (
                    <span key={detail} className="service-breakdown-pill">
                      {detail}
                    </span>
                  ))}
                </div>

                <div className="service-breakdown-footer">
                  <div className="service-breakdown-metrics">
                    {service.price ? (
                      <div>
                        <p className="service-metric-label">Starts at</p>
                        <p className="service-metric-value">{service.price}</p>
                      </div>
                    ) : null}
                    {service.timeline ? (
                      <div>
                        <p className="service-metric-label">Timeline</p>
                        <p className="service-metric-value">{service.timeline}</p>
                      </div>
                    ) : null}
                  </div>

                  <Link to="/contact" className="btn-pill btn-pill--dark">
                    <span>Book Service</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>

    <WhyChooseUsSection />
    <FaqSection />
    <ContactSection />
  </>
);
