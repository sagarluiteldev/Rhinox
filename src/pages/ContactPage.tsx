import { useState } from 'react';
import type { FormEvent } from 'react';
import { SocialLinks } from '@/components/common';
import { studioProfile } from '@/data';
import { FaqSection } from '@/sections';
import { asset } from '@/utils';

const SERVICE_OPTIONS = [
  'Web Design & Development',
  'Product & Brand Design',
  'Logo Design',
  'Full Sketch to Deployment Build',
  'Other',
];

export const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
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
    <>
      <section className="subpage-hero-tray" aria-labelledby="contact-page-heading">
        <div className="container">
          <div className="section-header-block section-header-block--left">
            <p className="section-kicker">(Contact)</p>
            <h1 id="contact-page-heading" className="subpage-hero-title">
              Get In Touch
            </h1>
          </div>

          <div className="contact-page-grid">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-page-field">
                <label htmlFor="page-contact-name" className="contact-page-label">
                  Your Name
                </label>
                <input
                  id="page-contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  className="contact-page-input"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  required
                />
              </div>

              <div className="contact-page-field">
                <label htmlFor="page-contact-email" className="contact-page-label">
                  Your Email
                </label>
                <input
                  id="page-contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                  className="contact-page-input"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  required
                />
              </div>

              <div className="contact-page-field">
                <label htmlFor="page-contact-service" className="contact-page-label">
                  What you need from us?
                </label>
                <select
                  id="page-contact-service"
                  name="service"
                  className="contact-page-select"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-page-field">
                <label htmlFor="page-contact-brief" className="contact-page-label">
                  Project Description
                </label>
                <textarea
                  id="page-contact-brief"
                  name="description"
                  rows={3}
                  placeholder="Share goals, links, or target launch window..."
                  className="contact-page-textarea"
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                />
              </div>

              <button type="submit" className="btn-pill btn-pill--dark btn-pill--full">
                Send Now!
              </button>

              <p
                className="contact-status"
                style={{ color: '#0b6e39' }}
                role="status"
                aria-live="polite"
              >
                {submitted
                  ? 'Thank you. Your project inquiry has been received.'
                  : ''}
              </p>
            </form>

            <div className="about-media-wrap">
              <div className="about-media-frame">
                <img
                  src={asset('contact/rhinoxlabs-card.jpg')}
                  alt={`${studioProfile.name} business card showcase`}
                  className="about-media-img"
                />
                <SocialLinks className="contact-social-row-right" />
              </div>
              <img
                src={studioProfile.orbitImage}
                alt=""
                className="contact-portrait-seal-left"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
};
