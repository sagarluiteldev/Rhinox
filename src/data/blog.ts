import { asset } from '@/utils';
import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'bridging-design-development',
    title: 'Bridging Design & Development',
    subtitle: 'Clean UI into seamless code',
    readTime: '2 Min Read',
    image: asset('blog/post-1.png'),
    categoryLabel: 'Website Design, Development',
    dateLabel: '30th May 2025',
    heroExcerpt:
      'Design isn’t just about looking good — it’s about guiding action, building trust, and communicating value in milliseconds.',
    detailImage: asset('blog/post-detail.png'),
    sections: [
      {
        heading: 'Bridging Design & Development',
        paragraphs: [
          'Design and development aren’t separate silos — they’re two sides of the same creative process. When these teams collaborate from the start, magic happens: visuals that are not just beautiful but built to perform. We approach every engagement with shared language, mutual respect, and early alignment around tokens, spacing, and dev-ready component architecture.',
          'Structured workflows reduce revisions, eliminate disconnect, and speed up delivery. Because when design understands engineering constraints — and engineering understands design intent — everyone wins.',
        ],
      },
      {
        heading: 'Creation & Deliverables',
        paragraphs: [
          'This guide is for the hybrids: the teams who think in editorial proportions and responsive breakpoints at once. Too often, creative concepts get watered down during the build phase. Shared design systems, atomic components, and collaborative tooling prevent that drift.',
          'By aligning typography tokens, spacing scales, and interaction specs before production handoff, teams ship pixel-faithful experiences without sacrificing velocity.',
        ],
      },
      {
        heading: 'Deploy & Deliverables',
        paragraphs: [
          'The handoff shouldn’t be the most painful part of a project. Clear naming conventions, tokenized spacing, and interactive state previews create a seamless bridge from idea to live production.',
        ],
      },
    ],
  },
  {
    slug: 'high-performance-website',
    title: 'High-Performance Website',
    subtitle: 'Principles dev should build with',
    readTime: '3 Min Read',
    image: asset('blog/post-2.png'),
    categoryLabel: 'Performance, Engineering',
    dateLabel: '18th May 2025',
    heroExcerpt:
      'Speed is a visual feature. How typography restraint, compositor-only motion, and clean asset pipelines transform user perception.',
    detailImage: asset('blog/post-detail.png'),
    sections: [
      {
        heading: 'Performance Starts in Design',
        paragraphs: [
          'Heavy gradients, unoptimized media, and unpredictable layout shifts weigh down conversion before a single line of copy is read. Designing with crisp type scales and intentional media ratios sets up fast Core Web Vitals naturally.',
        ],
      },
      {
        heading: 'Motion Without Jank',
        paragraphs: [
          'Animating compositor-friendly properties like transform and opacity keeps scrolling buttery smooth across desktop and mobile while respecting user motion preferences.',
        ],
      },
    ],
  },
  {
    slug: 'design-that-converts',
    title: 'Design That Converts',
    subtitle: 'Strategic visuals drive results',
    readTime: '2 Min Read',
    image: asset('blog/post-3.png'),
    categoryLabel: 'Conversion, Strategy',
    dateLabel: '8th May 2025',
    heroExcerpt:
      'Strategic hierarchy turns curiosity into action—clarifying product value above the fold without visual clutter.',
    detailImage: asset('blog/post-detail.png'),
    sections: [
      {
        heading: 'Clarity Over Noise',
        paragraphs: [
          'Startups rarely suffer from a lack of features; they suffer from explaining too many things at once. A sharp headline, immediate visual proof, and one unmistakable call to action do the heavy lifting.',
        ],
      },
    ],
  },
  {
    slug: 'what-your-brand-needs',
    title: 'What Your Brand Needs',
    subtitle: 'Consistency and sanity',
    readTime: '1 Min Read',
    image: asset('blog/post-4.png'),
    categoryLabel: 'Branding, Systems',
    dateLabel: '24th April 2025',
    heroExcerpt:
      'Why cohesive type, tactile textures, and disciplined spacing turn early-stage products into memorable brands.',
    detailImage: asset('blog/post-detail.png'),
    sections: [
      {
        heading: 'Systems That Scale',
        paragraphs: [
          'A great startup brand isn’t just a logo—it’s a repeatable visual language across product screens, pitch decks, and marketing pages that grows cleanly without endless redesigns.',
        ],
      },
    ],
  },
  {
    slug: 'webflow-vs-code',
    title: 'Webflow vs. Code',
    subtitle: 'Choosing the Right Approach',
    readTime: '3 Min Read',
    image: asset('blog/post-5.png'),
    categoryLabel: 'Architecture, Web',
    dateLabel: '12th April 2025',
    heroExcerpt:
      'Evaluating custom React builds versus no-code stacks depending on team cadence, interactivity, and product roadmap.',
    detailImage: asset('blog/post-detail.png'),
    sections: [
      {
        heading: 'Matching Stack to Stage',
        paragraphs: [
          'Marketing teams thrive when editorial pages ship in hours; product teams need modular React systems when custom state, dashboards, and bespoke interactions sit at the core.',
        ],
      },
    ],
  },
  {
    slug: 'macro-impact-on-design',
    title: 'Macro Impact on Design',
    subtitle: 'Designing details that elevate',
    readTime: '1 Min Read',
    image: asset('blog/post-6.png'),
    categoryLabel: 'Craft, UI/UX',
    dateLabel: '29th March 2025',
    heroExcerpt:
      'Micro-interactions, hairline borders, and tactile shadows quietly shape how users trust a brand in the first five seconds.',
    detailImage: asset('blog/post-detail.png'),
    sections: [
      {
        heading: 'Details Define Trust',
        paragraphs: [
          'When borders align cleanly, interactive buttons respond smoothly, and typography breathes across every breakpoint, visitors instinctively trust the craft behind your product.',
        ],
      },
    ],
  },
];
