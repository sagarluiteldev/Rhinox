import { SectionHeading, SubpageHero } from '@/components/common';
import { dailyStackTools } from '@/data';
import {
  AboutSection,
  ContactSection,
  TestimonialsSection,
} from '@/sections';

export const AboutPage = () => (
  <>
    <SubpageHero
      kicker="(About Studio)"
      title="From First Sketch to Live Deployment"
      subtitle="Based in Kathmandu, Nepal, RhinoxLabs partners with founders and product teams worldwide, taking ideas from early sketches and brand design through full stack development and deployment."
    />

    <AboutSection />

    <section className="daily-stack-section" aria-labelledby="daily-stack-heading">
      <div className="container">
        <SectionHeading
          id="daily-stack-heading"
          kicker="(Daily Stack)"
          title="Tools Behind the Work"
          variant="solid"
          align="left"
        />

        <div className="daily-stack-grid">
          {dailyStackTools.map((tool) => (
            <article key={tool.name} className="stack-card" data-reveal>
              <div className="stack-card-header">
                <div className="stack-icon-box" aria-hidden="true">
                  <img src={tool.icon} alt="" className="stack-icon-img" />
                </div>
                {tool.badge ? <span className="stack-badge">{tool.badge}</span> : null}
              </div>
              <h3 className="stack-name">{tool.name}</h3>
              <p className="stack-desc">{tool.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <TestimonialsSection />
    <ContactSection />
  </>
);
