import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { clientLogos } from '@/data';
import { asset } from '@/utils';

const PROMO_VIDEO_SRC = encodeURI(asset('promo video/rhinoxlabs-promo-1080p.mp4'));

export const BannerSection = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const marqueeLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => {});
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (video) {
      video.muted = nextMuted;
    }
  };

  return (
    <section className="banner-section" aria-label="Portfolio Showcase & Tech Stack">
      <div ref={frameRef} className="banner-frame">
        <video
          ref={videoRef}
          src={PROMO_VIDEO_SRC}
          className="banner-video"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          aria-label="RhinoxLabs studio promo video"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        <div className="banner-controls">
          {!isPlaying ? (
            <button
              type="button"
              className="banner-control-btn"
              onClick={handlePlay}
              aria-label="Play promo video"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
              <span>Play</span>
            </button>
          ) : null}

          <button
            type="button"
            className="banner-control-btn banner-control-btn--mute"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute promo video' : 'Mute promo video'}
          >
            {isMuted ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
        </div>
      </div>

      <div className="client-marquee-band" aria-hidden="true">
        <div className="client-marquee-track">
          {marqueeLogos.map((logo, idx) => (
            <div key={`${logo.name}-${idx}`} className="tech-logo-item">
              <img
                src={logo.src}
                alt=""
                className="tech-logo-icon"
                style={{ '--logo-size': `${logo.width}px` } as CSSProperties}
              />
              <span className="tech-logo-name">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
