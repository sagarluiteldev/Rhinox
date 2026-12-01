import { WorkCard } from '@/components/cards';
import { SubpageHero } from '@/components/common';
import { works } from '@/data';
import { ContactSection, TestimonialsSection } from '@/sections';

export const WorksPage = () => (
  <>
    <SubpageHero
      kicker="(Selected Work)"
      title="Recent Works"
      titleVariant="ghost"
      subtitle="Selected brand identities, websites, and product systems crafted for ambitious teams."
    />

    <section className="works-section" aria-label="Selected Projects">
      <div className="works-list">
        {works.map((work, index) => (
          <WorkCard key={work.slug} work={work} index={index} />
        ))}
      </div>
    </section>

    <TestimonialsSection />
    <ContactSection />
  </>
);
