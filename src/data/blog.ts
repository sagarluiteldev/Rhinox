import { asset } from '@/utils';
import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'from-paper-sketch-to-live-deployment',
    title: 'From Paper Sketch to Live Deployment',
    subtitle: 'Why one unified team ships sharper products',
    readTime: '4 Min Read',
    image: asset('blog/journal-1.jpg'),
    categoryLabel: 'Process, Engineering',
    dateLabel: '12th November 2026',
    heroExcerpt:
      'Great digital products rarely fail because of missing talent. They lose momentum in the gaps between disconnected designers, developers, and deployment teams.',
    detailImage: asset('blog/journal-detail.jpg'),
    sections: [
      {
        heading: 'The Cost of Fragmented Handoffs',
        paragraphs: [
          'Most digital projects start with sharp ambition and clear sketches, only to slow down the moment files cross between separate agencies. A brand team hands over static slides, a freelance designer builds screens without engineering context, and a development shop inherits layouts with no idea why certain interactions exist.',
          'Every boundary introduces translation loss. Spacing shifts subtly, motion curves disappear under sprint pressure, and edge cases surface late in staging when fixing them is expensive. Instead of shipping boldly, teams spend weeks reconciling expectations.',
        ],
      },
      {
        heading: 'Sketching With Production in Mind',
        paragraphs: [
          'At RhinoxLabs, the first pencil wireframe already anticipates real browser behavior. Before a single visual token is polished, we map component hierarchy, responsive reflows, state transitions, and content density across desktop and mobile screens.',
          'Thinking through data structures and layout rhythm during early sketching keeps creative ideas ambitious while eliminating impossible interactions before they reach code.',
        ],
      },
      {
        heading: 'Shared Design and Engineering Fluency',
        paragraphs: [
          'When the same studio shapes typography scales, builds interactive components, and writes production TypeScript, creative intent survives intact all the way to the browser. CSS tokens mirror design variables directly, motion timings respect real frame budgets, and accessibility lives inside every interactive control from day one.',
          'This tight feedback loop turns iteration into an advantage. Refinements happen directly in live staging previews rather than trapped inside static comment threads.',
        ],
      },
      {
        heading: 'Deployment as Part of Craft',
        paragraphs: [
          'Launch day is never an afterthought. Asset compression, semantic metadata, clean routing, and automated build checks are baked into the final sprint so products hit production fast, resilient, and ready to grow.',
        ],
      },
    ],
  },
  {
    slug: 'engineering-speed-for-the-first-second',
    title: 'Engineering Speed for the First Second',
    subtitle: 'Motion, assets, and instant perception',
    readTime: '5 Min Read',
    image: asset('blog/journal-2.jpg'),
    categoryLabel: 'Performance, Frontend',
    dateLabel: '28th October 2026',
    heroExcerpt:
      'Visitors form an impression of credibility long before reading your headline. Speed is not merely a technical metric; it is the quiet backbone of visual trust.',
    detailImage: asset('blog/journal-detail.jpg'),
    sections: [
      {
        heading: 'Speed as a Brand Impression',
        paragraphs: [
          'When a page hesitates, flashes unstyled text, or jumps mid scroll, users instinctively downgrade their trust in the product behind it. Conversely, an interface that paints immediately and responds without lag feels composed, deliberate, and dependable.',
          'True performance begins in art direction. Choosing purposeful photography, restraining redundant web fonts, and pairing clean surface contrast with lightweight vector geometry keeps initial payloads remarkably lean.',
        ],
      },
      {
        heading: 'Respecting the Main Thread',
        paragraphs: [
          'Smooth scrolling and crisp hover interactions rely on letting the browser compositor do what it does best. Animating transform and opacity keeps frame rates steady even on mid range phones, while avoiding layout thrashing preserves instant input responsiveness.',
          'Equally important is knowing when to pause work. Offscreen media should sleep cleanly until needed rather than competing with interactive scrolling.',
        ],
      },
      {
        heading: 'Disciplined Media Pipelines',
        paragraphs: [
          'Hero video, high contrast product photography, and subtle textures elevate storytelling only when delivered intelligently. Matching video bitrates, sizing images to real display ratios, and preloading critical hero frames ensure rich visuals never stall the opening second.',
        ],
      },
    ],
  },
  {
    slug: 'mobile-first-interfaces-without-compromise',
    title: 'Mobile Interfaces Without Compromise',
    subtitle: 'Designing thumb friendly flows that feel native',
    readTime: '4 Min Read',
    image: asset('blog/journal-3.jpg'),
    categoryLabel: 'Product UI, Mobile',
    dateLabel: '14th October 2026',
    heroExcerpt:
      'Shrinking a desktop layout onto a phone screen rarely works. Great mobile experiences rethink hierarchy, touch comfort, and visual breathing room from scratch.',
    detailImage: asset('blog/journal-detail.jpg'),
    sections: [
      {
        heading: 'Designing for Real Hands',
        paragraphs: [
          'On desktop, precision cursor hovering forgives tight spacing and dense horizontal bars. On mobile, thumbs obscure the bottom corner while users scan rapidly on the move. Every primary button, filter pill, and media toggle deserves generous hit areas and unmistakable visual feedback.',
          'Rather than hiding half the experience behind buried drawers, strong mobile layouts surface the highest value actions within effortless reach.',
        ],
      },
      {
        heading: 'Adapting Rhythm Across Breakpoints',
        paragraphs: [
          'Certain desktop compositions thrive on dramatic diagonal overlaps or multi column grids that become cramped on narrow viewports. Knowing when to straighten stacked marquees, reorder imagery above metadata, or scale decorative badges keeps mobile layouts crisp rather than compromised.',
        ],
      },
      {
        heading: 'Clarity Under Bright Daylight',
        paragraphs: [
          'Mobile users rarely browse in dark calibration studios. Strong typographic contrast, balanced scrims behind white text, and legible body sizing ensure interfaces remain effortless to read anywhere.',
        ],
      },
    ],
  },
  {
    slug: 'tactile-brand-systems-that-age-well',
    title: 'Tactile Brand Systems That Age Well',
    subtitle: 'Beyond trends into lasting visual identity',
    readTime: '4 Min Read',
    image: asset('blog/journal-4.jpg'),
    categoryLabel: 'Branding, Identity',
    dateLabel: '29th September 2026',
    heroExcerpt:
      'Passing visual trends age in months. Grounded typography, restrained color systems, and tactile materials give emerging companies an identity built to endure.',
    detailImage: asset('blog/journal-detail.jpg'),
    sections: [
      {
        heading: 'Restraint Beats Decoration',
        paragraphs: [
          'Every year brings a wave of identical gradients, floating glass cards, and disposable buzzword aesthetics. Startups that chase every seasonal flourish often find themselves rebuilding their brand identity before reaching product maturity.',
          'Timeless brand systems rely on discipline: one distinctive display voice, an honest neutral palette, and a single confident accent color deployed with precision.',
        ],
      },
      {
        heading: 'Cohesion Across Every Surface',
        paragraphs: [
          'A visual identity is tested everywhere your customer meets you: an app onboarding screen, an investor deck, physical packaging, and social thumbnails. When spacing rules, photographic lighting, and typographic tone remain consistent across all of them, small teams feel remarkably established.',
        ],
      },
      {
        heading: 'Living Guidelines Over Static PDFs',
        paragraphs: [
          'Rather than locking brand rules inside forgotten slide decks, we encode color tokens, radius proportions, and interactive states directly into reusable component libraries so teams ship on brand automatically.',
        ],
      },
    ],
  },
  {
    slug: 'choosing-the-right-stack-for-scale',
    title: 'Choosing the Right Stack for Scale',
    subtitle: 'Architecture decisions before the first commit',
    readTime: '5 Min Read',
    image: asset('blog/journal-5.jpg'),
    categoryLabel: 'Architecture, Cloud',
    dateLabel: '11th September 2026',
    heroExcerpt:
      'Selecting tools should serve your product roadmap rather than hype cycles. How smart technical foundations save months of refactoring later.',
    detailImage: asset('blog/journal-detail.jpg'),
    sections: [
      {
        heading: 'Matching Complexity to Reality',
        paragraphs: [
          'Over engineering an early marketing flagship wastes weeks on infrastructure nobody needs, while under engineering an interactive web application creates brittle bottlenecks right as traction arrives. Good architecture starts with honest clarity about what the product must do in six months and in two years.',
          'We favor clean TypeScript foundations, modular component boundaries, and predictable state models that stay fast to reason about as teams expand.',
        ],
      },
      {
        heading: 'Modular Content and Data Layers',
        paragraphs: [
          'Separating structured data schemas from presentation components allows teams to publish new case studies, service offerings, and editorial articles cleanly without touching layout code.',
          'Type safety across content models catches missing metadata or broken asset paths at build time rather than in front of live visitors.',
        ],
      },
      {
        heading: 'Zero Friction Deployments',
        paragraphs: [
          'Reliable builds, clean environment separation, and automated preview deployments transform shipping from a stressful monthly event into a calm daily habit.',
        ],
      },
    ],
  },
  {
    slug: 'geometry-of-a-memorable-logo-grid',
    title: 'Geometry of a Memorable Logo Grid',
    subtitle: 'Precision proportions behind iconic marks',
    readTime: '4 Min Read',
    image: asset('blog/journal-6.jpg'),
    categoryLabel: 'Logo Design, Craft',
    dateLabel: '25th August 2026',
    heroExcerpt:
      'Behind every effortless brand mark lies quiet mathematical discipline. How sketches evolve through geometric grids into unmistakable silhouettes.',
    detailImage: asset('blog/journal-detail.jpg'),
    sections: [
      {
        heading: 'Starting Loose on Paper',
        paragraphs: [
          'Precision grids are a refinement tool, never a starting point. Every distinctive mark begins with dozens of rapid thumbnail sketches exploring metaphor, negative space, and character before any software opens.',
          'Paper forces honesty: if an idea cannot read clearly in a half inch ink sketch, shiny gradients on screen will never save it.',
        ],
      },
      {
        heading: 'Balancing Curves and Optical Weight',
        paragraphs: [
          'Once a concept stands out, circular construction guides and proportional ratios help harmonize stroke widths, corner radii, and internal breathing room. Yet pure geometry alone can feel sterile; optical adjustments ensure curves align to the human eye rather than blindly obeying coordinates.',
        ],
      },
      {
        heading: 'Tested From Favicons to Billboards',
        paragraphs: [
          'A signature mark must hold its character inside a sixteen pixel browser tab, embroidered on apparel, and scaled across an entire footer canvas. Testing extremes early guarantees a mark that carries your brand everywhere.',
        ],
      },
    ],
  },
];
