import { asset } from '@/utils';
import type { StudioStat, TestimonialItem } from '@/types';

export const testimonials: TestimonialItem[] = [
  {
    index: '01',
    total: '03',
    quote:
      '"Sagar turned our ideas into a sharp, clean brand. Fast, easy, and right on point."',
    author: 'Sujata Karki',
    role: 'Co-founder, HimalTech',
    image: asset('testimonials/client-1.png'),
  },
  {
    index: '02',
    total: '03',
    quote:
      '"Clear, thoughtful, and fast — Sagar made the whole process effortless."',
    author: 'Rohan Basnet',
    role: 'Creative Director, Patan Studio',
    image: asset('testimonials/client-2.png'),
  },
  {
    index: '03',
    total: '03',
    quote:
      '"Smart design, smooth delivery. Sagar is great to work with."',
    author: 'Dipesh Thapa',
    role: 'Product Manager, Pokhara Labs',
    image: asset('testimonials/client-3.png'),
  },
];

export const studioStats: StudioStat[] = [
  { value: '100', suffix: '+', label: 'Finalized Projects' },
  { value: '98', suffix: '%', label: 'Client satisfaction rate' },
  { value: '1', suffix: 'M', label: 'Gross Revenue' },
];
