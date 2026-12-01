import { SectionHeading, SocialLinks } from '@/components/common';
import { careerMilestones, founderBio } from '@/data';

export const AboutSection = () => (
  <section className="about-section" id="about" aria-labelledby="about-heading">
    <SectionHeading id="about-heading" title="Meet Sagar" variant="ghost" />

    <div className="container">
      <div className="about-grid">
        <div className="about-portrait-wrap" data-reveal>
          <div className="about-portrait-frame">
            <img
              src={founderBio.photo}
              alt={`${founderBio.name} — ${founderBio.title}`}
              className="about-portrait-img"
              loading="lazy"
            />
            <div className="about-portrait-frost" aria-hidden="true" />
            <SocialLinks className="portrait-social-row" />
          </div>

          <img
            src={founderBio.orbitImage}
            alt=""
            className="portrait-seal-img"
            aria-hidden="true"
          />
        </div>

        <div className="about-bio-col" data-reveal>
          <div>
            <h3 className="about-founder-title">{founderBio.title}</h3>
            <p className="about-founder-copy">{founderBio.description}</p>
          </div>

          <ul className="career-list" aria-label="Career History">
            {careerMilestones.map((item) => (
              <li key={item.role} className="career-row">
                <span className="career-role">{item.role}</span>
                <span className="career-period">{item.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
