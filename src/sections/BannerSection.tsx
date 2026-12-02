import { clientLogos } from '@/data';
import { asset } from '@/utils';

export const BannerSection = () => {
  const marqueeLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section className="banner-section" aria-label="Portfolio Showcase & Tech Stack">
      <div className="banner-frame">
        <img
          src={asset('dT5S1njJpyHvznBNeTmMAwfBcqQ.png')}
          alt="RhinoxLabs design showcase collage"
          className="banner-img"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      <div className="client-marquee-band" aria-hidden="true">
        <div className="client-marquee-track">
          {marqueeLogos.map((logo, idx) => (
            <div key={`${logo.name}-${idx}`} className="tech-logo-item">
              <img
                src={logo.src}
                alt=""
                className="tech-logo-icon"
                style={{ width: `${logo.width}px`, height: `${logo.width}px` }}
              />
              <span className="tech-logo-name">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
