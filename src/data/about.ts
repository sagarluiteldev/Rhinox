import { asset } from '@/utils';
import type { StudioHighlight, ToolItem, WhyChooseUsItem } from '@/types';

export const studioProfile = {
  ghostTitle: 'Who We Are',
  title: 'Design & Engineering',
  name: 'RhinoxLabs',
  description:
    'RhinoxLabs is a Kathmandu-based creative technology studio partnering with ambitious startups and product teams worldwide. We unite sharp brand systems, intuitive product UI, and modern frontend engineering — shipping standout digital experiences built for scale.',
  image: asset('brand/rhinoxlabs-studio.jpg'),
  orbitImage: asset('brand/rhinoxlabs-seal.svg'),
};

export const studioHighlights: StudioHighlight[] = [
  { title: 'Brand Systems & Visual Identity', meta: '01 · Strategy' },
  { title: 'Product UI/UX & Design Architecture', meta: '02 · Systems' },
  { title: 'Web Platforms & Frontend Engineering', meta: '03 · Build' },
  { title: 'Async Delivery & Rapid Iteration', meta: '04 · Scale' },
];

export const dailyStackTools: ToolItem[] = [
  {
    name: 'Framer - Development',
    badge: 'PRO',
    description:
      'By uniting design, prototyping, and development, the platform empowers creators to craft visually striking, high-performance websites all in one seamless workflow.',
    icon: asset('tools/framer.svg'),
  },
  {
    name: 'Notion - Productivity',
    description:
      'Notion is an all-in-one workspace that combines note-taking, task management and collaboration features with a flexible, customizable interface.',
    icon: asset('tools/notion.svg'),
  },
  {
    name: 'Webflow',
    description:
      'Where design, CMS, and development come together — perfect for building fast and visually rich websites without code.',
    icon: asset('tools/webflow.svg'),
  },
];

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    title: 'Dependable Engineering',
    eyebrow: 'Technical Foundation',
    highlight: 'Built to Scale',
    description:
      'Resilient, cleanly structured architectures built with rigor—delivering dependable velocity and seamless performance far beyond launch.',
    icon: 'engineering',
  },
  {
    title: 'Inventive Craft',
    eyebrow: 'Visual Distinction',
    highlight: 'Category-Defining',
    description:
      'Original design systems shaped with clarity and restraint—elevating ambitious digital products into unmistakable brands.',
    icon: 'creative',
  },
  {
    title: 'Human-Centered Build',
    eyebrow: 'Intuitive Journeys',
    highlight: 'Driven by Clarity',
    description:
      'Every interaction is crafted around real human intuition—turning intricate workflows into frictionless experiences that earn lasting trust.',
    icon: 'human',
  },
  {
    title: 'Enduring Stewardship',
    eyebrow: 'Shared Momentum',
    highlight: 'Multi-Year Alignment',
    description:
      'A committed creative and technical ally alongside your team—continually refining systems as your roadmap and ambition compound.',
    icon: 'partnership',
  },
];
