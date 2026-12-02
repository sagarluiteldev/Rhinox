import { useState } from 'react';
import type { FormEvent } from 'react';
import { SectionHeading } from '@/components/common';
import { siteConfig } from '@/data';
import { asset } from '@/utils';

export const ContactSection = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setBrief('');
  };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <SectionHeading id="contact-heading" title="Let’s Connect" variant="ghost" />

      <div className="contact-card">
        <div className="contact-inner">
          <div>
            <h3 className="contact-heading">Got a project in mind?</h3>
            <p className="contact-subcopy">Let’s make something happen together</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="home-contact-name" className="contact-label">
                Your Name
              </label>
              <input
                id="home-contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Smith"
                className="contact-input"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="home-contact-email" className="contact-label">
                Your Email
              </label>
              <input
                id="home-contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@example.com"
                className="contact-input"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="home-contact-brief" className="contact-label">
                Project Description
              </label>
              <textarea
                id="home-contact-brief"
                name="description"
                rows={3}
                placeholder="Tell us about your project, goals, and timeline..."
                className="contact-textarea"
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
              />
            </div>

            <button type="submit" className="btn-pill btn-pill--light btn-pill--full">
              Send Now!
            </button>

            <p className="contact-status" role="status" aria-live="polite">
              {submitted
                ? 'Thanks for reaching out — we will reply within one business day.'
                : ''}
            </p>
          </form>
        </div>

        <div className="contact-marquee-bar">
          <div className="contact-marquee-track">
            {Array.from({ length: 6 }, (_, i) => (
              <a
                key={i}
                href={`mailto:${siteConfig.contactEmail}`}
                className="contact-marquee-link"
              >
                <span>{siteConfig.contactEmail}</span>
                <img
                  src={asset('brand/star-spark.svg')}
                  alt=""
                  className="contact-marquee-star"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
