import { SectionHeading, SocialLinks } from '@/components/common';
import { studioHighlights, studioProfile } from '@/data';

export const AboutSection = () => (
  <section className="about-section" id="about" aria-labelledby="about-heading">
    <SectionHeading id="about-heading" title={studioProfile.ghostTitle} variant="ghost" />

    <div className="container">
      <div className="about-grid">
        <div className="about-portrait-wrap" data-reveal>
          <div className="about-portrait-frame">
            <img
              src={studioProfile.image}
              alt={`${studioProfile.name} studio showcase`}
              className="about-portrait-img"
              loading="lazy"
            />
            <div className="about-portrait-frost" aria-hidden="true" />
            <SocialLinks className="portrait-social-row" />
          </div>

          <img
            src={studioProfile.orbitImage}
            alt=""
            className="portrait-seal-img"
            aria-hidden="true"
          />
        </div>

        <div className="about-bio-col" data-reveal>
          <div>
            <h3 className="about-founder-title">{studioProfile.title}</h3>
            <p className="about-founder-copy">{studioProfile.description}</p>
          </div>

          <ul className="career-list" aria-label="Studio Capabilities">
            {studioHighlights.map((item) => (
              <li key={item.title} className="career-row">
                <span className="career-role">{item.title}</span>
                <span className="career-period">{item.meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
