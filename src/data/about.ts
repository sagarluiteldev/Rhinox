import { asset } from '@/utils';
import type { StudioHighlight, ToolItem } from '@/types';

export const studioProfile = {
  ghostTitle: 'Who We Are',
  title: 'From Sketch to Deployment',
  name: 'RhinoxLabs',
  description:
    'RhinoxLabs is a creative technology studio in Kathmandu partnering with ambitious founders and product teams worldwide. We handle the complete journey from first paper sketch, logo, and product design to full stack development and live production deployment.',
  image: asset('brand/rhinoxlabs-studio.jpg'),
  orbitImage: asset('brand/rhinoxlabs-seal.svg'),
};

export const studioHighlights: StudioHighlight[] = [
  { title: 'Concept Sketching & Brand Strategy', meta: '01 · Sketch' },
  { title: 'Product UI/UX, Brand & Logo Design', meta: '02 · Design' },
  { title: 'Full Stack Web & App Development', meta: '03 · Develop' },
  { title: 'Cloud Hosting, CI/CD & Live Launch', meta: '04 · Deploy' },
];

export const dailyStackTools: ToolItem[] = [
  {
    name: 'Framer (Development)',
    badge: 'PRO',
    description:
      'By uniting design, prototyping, and development, the platform empowers creators to craft visually striking, high performance websites all in one seamless workflow.',
    icon: asset('tools/framer.svg'),
  },
  {
    name: 'Notion (Productivity)',
    description:
      'Notion is an all in one workspace that combines note taking, task management, and collaboration features with a flexible, customizable interface.',
    icon: asset('tools/notion.svg'),
  },
  {
    name: 'Webflow',
    description:
      'Where design, CMS, and development come together to build fast and visually rich websites cleanly.',
    icon: asset('tools/webflow.svg'),
  },
];
