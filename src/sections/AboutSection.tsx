import { SectionHeading, SocialLinks } from '@/components/common';
import { studioHighlights, studioProfile } from '@/data';

export const AboutSection = () => (
  <section className="about-section" id="about" aria-labelledby="about-heading">
    <SectionHeading id="about-heading" title={studioProfile.ghostTitle} variant="ghost" />

    <div className="container">
      <div className="about-grid">
        <div className="about-media-wrap" data-reveal>
          <div className="about-media-frame">
            <img
              src={studioProfile.image}
              alt={`${studioProfile.name} studio showcase`}
              className="about-media-img"
              loading="lazy"
            />
            <div className="about-media-frost" aria-hidden="true" />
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
            <h3 className="about-studio-title">{studioProfile.title}</h3>
            <p className="about-studio-copy">{studioProfile.description}</p>
          </div>

          <ul className="studio-pillars-list" aria-label="Studio Capabilities">
            {studioHighlights.map((item) => (
              <li key={item.title} className="studio-pillar-row">
                <span className="studio-pillar-title">{item.title}</span>
                <span className="studio-pillar-meta">{item.meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
