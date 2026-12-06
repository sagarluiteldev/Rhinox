import { useState } from 'react';
import { SectionHeading } from '@/components/common';
import { studioStats, testimonials } from '@/data';
import { asset } from '@/utils';

export const TestimonialsSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = testimonials[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-heading">
      <SectionHeading
        id="testimonials-heading"
        kicker="(Testimonials)"
        title="Testimonials"
        variant="ghost"
      />

      <div className="testimonials-grid">
        {/* Studio Stats Dark Card */}
        <div className="stats-card" data-reveal>
          <video
            className="stats-media"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          >
            <source src={asset('backgrounds/stats-bg.webm')} type="video/webm" />
          </video>
          <div className="stats-scrim" aria-hidden="true" />

          {studioStats.map((stat) => (
            <div key={stat.label} className="stat-row">
              <span className="stat-value">
                {stat.value}
                {stat.suffix}
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Client Quote Carousel Card */}
        <div className="testimonial-card" data-reveal>
          <video
            className="testimonial-bg-media"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          >
            <source src={asset('backgrounds/testimonials-bg.webm')} type="video/webm" />
          </video>
          <div className="testimonial-scrim" aria-hidden="true" />

          <div className="testimonial-top">
            <span className="testimonial-counter">
              {current.index} / {current.total}
            </span>
          </div>

          <div className="testimonial-bottom">
            <div>
              <blockquote className="testimonial-quote">{current.quote}</blockquote>
              <p className="testimonial-author-name">{current.author}</p>
            </div>

            <div className="testimonial-nav">
              <button
                type="button"
                className="testimonial-arrow-btn"
                aria-label="Previous testimonial"
                onClick={handlePrev}
              >
                <img
                  src={asset('brand/arrow-left.svg')}
                  alt=""
                  className="testimonial-arrow-img"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                className="testimonial-arrow-btn"
                aria-label="Next testimonial"
                onClick={handleNext}
              >
                <img
                  src={asset('brand/arrow-right.svg')}
                  alt=""
                  className="testimonial-arrow-img"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
