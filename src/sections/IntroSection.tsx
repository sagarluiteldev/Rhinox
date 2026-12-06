import { capabilities } from '@/data';
import { asset } from '@/utils';

const INTRO_COPY =
  'From first sketch and product design to clean engineering and live deployment, we build brands and digital products made to ship.';

export const IntroSection = () => {
  const words = INTRO_COPY.split(' ');

  return (
    <section className="intro-section" aria-label="Studio Overview">
      <div className="container">
        <div className="intro-hello-wrap">
          <img
            src={asset('brand/hello-badge.svg')}
            alt="Hello"
            className="intro-hello-img"
          />
        </div>

        <p className="intro-statement">
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="intro-word">
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>

        <div className="capabilities-grid">
          {capabilities.map((item) => (
            <span key={item} className="capability-pill">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
