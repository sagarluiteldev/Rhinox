import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { useCookieConsent } from '@/components/common';
import { footerLinks, siteConfig } from '@/data';
import { Link, useRouter } from '@/utils';

const formatKathmanduTime = (): string =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());

export const Footer = () => {
  const { pathname } = useRouter();
  const { openPreferences } = useCookieConsent();
  const [kathmanduTime, setKathmanduTime] = useState<string>(formatKathmanduTime);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setKathmanduTime(formatKathmanduTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleBackToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = pathname === '/';

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div>
            <h2 className="footer-col-title">Navigation</h2>
            <ul className="footer-col-list">
              {footerLinks.navigation.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="footer-col-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Social</h2>
            <ul className="footer-col-list">
              {footerLinks.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-col-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Legals</h2>
            <ul className="footer-col-list">
              {footerLinks.legals.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="footer-col-link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="footer-col-link footer-col-btn"
                  onClick={openPreferences}
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-meta-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>
            Kathmandu, Nepal <span aria-hidden="true">→</span>{' '}
            <time dateTime={kathmanduTime}>{kathmanduTime}</time>
          </p>
          {isHome ? (
            <a href="#top" className="footer-back-link" onClick={handleBackToTop}>
              Back to top
            </a>
          ) : (
            <Link to="/" className="footer-back-link">
              Back to home
            </Link>
          )}
        </div>
      </div>

      <div className="footer-brand-stage" aria-hidden="true">
        <span className="footer-wordmark">{siteConfig.name}</span>
        <div className="footer-frost-overlay" />
      </div>
    </footer>
  );
};
