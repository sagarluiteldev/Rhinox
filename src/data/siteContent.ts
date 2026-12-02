import { asset } from '@/utils'
import type {
  BlogPost,
  FaqItem,
  LegalSection,
  ServicesMap,
  StudioHighlight,
  StudioStat,
  TestimonialItem,
  ToolItem,
  WhyChooseUsItem,
  WorkItem,
} from '@/types'

export const siteConfig = {
  name: 'RhinoxLabs',
  title: 'RhinoxLabs — Creative Design Studio | Kathmandu, Nepal',
  description: 'A Kathmandu-based design partner for sharper digital brands and websites.',
  status: 'Available for New Projects',
  location: 'Kathmandu, Nepal',
  contactEmail: 'hello@rhinoxlabs.com',
}

export const navigationLinks = [
  { label: 'Works', href: '/works' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
]

export const heroAvatars = [
  asset('ref/hero-pill-1.png'),
  asset('b562e2a6cf46c504.png'),
  asset('ref/hero-pill-kathmandu.png'),
]

export const clientLogos = [
  { name: 'Figma', src: asset('tech/figma.svg'), width: 28 },
  { name: 'Framer', src: asset('tech/framer.svg'), width: 25 },
  { name: 'Webflow', src: asset('tech/webflow.svg'), width: 30 },
  { name: 'React', src: asset('tech/react.svg'), width: 30 },
  { name: 'TypeScript', src: asset('tech/typescript.svg'), width: 28 },
  { name: 'Next.js', src: asset('tech/nextdotjs.svg'), width: 28 },
  { name: 'Tailwind CSS', src: asset('tech/tailwindcss.svg'), width: 30 },
  { name: 'Node.js', src: asset('tech/nodedotjs.svg'), width: 28 },
]

export const capabilities: string[] = [
  'Branding',
  'Logo',
  'Website',
  'Illustration',
  'Interface',
  'Strategy',
]

export const testimonials: TestimonialItem[] = [
  {
    index: '01',
    total: '03',
    quote:
      '"Sagar turned our ideas into a sharp, clean brand. Fast, easy, and right on point."',
    author: 'Sujata Karki',
    role: 'Co-founder, HimalTech',
    image: asset('testimonial-1.png'),
  },
  {
    index: '02',
    total: '03',
    quote:
      '"Clear, thoughtful, and fast — Sagar made the whole process effortless."',
    author: 'Rohan Basnet',
    role: 'Creative Director, Patan Studio',
    image: asset('testimonial-2.png'),
  },
  {
    index: '03',
    total: '03',
    quote:
      '"Smart design, smooth delivery. Sagar is great to work with."',
    author: 'Dipesh Thapa',
    role: 'Product Manager, Pokhara Labs',
    image: asset('testimonial-3.png'),
  },
]

export const studioStats: StudioStat[] = [
  { value: '100', suffix: '+', label: 'Finalized Projects' },
  { value: '98', suffix: '%', label: 'Client satisfaction rate' },
  { value: '1', suffix: 'M', label: 'Gross Revenue' },
]

export const works: WorkItem[] = [
  {
    slug: 'archin',
    index: '01',
    name: 'Archin',
    headlineTail: 'Design Studio',
    year: '2025',
    role: 'Lead Designer',
    services: ['Website Design', 'Product Design', 'Branding', 'Development'],
    text: 'We’ve helped businesses across industries achieve their goals. Here are some of our selected works.',
    background: asset('ref/work-archin-bg.png'),
    cover: asset('ref/work-archin-cover.png'),
    heroImage: asset('ref/archin-hero.png'),
    detailImage: asset('ref/archin-detail.png'),
    reviewImage: asset('ref/archin-review.png'),
    categoryLabel: 'Website Design, Branding',
    dateLabel: '30th May 2025',
    discoveryParagraphs: [
      'We began with an in-depth discovery phase, which included a brand audit, competitor research, and collaborative workshops with the studio’s co-founders. Through this process, we uncovered their desire for a calm, structured identity that echoes their architectural way of approach. Together we defined the tone and mood of the brand as clean, grounded, and sophisticated. We then mapped out design directions rooted in architectural geometries, timeless typography, and refined earthy color palettes.',
      'It became evident that their brand needed to be quiet, intelligent, and structured—mirroring the way they approach spatial design. We built a strategy around a concept we called “Architectural Presence”: a blend of clarity, restraint, and identity. This helped steer the direction for both branding and digital design decisions, setting a strong conceptual backbone for all creative work ahead.',
    ],
    creationParagraphs: [
      'The branding phase was rooted in simplicity with intention. We created minimal yet distinctive logomarks that subtly referenced drafting symbols and spatial structure. The logotype used custom letterforms to communicate precision and uniqueness, while the visual systems incorporated grid layouts, white space, and neutral tones to reflect their architectural philosophy.',
      'At the close of the project, we delivered a complete brand kit: logo suite, brand guidelines, stationery design, and fully editable Figma files for social and presentation materials. For the website, we handed over a clean build with documentation and a training session for their internal team, marking a new chapter for Archin where design and communication finally spoke the same language.',
    ],
    clientQuote:
      'RhinoxLabs turned Archin Design Studio’s ideas into a clean brand, perfectly aligned with our vision.',
    clientAuthor: 'John Watson',
    clientRole: 'Founder, Archin Design Studio',
  },
  {
    slug: 'vntnr',
    index: '02',
    name: 'Vntnr',
    headlineTail: 'Wine Merchant',
    year: '2018',
    role: 'Logo Designer',
    services: ['Designing', 'Branding', 'Redesigning', 'Development'],
    text: 'We’ve partnered with businesses across various industries to help them achieve their goals.',
    background: asset('ref/work-vntnr-bg.png'),
    cover: asset('ref/work-vntnr-cover.png'),
    heroImage: asset('ref/work-vntnr-bg.png'),
    detailImage: asset('d47fe53ac3bca339.png'),
    reviewImage: asset('testimonial-2.png'),
    categoryLabel: 'Branding, eCommerce',
    dateLabel: '14th October 2024',
    discoveryParagraphs: [
      'Vntnr needed an identity and digital storefront capable of translating small-batch wine craftsmanship into a modern direct-to-consumer experience. Through tasting-room interviews and packaging audits, we mapped how collectors explore provenance, vintage notes, and subscriptions.',
      'We centered the creative strategy around tactile editorial typography and warm cellar tones—balancing heritage credibility with effortless online discovery and recurring club checkout.',
    ],
    creationParagraphs: [
      'We crafted a sharp geometric wordmark paired with structured tasting cards, custom bottle labels, and modular digital merchandising blocks designed for seasonal releases.',
      'The final handoff included comprehensive brand guidelines, print-ready packaging templates, and a responsive eCommerce design system built to convert first-time tasters into long-term members.',
    ],
    clientQuote:
      'Working with RhinoxLabs elevated our packaging and storefront into something collectors immediately recognize.',
    clientAuthor: 'Claire Laurent',
    clientRole: 'Co-founder, Vntnr',
  },
  {
    slug: 'aeorim',
    index: '03',
    name: 'Aeorim',
    headlineTail: 'Visual Identity',
    year: '2023',
    role: 'Website Designer',
    services: ['Branding', 'Revamp', 'Development', 'Designing'],
    text: 'We’ve collaborated with companies from diverse sectors to turn their visions into reality.',
    background: asset('ref/work-aeorim-bg.png'),
    cover: asset('ref/work-aeorim-cover.png'),
    heroImage: asset('ref/work-aeorim-bg.png'),
    detailImage: asset('1a8a74ea56a58e72.png'),
    reviewImage: asset('testimonial-3.png'),
    categoryLabel: 'Website Revamp, Branding',
    dateLabel: '12th March 2024',
    discoveryParagraphs: [
      'Aeorim approached RhinoxLabs for a full brand refresh and web platform overhaul ahead of their Series A announcement. Their existing digital presence lacked cohesive narrative structure and struggled to showcase multidisciplinary case studies clearly.',
      'Through collaborative sprints with leadership, we streamlined their positioning into an expressive editorial framework highlighting clarity, speed, and measurable product impact.',
    ],
    creationParagraphs: [
      'We rebuilt the typography hierarchy, motion language, and portfolio templates from the ground up—introducing warm terracotta accents against crisp neutral surfaces for immediate visual distinction.',
      'The result was an agile design system and high-performing website delivered ahead of schedule, driving stronger inbound enterprise inquiries from week one.',
    ],
    clientQuote:
      'RhinoxLabs brought clarity and pace to our entire revamp—every detail felt purposeful.',
    clientAuthor: 'Marcus Hale',
    clientRole: 'Head of Design, Aeorim',
  },
]

export const services: ServicesMap = {
  'Web Design': {
    copy: 'We design visually compelling, user-centric websites that blend creativity with functional brand systems from scratch.',
    details: ['UX/UI Design', 'Responsive Layouts', 'Web Development'],
    price: '$250',
    timeline: '1 – 2 Months',
    image: asset('ref/service-web.png'),
  },
  'Brand Design': {
    copy: 'We build bold, cohesive brand identities that leave a lasting impression.',
    details: ['Visual Identity', 'Style Guides', 'Brand Strategy'],
    price: '$130',
    timeline: '1 Month',
    image: asset('73fbf52f7560c5c3.png'),
  },
  'Logo Design': {
    copy: 'Every brand deserves a signature mark. We craft logos that are bold and clear. Let your brand speak without saying a word.',
    details: ['Logo Marks', 'Wordmarks', 'Icon Design'],
    price: '$100',
    timeline: '15 Days',
    image: asset('ref/service-logo.png'),
  },
}

export const servicePageCopy: Record<keyof ServicesMap, string> = {
  'Web Design':
    'We design visually compelling, user-centric website that blend creativity with functional brand from scratch.',
  'Brand Design':
    'From logo to language, we shape your best identity with strategic brand systems that tell your story and stand strong.',
  'Logo Design':
    'Every brand deserves a signature mark. We craft logos that are bold and clear. Let your brand speak without saying a word.',
}

export const studioProfile = {
  ghostTitle: 'Who We Are',
  title: 'Design & Engineering',
  name: 'RhinoxLabs',
  description:
    'RhinoxLabs is a Kathmandu-based creative technology studio partnering with ambitious startups and product teams worldwide. We unite sharp brand systems, intuitive product UI, and modern frontend engineering — shipping standout digital experiences built for scale.',
  image: asset('rhinoxlabs-studio.jpg'),
  orbitImage: asset('rhinoxlabs-seal.svg'),
}

export const studioHighlights: StudioHighlight[] = [
  { title: 'Brand Systems & Visual Identity', meta: '01 · Strategy' },
  { title: 'Product UI/UX & Design Architecture', meta: '02 · Systems' },
  { title: 'Web Platforms & Frontend Engineering', meta: '03 · Build' },
  { title: 'Async Delivery & Rapid Iteration', meta: '04 · Scale' },
]

export const dailyStackTools: ToolItem[] = [
  {
    name: 'Framer - Development',
    badge: 'PRO',
    description:
      'By uniting design, prototyping, and development, the platform empowers creators to craft visually striking, high-performance websites all in one seamless workflow.',
    icon: asset('ref/tool-framer.svg'),
  },
  {
    name: 'Notion - Productivity',
    description:
      'Notion is an all-in-one workspace that combines note-taking, task management and collaboration features with a flexible, customizable interface.',
    icon: asset('ref/tool-notion.svg'),
  },
  {
    name: 'Webflow',
    description:
      'Where design, CMS, and development come together — perfect for building fast and visually rich websites without code.',
    icon: asset('ref/tool-webflow.svg'),
  },
]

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
]

