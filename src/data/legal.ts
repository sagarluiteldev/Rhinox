import type { LegalSection } from '@/types';
import { siteConfig } from './site';

export const privacyPolicySections: LegalSection[] = [
  {
    heading: 'Information We Collect',
    updated: 'Last Updated: 30th May 2025',
    paragraphs: [
      'We collect only the information necessary to provide you with the best service experience. This includes details you share with us voluntarily such as your name, email, phone number, and project information, as well as limited technical data like your IP address and browsing activity collected through cookies for analytics purposes.',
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
      'Cookies are small files stored on your device. Strictly necessary storage remembers your privacy choices and keeps site navigation reliable. Optional analytics cookies (Google Analytics 4 via Consent Mode v2) and marketing signals remain disabled by default and load only if you explicitly opt in.',
      'You can accept, reject, or customize optional cookies when you first visit, and update or withdraw your consent at any time using the Cookie Settings link in the website footer.',
    ],
  },
  {
    heading: 'Third Party Services',
    paragraphs: [
      'To operate efficiently and deliver the best service possible, we occasionally use reputable third party tools such as analytics, cloud project management platforms, email providers, and secure payment gateways. They are only given access to the data necessary for their service and are contractually obligated to protect it.',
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
      `Your data belongs to you, and you have full control over it. If you would like to review the personal information we have on file, correct outdated details, or request deletion of your data, reach out anytime at ${siteConfig.contactEmail}. Our Kathmandu studio is here to help.`,
    ],
  },
];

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
      'We operate with transparency and fairness when it comes to payments. Most projects require an initial advance payment, typically 30% to 50%, before work begins. The remaining balance is due upon final delivery of assets or completion of agreed project milestones.',
    ],
  },
  {
    heading: 'Cancellation and Termination',
    paragraphs: [
      'You may cancel a project at any time, understanding that the initial deposit is nonrefundable. If cancellation happens after work has begun, the client will be invoiced for work completed up to that point. RhinoxLabs may terminate a project due to prolonged inactivity or breach of agreed payment terms. All completed work and intellectual property rights remain with RhinoxLabs until payment is settled in full.',
    ],
    bullets: [
      'The deposit remains nonrefundable',
      'You will be invoiced for work completed up to the point of cancellation',
      'You will not have rights to use unfinished or unpaid creative materials',
    ],
  },
  {
    heading: 'Confidentiality',
    paragraphs: [
      'We understand that during a project you may share private business information, creative ideas, or strategic materials with us. We treat all such information as strictly confidential and are happy to sign a mutual confidentiality agreement (NDA) whenever needed.',
    ],
  },
  {
    heading: 'Let’s Stay Connected',
    paragraphs: [
      `We believe in open communication and mutual respect. If you have any questions or need clarification about these terms, reach out to us at ${siteConfig.contactEmail} and we’ll be glad to assist.`,
    ],
  },
];
