import { asset } from '@/utils';

const CONTACT_EMAIL = 'labsrhinox@gmail.com';

export const siteConfig = {
  name: 'RhinoxLabs',
  title: 'RhinoxLabs | From Sketch to Design, Development & Deployment',
  description:
    'A Kathmandu studio taking digital products from first sketch and brand design to full stack development and live deployment.',
  status: 'Available for New Projects',
  location: 'Kathmandu, Nepal',
  contactEmail: CONTACT_EMAIL,
};

export const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1LsK7x9SZR/?mibextid=wwXIfr',
    icon: 'facebook',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/rhinoxlabs?gwpx=MWg2cTF0ZWxxZ2x5Nw%3D%3D&utm_source=qr',
    icon: 'instagram',
  },
  {
    label: 'Threads',
    href: 'https://www.threads.com/@rhinoxlabs?igshid=NTc4MTIwNjQ2YQ==',
    icon: 'threads',
  },
] as const;

export const navigationLinks = [
  { label: 'Works', href: '/works' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

export const heroAvatars = [
  asset('hero/pill-mobile.jpg'),
  asset('hero/pill-tablet.jpg'),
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
  contactEmail: [CONTACT_EMAIL, CONTACT_EMAIL, CONTACT_EMAIL],
};

export const footerLinks = {
  navigation: [
    { label: 'About', href: '/about' },
    { label: 'Works', href: '/works' },
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
  ],
  social: socialLinks,
  legals: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-and-condition' },
  ],
};