export const faqItems: FaqItem[] = [
  {
    question: 'Why RhinoxLabs instead of a full-time designer?',
    answer:
      'RhinoxLabs gives you senior design thinking from our Kathmandu studio without the hiring process, overhead, or hand-off friction.',
  },
  {
    question: 'Speed of design delivery?',
    answer:
      'Pretty quick! Most designs are delivered in 2–3 business days. We prioritize quality without slowing you down.',
  },
  {
    question: 'What’s the RhinoxLabs progress like?',
    answer:
      'You get a clear project board, direct async updates across timezones, and regular, useful progress milestones.',
  },
  {
    question: 'How to request a design?',
    answer:
      'Send a short brief, a loom, or a rough wireframe. We will turn that starting point into a clean next step.',
  },
  {
    question: 'What if I don’t like the design?',
    answer:
      'Every project includes focused revision rounds, so the work is shaped with you rather than handed over to you.',
  },
  {
    question: 'Are there any refunds?',
    answer:
      'We work in defined phases. If something is not aligned early, we will resolve it before moving forward.',
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: 'bridging-design-development',
    title: 'Bridging Design & Development',
    subtitle: 'Clean UI into seamless code',
    readTime: '2 Min Read',
    image: asset('ref/blog-1.png'),
    categoryLabel: 'Website Design, Development',
    dateLabel: '30th May 2025',
    heroExcerpt:
      'Design isn’t just about looking good — it’s about guiding action, building trust, and communicating value in milliseconds.',
    detailImage: asset('ref/blog-detail.png'),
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
    image: asset('ref/blog-2.png'),
    categoryLabel: 'Performance, Engineering',
    dateLabel: '18th May 2025',
    heroExcerpt:
      'Speed is a visual feature. How typography restraint, compositor-only motion, and clean asset pipelines transform user perception.',
    detailImage: asset('ref/blog-detail.png'),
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
    image: asset('ref/blog-3.png'),
    categoryLabel: 'Conversion, Strategy',
    dateLabel: '8th May 2025',
    heroExcerpt:
      'Strategic hierarchy turns curiosity into action—clarifying product value above the fold without visual clutter.',
    detailImage: asset('ref/blog-detail.png'),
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
    image: asset('ref/blog-4.png'),
    categoryLabel: 'Branding, Systems',
    dateLabel: '24th April 2025',
    heroExcerpt:
      'Why cohesive type, tactile textures, and disciplined spacing turn early-stage products into memorable brands.',
    detailImage: asset('ref/blog-detail.png'),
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
    image: asset('ref/blog-5.png'),
    categoryLabel: 'Architecture, Web',
    dateLabel: '12th April 2025',
    heroExcerpt:
      'Evaluating custom React builds versus no-code stacks depending on team cadence, interactivity, and product roadmap.',
    detailImage: asset('ref/blog-detail.png'),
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
    image: asset('ref/blog-6.png'),
    categoryLabel: 'Craft, UI/UX',
    dateLabel: '29th March 2025',
    heroExcerpt:
      'Micro-interactions, hairline borders, and tactile shadows quietly shape how users trust a brand in the first five seconds.',
    detailImage: asset('ref/blog-detail.png'),
    sections: [
      {
        heading: 'Details Define Trust',
        paragraphs: [
          'When borders align cleanly, interactive buttons respond smoothly, and typography breathes across every breakpoint, visitors instinctively trust the craft behind your product.',
        ],
      },
    ],
  },
]

