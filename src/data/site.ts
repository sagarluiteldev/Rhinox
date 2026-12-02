import { asset } from '@/utils';

export const siteConfig = {
  name: 'RhinoxLabs',
  title: 'RhinoxLabs — Creative Design Studio | Kathmandu, Nepal',
  description: 'A Kathmandu-based design partner for sharper digital brands and websites.',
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
  'Branding',
  'Logo',
  'Website',
  'Illustration',
  'Interface',
  'Strategy',
];

export const tickers = {
  heroOrange: ['Website Design', 'Brand Design', 'Logo Design'],
  heroDark: ['Kathmandu, Nepal', '10 Years of Experience', 'Over 100 Customers'],
  services: ['Brand Design', 'Website Design', 'Logo Design'],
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
