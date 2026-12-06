import { asset } from '@/utils';
import type { ServiceName, ServicesMap } from '@/types';

export const serviceNames: ServiceName[] = ['Web Design', 'Brand Design', 'Logo Design'];

export const services: ServicesMap = {
  'Web Design': {
    copy: 'We design visually compelling, user-centric websites that blend creativity with functional brand systems from scratch.',
    details: ['UX/UI Design', 'Responsive Layouts', 'Web Development'],
    price: '$250',
    timeline: '1 – 2 Months',
    image: asset('services/web-design.jpg'),
  },
  'Brand Design': {
    copy: 'We build bold, cohesive brand identities that leave a lasting impression.',
    details: ['Visual Identity', 'Style Guides', 'Brand Strategy'],
    price: '$130',
    timeline: '1 Month',
    image: asset('services/brand-design.png'),
  },
  'Logo Design': {
    copy: 'Every brand deserves a signature mark. We craft logos that are bold and clear. Let your brand speak without saying a word.',
    details: ['Logo Marks', 'Wordmarks', 'Icon Design'],
    price: '$100',
    timeline: '15 Days',
    image: asset('services/logo-design.png'),
  },
};

export const servicePageCopy: Record<keyof ServicesMap, string> = {
  'Web Design':
    'We design visually compelling, user-centric website that blend creativity with functional brand from scratch.',
  'Brand Design':
    'From logo to language, we shape your best identity with strategic brand systems that tell your story and stand strong.',
  'Logo Design':
    'Every brand deserves a signature mark. We craft logos that are bold and clear. Let your brand speak without saying a word.',
};
