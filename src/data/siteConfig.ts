import { buildMailtoUrl } from '../utils/mailto';

/**
 * ============================================================================
 * AD FUSION SITE CONFIGURATION
 * Reusable constants for branding assets, profile photo, portfolio samples,
 * contact links, and pre-filled email drafts.
 * Update URLs here without touching UI components.
 * ============================================================================
 */

export const BRAND_IDENTITY = {
  name: 'AD FUSION',
  descriptor: 'Meta Ads + AI Ad Creation',
  eyebrow: 'META ADS & AI CREATIVE SERVICES',
  slogan: 'BUILT AROUND CLIENTS',
  philosophy: 'My niche is the client.',
  positioning:
    'We create, test and manage advertising campaigns using Meta Ads and AI-powered ad creatives tailored to your business.',
  capabilityLine: 'Strategy. Creative production. Testing. Campaign management.',
} as const;

export const BRAND_ASSETS = {
  // Supplied animated brand logo GIF (plays once and rests on the completed AD FUSION frame)
  // Replace this path if you host an updated animated logo file later.
  animatedLogoUrl: '/assets/aistudio/Anima_ia_logo-ului_AD_FUSION_a26d2235.gif',
  // Static final frame extracted from the supplied logo GIF (used for reduced-motion preference)
  staticLogoUrl: '/assets/ad-fusion-logo-static.png',
  // Cropped geometric "A" symbol mark extracted from the supplied logo for header/footer lockups
  markUrl: '/assets/ad-fusion-mark.png',
  // Favicon cropped from the geometric "A" symbol of the supplied logo (also linked in index.html)
  faviconUrl: '/ad-fusion-favicon.png',
} as const;

export const PROFILE_PHOTO = {
  // Replace this URL if updating the founder photograph later.
  src: '/assets/aistudio/victor-profile-photo__1__64ea8634.png',
  alt: 'Founder of AD FUSION',
} as const;

export const CONTACT_EMAIL = 'onofreivictor360@gmail.com';

export const DIRECT_EMAIL_URL = buildMailtoUrl({
  recipient: CONTACT_EMAIL,
});

export const AUDIT_MAILTO_URL = buildMailtoUrl({
  recipient: CONTACT_EMAIL,
  subject: 'Free Meta Ads Audit Request',
  body: [
    'Hello AD FUSION,',
    '',
    'I would like to request a free advertising audit.',
    '',
    'Name:',
    'Business name:',
    'Website:',
    'Facebook page:',
    'Current advertising activity:',
    'Main challenge:',
    'What I would like reviewed:',
    '',
    'Best regards,',
  ].join('\n'),
});

export const PROJECT_ENQUIRY_MAILTO_URL = buildMailtoUrl({
  recipient: CONTACT_EMAIL,
  subject: 'AD FUSION Project Enquiry',
  body: [
    'Hello AD FUSION,',
    '',
    'I would like to discuss Meta Ads and AI advertisement creation for my business.',
    '',
    'Name:',
    'Business:',
    'Website:',
    'Current advertising activity:',
    'What I need help with:',
    '',
    'Best regards,',
  ].join('\n'),
});

