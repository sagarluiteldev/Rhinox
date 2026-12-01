import { WorkCard } from '@/components/cards';
import { SectionHeading } from '@/components/common';
import { works } from '@/data';

export const WorksSection = () => (
  <section className="works-section" id="works" aria-labelledby="works-heading">
    <SectionHeading
      id="works-heading"
      kicker="(Selected Work)"
      title="Recent Works"
      variant="ghost"
    />

    <div className="works-list">
      {works.map((work, index) => (
        <WorkCard key={work.slug} work={work} index={index} />
      ))}
    </div>
  </section>
);
