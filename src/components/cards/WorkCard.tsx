import type { CSSProperties, FC } from 'react';
import type { WorkItem } from '@/types';
import { Link } from '@/utils';

interface WorkCardProps {
  work: WorkItem;
  index: number;
}

/** Sticky stacked showcase card linking to /works/:slug. */
export const WorkCard: FC<WorkCardProps> = ({ work, index }) => {
  const detailPath = `/works/${work.slug}`;
  const cardStyle = { '--card-index': index } as CSSProperties;

  return (
    <article className="work-card" style={cardStyle}>
      <img
        src={work.background}
        alt=""
        className="work-card-bg"
        loading="lazy"
        aria-hidden="true"
      />
      <div className="work-card-noise" aria-hidden="true" />
      <div className="work-card-scrim" aria-hidden="true" />

      <div className="work-card-content">
        <div className="work-card-top">
          <h3 className="work-card-title">
            <Link to={detailPath} className="work-card-title-link">
              {work.name}
            </Link>
          </h3>
          <span className="work-card-year">{work.year}</span>
        </div>

        <div className="work-card-body">
          <Link
            to={detailPath}
            className="work-card-cover-link"
            aria-label={`View ${work.name} case study`}
          >
            <img
              src={work.cover}
              alt={`${work.name} showcase preview`}
              className="work-card-cover-img"
              loading="lazy"
            />
          </Link>

          <div className="work-card-info">
            <div className="work-card-meta-group">
              <div>
                <p className="work-meta-label">Role</p>
                <p className="work-meta-value">{work.role}</p>
              </div>
              <div>
                <p className="work-meta-label">Services</p>
                <p className="work-meta-value">{work.services.join(', ')}</p>
              </div>
            </div>
            <p className="work-card-summary">{work.text}</p>
          </div>
        </div>
      </div>
    </article>
  );
};