export const CONTACT_LINKS = {
  emailAddress: CONTACT_EMAIL,
  emailLabel: 'Email AD FUSION',
  emailUrl: DIRECT_EMAIL_URL,
  projectEnquiryUrl: PROJECT_ENQUIRY_MAILTO_URL,
  linkedin: {
    label: 'Connect on LinkedIn',
    // Replace with an updated LinkedIn URL if needed later.
    url: 'https://www.linkedin.com/in/onofrei-victor-621a0942b/',
    handle: 'Onofrei Victor',
  },
  facebook: {
    label: 'Contact on Facebook',
    // Replace with an updated Facebook URL if needed later.
    url: 'https://www.facebook.com/profile.php?id=61594641362194',
    handle: 'AD FUSION on Facebook',
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Audit', href: '#audit' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export interface PortfolioSample {
  id: string;
  title: string;
  classification: string;
  formatLabel: string;
  summary: string;
  mediaType: 'video' | 'image';
  /**
   * Local asset path under /public/assets/aistudio/.
   * To swap for an external direct-hosted MP4 or image URL later, replace mediaUrl.
   */
  mediaUrl: string;
  posterUrl?: string;
  /**
   * Destination opened in a new tab by the "View Sample" button.
   * Replace with a Google Drive share URL or direct hosted media URL if needed later.
   */
  viewSampleUrl: string;
  aspectRatio: '9:16';
}

export const PORTFOLIO_SAMPLES: PortfolioSample[] = [
  {
    id: 'sample-1',
    title: 'AI Spokesperson Product Ad',
    classification: 'Creative Sample',
    formatLabel: '9:16 Vertical Video',
    summary:
      'AI-generated presenter and product demonstration format with synchronized voice-over, captions and mobile-first pacing.',
    mediaType: 'video',
    // Direct local MP4 asset; replace with a direct hosted MP4 URL if moved to external storage.
    mediaUrl: '/assets/aistudio/PIN-2-1005639791819538987_f42d4db7.mp4',
    posterUrl: '/assets/poster-grow-serum.jpg',
    // Replace with a Google Drive link or hosted preview URL if preferred later.
    viewSampleUrl: '/assets/aistudio/PIN-2-1005639791819538987_f42d4db7.mp4',
    aspectRatio: '9:16',
  },
  {
    id: 'sample-2',
    title: 'AI Product Visual Concept',
    classification: 'Creative Sample',
    formatLabel: '9:16 Vertical Creative',
    summary:
      'High-contrast vertical visual composition built for Meta Stories and Reels placements with clean product framing.',
    mediaType: 'image',
    // Direct local PNG asset; replace with an external hosted image URL if needed later.
    mediaUrl: '/assets/aistudio/Exoceuticals_3a7f329a.png',
    // Replace with a Google Drive link or hosted preview URL if preferred later.
    viewSampleUrl: '/assets/aistudio/Exoceuticals_3a7f329a.png',
    aspectRatio: '9:16',
  },
  {
    id: 'sample-3',
    title: 'AI Motion Product Ad',
    classification: 'Creative Sample',
    formatLabel: '9:16 Vertical Video',
    summary:
      'Short-form vertical AI video variation designed to test direct product presentation and visual hook retention.',
    mediaType: 'video',
    // Direct local MP4 asset; replace with a direct hosted MP4 URL if moved to external storage.
    mediaUrl: '/assets/aistudio/Exoceuticals_38a19f61.mp4',
    posterUrl: '/assets/poster-exo-elevate.jpg',
    // Replace with a Google Drive link or hosted preview URL if preferred later.
    viewSampleUrl: '/assets/aistudio/Exoceuticals_38a19f61.mp4',
    aspectRatio: '9:16',
  },
];

export const ADVERTISING_SYSTEM_PILLARS = [
  '1. We analyse advertising opportunities.',
  '2. We create the advertisements.',
  '3. We test the advertisements.',
  '4. We manage the campaigns.',
  '5. We optimise based on performance.',
] as const;

export const SUPPORTED_INDUSTRIES = [
  'E-commerce stores',
  'Dental clinics',
  'Veterinary clinics',
  'Law firms',
  'Consultants',
  'Real estate agencies',
  'Fitness businesses',
  'Local service providers',
  'Professional service businesses',
  'Physical locations',
  'Online businesses',
] as const;

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Meta Ads Audit',
    description:
      'A focused review of the business, current advertising, campaign structure, creative direction and visible opportunities for improvement.',
    items: [
      'Account and campaign review',
      'Creative analysis',
      'Funnel observations',
      'Clear priority actions',
      'No generic checklist',
    ],
  },
  {
    number: '02',
    title: 'AI Advertisement Creation',
    description:
      'AI-powered advertisements tailored to the client’s business, audience, platform and campaign objectives.',
    items: [
      'AI spokesperson and avatar ads',
      'Product advertisements',
      'Service advertisements',
      'Scripts and hooks',
      'AI voice-overs',
      'Captions and editing',
      'Multiple creative variations',
      'Vertical and platform-ready formats',
    ],
  },
  {
    number: '03',
    title: 'Creative Testing',
    description:
      'Structured creative variations designed to test different messages, hooks, formats and angles instead of relying on one advertisement.',
    items: [
      'Hook variations',
      'Message variations',
      'Visual variations',
      'Calls-to-action',
      'Creative test planning',
      'Iteration based on results',
    ],
  },
  {
    number: '04',
    title: 'Campaign Setup and Management',
    description:
      'Meta Ads campaign setup, monitoring and optimisation aligned with the supplied or newly created advertisements.',
    items: [
      'Campaign structure',
      'Audience testing',
      'Budget allocation',
      'Monitoring',
      'Optimisation',
      'Performance review',
    ],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Step 1',
    title: 'Understand the Business',
    description:
      'We review the offer, audience, existing advertising and the client’s actual objectives.',
  },
  {
    step: 'Step 2',
    title: 'Create the Direction',
    description:
      'We define the campaign angle, message, creative concept and practical testing plan.',
  },
  {
    step: 'Step 3',
    title: 'Produce and Launch',
    description:
      'We create the required AI advertisements and prepare or manage the Meta Ads campaign.',
  },
  {
    step: 'Step 4',
    title: 'Test and Improve',
    description:
      'We review performance, identify useful signals and refine the campaign and creative direction.',
  },
];

export const AUDIT_STEPS = [
  '1. Introduce your business',
  '2. Share your website or Facebook page',
  '3. Explain what you currently advertise',
  '4. Receive the next-step discussion by email',
] as const;

export const AUDIT_PRINCIPLES = [
  'No obligation',
  'No fabricated guaranteed results',
  'No access credentials should be sent through email',
  'Any account review requiring access should use Meta’s official role-based, read-only or appropriate business access method',
] as const;
