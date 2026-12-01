import type { FC } from 'react';
import { Arrow, SubpageHero } from '@/components/common';
import { works } from '@/data';
import { ContactSection } from '@/sections';
import { Link } from '@/utils';

interface WorkDetailPageProps {
  slug: string;
}

export const WorkDetailPage: FC<WorkDetailPageProps> = ({ slug }) => {
  const workIndex = works.findIndex((item) => item.slug === slug);
  const work = workIndex >= 0 ? works[workIndex] : works[0];
  const nextWork = works[(Math.max(workIndex, 0) + 1) % works.length];

  return (
    <>
      <SubpageHero
        kicker={`${work.categoryLabel} · ${work.dateLabel}`}
        title={`${work.name} — ${work.headlineTail}`}
        subtitle={work.text}
      />

      <div className="work-detail-hero-media">
        <img
          src={work.heroImage}
          alt={`${work.name} hero presentation`}
          className="work-detail-hero-img"
        />
      </div>

      <section className="container" aria-label="Project Details">
        <div className="work-detail-meta-strip">
          <div>
            <p className="section-kicker">Client</p>
            <p className="service-metric-value">{work.name}</p>
          </div>
          <div>
            <p className="section-kicker">Role</p>
            <p className="service-metric-value">{work.role}</p>
          </div>
          <div>
            <p className="section-kicker">Services</p>
            <p className="service-metric-value">{work.services.join(', ')}</p>
          </div>
          <div>
            <p className="section-kicker">Year</p>
            <p className="service-metric-value">{work.year}</p>
          </div>
        </div>

        <div className="work-detail-story-grid">
          <h2 className="work-detail-story-heading">Discovery</h2>
          <div className="work-detail-story-body">
            {work.discoveryParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        <div className="work-detail-story-grid">
          <h2 className="work-detail-story-heading">Creation</h2>
          <div className="work-detail-story-body">
            {work.creationParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <div className="work-detail-gallery">
        <img
          src={work.detailImage}
          alt={`${work.name} detailed UI and branding deliverables`}
          className="work-detail-hero-img"
          loading="lazy"
        />
      </div>

      <section className="container" aria-label="Client Review & Next Project">
        <div className="work-detail-review-card">
          <div className="work-detail-review-media">
            <img
              src={work.reviewImage}
              alt={work.clientAuthor}
              className="work-detail-hero-img"
              loading="lazy"
            />
          </div>
          <div>
            <p className="section-kicker">(Client Review)</p>
            <blockquote className="work-detail-review-quote">
              “{work.clientQuote}”
            </blockquote>
            <p className="service-metric-value">{work.clientAuthor}</p>
            <p className="section-kicker">{work.clientRole}</p>
          </div>
        </div>

        <div className="work-detail-next">
          <div className="work-next-card">
            <div>
              <p className="section-kicker" style={{ color: 'rgba(255,255,255,0.6)' }}>
                (Next Project)
              </p>
              <h2 className="section-title-solid" style={{ color: '#ffffff' }}>
                {nextWork.name}
              </h2>
            </div>

            <Link to={`/works/${nextWork.slug}`} className="btn-pill btn-pill--light">
              <span>View Project</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
};
