import { asset } from '@/utils';
import type { ServiceName, ServicesMap } from '@/types';

export const serviceNames: ServiceName[] = ['Web Design', 'Product Design', 'Logo Design'];

export const services: ServicesMap = {
  'Web Design': {
    copy: 'From initial wireframes and responsive UI design to full stack development and cloud deployment, we build complete web experiences ready to scale.',
    details: ['Sketch & UX', 'Responsive UI', 'Full Stack Dev', 'Deployment'],
    price: '$250',
    timeline: '1 to 2 Months',
    image: asset('services/web-design.jpg'),
  },
  'Product Design': {
    copy: 'From rough concept sketches to cohesive brand worlds, product interfaces, and launch ready assets built to stand out in the market.',
    details: ['Concept Sketch', 'Brand & Product', 'Design Systems', 'Launch Ready'],
    price: '$130',
    timeline: '1 Month',
    image: asset('services/product-design.jpg'),
  },
  'Logo Design': {
    copy: 'Every signature mark starts on paper. We refine early sketches through geometric grids into precision vector logos built for web, app, and print.',
    details: ['Sketch & Grid', 'Logo Marks', 'Wordmarks', 'Brand Guidelines'],
    price: '$100',
    timeline: '15 Days',
    image: asset('services/logo-design.jpg'),
  },
};

export const servicePageCopy: Record<keyof ServicesMap, string> = {
  'Web Design':
    'From first sketch and interactive UI design to clean frontend and backend development and production deployment, we ship web platforms built to perform.',
  'Product Design':
    'From early concept exploration and visual identity to digital product systems and physical brand touchpoints ready for real world launch.',
  'Logo Design':
    'Every brand deserves a signature mark. We craft geometric, memorable logos from initial pencil sketches to scalable production vectors.',
};