export const privacyPolicySections: LegalSection[] = [
  {
    heading: 'Information We Collect',
    updated: 'Last Updated: 30th May 2025',
    paragraphs: [
      'We collect only the information necessary to provide you with the best service experience. This includes details you share with us voluntarily such as your name, email, phone number, and project-related information — as well as limited technical data like your IP address and browsing activity collected through cookies for analytics purposes.',
    ],
    bullets: [
      'Basic contact info (name, email, phone) when you reach out',
      'Project details you share during collaboration',
      'Website usage data (cookies, IP address, browser type) for analytics',
    ],
  },
  {
    heading: 'How We Use Your Information',
    paragraphs: [
      'The information we collect is used strictly to improve your experience with our studio. We use your contact details to respond to inquiries, follow up on project discussions, share proposals or invoices, and deliver services effectively. Internally, we may analyze anonymized user behavior to enhance our website’s performance and usability. You won’t receive marketing emails from us unless you explicitly opt in, and we never sell or trade your personal information to outside parties.',
    ],
  },
  {
    heading: 'Cookies Technologies',
    paragraphs: [
      'Cookies are small files stored on your device that help us understand how you interact with our website. We use them to analyze and measure traffic and tailor your browsing experience. You can choose to disable or manage cookies through your browser settings at any time; disabling cookies may limit some site functionality, but it won’t prevent access to most of our content.',
    ],
  },
  {
    heading: 'Third-Party Services',
    paragraphs: [
      'To operate efficiently and deliver the best service possible, we occasionally use reputable third-party tools such as analytics, cloud project management platforms, email providers, and secure payment gateways. They are only given access to the data necessary for their service and are contractually obligated to protect it.',
    ],
    bullets: [
      'Google Analytics (for website insights)',
      'Payment processors (for invoicing)',
      'Cloud platforms (for project collaboration)',
    ],
  },
  {
    heading: 'Your Rights',
    paragraphs: [
      'Your data belongs to you, and you have full control over it. If you’d like to review the personal information we have on file, correct outdated details, or request deletion of your data, reach out anytime at hello@rhinoxlabs.com — our Kathmandu studio is here to help.',
    ],
  },
]

