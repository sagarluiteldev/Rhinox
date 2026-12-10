import { useEffect, useRef } from 'react';
import { CookieConsentProvider } from '@/components/common';
import { Footer, Header } from '@/components/layout';
import { privacyPolicySections, siteConfig, termsSections } from '@/data';
import { useScrollAnimations } from '@/hooks';
import {
  AboutPage,
  BlogDetailPage,
  BlogPage,
  ContactPage,
  HomePage,
  LegalPage,
  ServicesPage,
  WorkDetailPage,
  WorksPage,
} from '@/pages';
import { trackPageView, useRouter } from '@/utils';

const getPageTitle = (path: string): string => {
  if (path === '/works') return `Works | ${siteConfig.name}`;
  if (path.startsWith('/works/')) return `Case Study | ${siteConfig.name}`;
  if (path === '/services') return `Services | ${siteConfig.name}`;
  if (path === '/about') return `About | ${siteConfig.name}`;
  if (path === '/blog') return `Blog | ${siteConfig.name}`;
  if (path.startsWith('/blog/')) return `Article | ${siteConfig.name}`;
  if (path === '/contact') return `Contact | ${siteConfig.name}`;
  if (path === '/privacy-policy') return `Privacy Policy | ${siteConfig.name}`;
  if (path === '/terms-and-condition') return `Terms of Service | ${siteConfig.name}`;
  return siteConfig.title;
};

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { pathname } = useRouter();
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  useScrollAnimations(rootRef, normalizedPath);

  useEffect(() => {
    const title = getPageTitle(normalizedPath);
    document.title = title;
    trackPageView(normalizedPath, title);
  }, [normalizedPath]);

  const renderRoute = () => {
    if (normalizedPath === '/works') return <WorksPage />;
    if (normalizedPath.startsWith('/works/')) {
      return <WorkDetailPage slug={normalizedPath.slice('/works/'.length)} />;
    }
    if (normalizedPath === '/services') return <ServicesPage />;
    if (normalizedPath === '/about') return <AboutPage />;
    if (normalizedPath === '/blog') return <BlogPage />;
    if (normalizedPath.startsWith('/blog/')) {
      return <BlogDetailPage slug={normalizedPath.slice('/blog/'.length)} />;
    }
    if (normalizedPath === '/contact') return <ContactPage />;
    if (normalizedPath === '/privacy-policy') {
      return (
        <LegalPage title="Privacy Policy" sections={privacyPolicySections} />
      );
    }
    if (normalizedPath === '/terms-and-condition') {
      return <LegalPage title="Terms of Service" sections={termsSections} />;
    }
    return <HomePage />;
  };

  return (
    <CookieConsentProvider>
      <div ref={rootRef} className="site-shell">
        <Header />
        <main>{renderRoute()}</main>
        <Footer />
      </div>
    </CookieConsentProvider>
  );
}

export default App;
