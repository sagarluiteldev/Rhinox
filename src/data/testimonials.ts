import type { StudioStat, TestimonialItem } from '@/types';

export const testimonials: TestimonialItem[] = [
  {
    index: '01',
    total: '03',
    quote:
      '"Rhinox took our idea from early sketches all the way to a live website without missing a detail."',
    author: 'Sujata Karki',
  },
  {
    index: '02',
    total: '03',
    quote:
      '"Thoughtful design, reliable engineering, and fast communication at every step. Launch day felt effortless."',
    author: 'Rohan Basnet',
  },
  {
    index: '03',
    total: '03',
    quote:
      '"Working with Rhinox gave our brand a sharp identity and a smooth production rollout right on schedule."',
    author: 'Dipesh Thapa',
  },
];

export const studioStats: StudioStat[] = [
  { value: '10', suffix: '+', label: 'Finished Projects' },
  { value: '98', suffix: '%', label: 'Client satisfaction rate' },
  { value: '100', suffix: '%', label: 'Custom Built' },
];
