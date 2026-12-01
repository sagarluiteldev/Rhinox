import {
  AboutSection,
  BannerSection,
  ContactSection,
  FaqSection,
  HeroSection,
  IntroSection,
  ServicesSection,
  TestimonialsSection,
  TickerSection,
  WhyChooseUsSection,
  WorksSection,
} from '@/sections';

export const HomePage = () => (
  <>
    <div className="hero-tray">
      <HeroSection />
      <BannerSection />
    </div>
    <TickerSection />
    <IntroSection />
    <TestimonialsSection />
    <WorksSection />
    <ServicesSection />
    <AboutSection />
    <WhyChooseUsSection />
    <FaqSection />
    <ContactSection />
  </>
);
