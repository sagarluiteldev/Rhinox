import { asset } from '@/utils';

export const siteConfig = {
  name: 'RhinoxLabs',
  title: 'RhinoxLabs | From Sketch to Design, Development & Deployment',
  description:
    'A Kathmandu studio taking digital products from first sketch and brand design to full stack development and live deployment.',
  status: 'Available for New Projects',
  location: 'Kathmandu, Nepal',
  contactEmail: 'hello@rhinoxlabs.com',
};

export const navigationLinks = [
  { label: 'Works', href: '/works' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

export const heroAvatars = [
  asset('hero/pill-studio.png'),
  asset('hero/pill-craft.png'),
  asset('hero/pill-kathmandu.png'),
];

export const clientLogos = [
  { name: 'Figma', src: asset('tech/figma.svg'), width: 28 },
  { name: 'Framer', src: asset('tech/framer.svg'), width: 25 },
  { name: 'Webflow', src: asset('tech/webflow.svg'), width: 30 },
  { name: 'React', src: asset('tech/react.svg'), width: 30 },
  { name: 'TypeScript', src: asset('tech/typescript.svg'), width: 28 },
  { name: 'Next.js', src: asset('tech/nextdotjs.svg'), width: 28 },
  { name: 'Tailwind CSS', src: asset('tech/tailwindcss.svg'), width: 30 },
  { name: 'Node.js', src: asset('tech/nodedotjs.svg'), width: 28 },
];

export const capabilities: string[] = [
  'Sketch & Strategy',
  'Product Design',
  'Logo & Branding',
  'Full Stack Dev',
  'Deployment',
  'Scale',
];

export const tickers = {
  heroOrange: ['First Sketch', 'Product & Brand Design', 'Full Stack Development', 'Live Deployment'],
  heroDark: ['Kathmandu, Nepal', 'Design, Build & Deploy', 'Over 20 Customers'],
  services: ['Product Design', 'Web Design', 'Logo Design'],
  contactEmail: ['hello@rhinoxlabs.com', 'hello@rhinoxlabs.com', 'hello@rhinoxlabs.com'],
};

export const footerLinks = {
  navigation: [
    { label: 'About', href: '/about' },
    { label: 'Works', href: '/works' },
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
  ],
  social: [
    { label: 'Twitter(X)', href: 'https://x.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
  ],
  legals: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-and-condition' },
  ],
};
