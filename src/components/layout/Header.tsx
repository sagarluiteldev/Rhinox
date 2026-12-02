import { useEffect, useState } from 'react';
import { navigationLinks, siteConfig } from '@/data';
import { asset, Link, useRouter } from '@/utils';

export const Header = () => {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header className="site-header" id="top">
      <div className="header-desktop-wrap">
        {/* Top Centered Architectural Availability Notch */}
        <div className="header-notch-anchor">
          <svg
            className="header-notch-ear"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 0L18 0L18 18Q18 0 0 0Z" fill="currentColor" />
          </svg>
          <Link to="/contact" className="header-notch-pill">
            <span className="header-status-dot-wrap" aria-hidden="true">
              <span className="header-status-dot" />
            </span>
            <span>{siteConfig.status}</span>
          </Link>
          <svg
            className="header-notch-ear"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 0L18 0Q0 0 0 18Z" fill="currentColor" />
          </svg>
        </div>

        {/* Primary Navbar Row */}
        <div className="header-row">
          <Link to="/" className="brand-wordmark" aria-label={`${siteConfig.name} home`}>
            <img
              src={asset('brand/rhinoxlabs-mark.svg')}
              alt=""
              className="brand-logo-mark"
              aria-hidden="true"
            />
            <span>{siteConfig.name}</span>
          </Link>

          <nav className="header-nav" aria-label="Main Navigation">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`header-nav-link ${isActive(item.href) ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-desktop-cta">
            <Link to="/contact" className="header-contact-btn">
              Contact
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="header-mobile-controls">
            <button
              type="button"
              className={`header-menu-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="header-menu-line" />
              <span className="header-menu-line" />
            </button>
          </div>
        </div>

        {/* Mobile In-Place Vertical Accordion Nav */}
        <nav
          id="mobile-nav-drawer"
          className={`header-mobile-drawer ${menuOpen ? 'is-open' : ''}`}
          aria-label="Mobile Navigation"
          aria-hidden={!menuOpen}
        >
          <div className="header-mobile-drawer-inner">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                tabIndex={menuOpen ? 0 : -1}
                className={`header-mobile-link ${isActive(item.href) ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              tabIndex={menuOpen ? 0 : -1}
              className="btn-pill btn-pill--dark btn-pill--full"
            >
              Contact
            </Link>
            <div className="header-mobile-status">
              <span className="header-status-dot-wrap" aria-hidden="true">
                <span className="header-status-dot" />
              </span>
              <span>{siteConfig.status}</span>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