export const termsSections: LegalSection[] = [
  {
    heading: 'Terms of Services',
    updated: 'Last Updated: 30th May 2025',
    paragraphs: [
      'We provide a range of creative services, which may include branding, logo design, web design, strategy, digital assets, and consultation. The exact scopes, deliverables, and timeline of each project will be clearly outlined in a project proposal or agreement before any work begins.',
    ],
    bullets: [
      'Brand identity and logo design',
      'Web design and development',
      'Print and packaging',
      'Design & social media content creation',
    ],
  },
  {
    heading: 'Payments and Invoicing',
    paragraphs: [
      'We operate with transparency and fairness when it comes to payments. Most projects require an initial advance payment—typically 30% to 50%—before work begins. The remaining balance is due upon final delivery of assets or completion of agreed project milestones.',
    ],
  },
  {
    heading: 'Cancellation and Termination',
    paragraphs: [
      'You may cancel a project at any time, understanding that the initial deposit is non-refundable. If cancellation happens after work has begun, the client will be invoiced for work completed up to that point. RhinoxLabs may terminate a project due to prolonged non-responsiveness or breach of agreed payment terms. All completed work and intellectual property rights remain with RhinoxLabs until payment is settled in full.',
    ],
    bullets: [
      'The deposit remains non-refundable',
      'You will be invoiced for work completed up to the point of cancellation',
      'You will not have rights to use unfinished or unpaid creative materials',
    ],
  },
  {
    heading: 'Confidentiality',
    paragraphs: [
      'We understand that during a project you may share private business information, creative ideas, or strategic materials with us. We treat all such information as strictly confidential and are happy to sign a mutual Non-Disclosure Agreement (NDA) whenever needed.',
    ],
  },
  {
    heading: 'Let’s Stay Connected',
    paragraphs: [
      'We believe in open communication and mutual respect. If you have any questions or need clarification about these terms, reach out to us at hello@rhinoxlabs.com and we’ll be glad to assist.',
    ],
  },
]

export const tickers = {
  heroOrange: ['Website Design', 'Brand Design', 'Logo Design'],
  heroDark: ['Kathmandu, Nepal', '10 Years of Experience', 'Over 100 Customers'],
  services: ['Brand Design', 'Website Design', 'Logo Design'],
  contactEmail: ['hello@rhinoxlabs.com', 'hello@rhinoxlabs.com', 'hello@rhinoxlabs.com'],
}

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
}
