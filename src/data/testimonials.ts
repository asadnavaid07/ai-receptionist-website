/* Testimonial data, lifted out of pages/testimonials.tsx so the landing page's
   marquee can read it without importing that page's ~1800 lines of UI. The
   page re-exports everything here, so its own imports are unchanged. */
import { STUDIES } from '@/data/case-studies';

// ==========================================
// TYPES
// ==========================================
export type TestimonialCategory = 'Electrical Services' | 'Insurance' | 'Real Estate' | 'Auto Repair' | 'Locksmith' | 'Car Wash' | 'Founders' | 'Engineering' | 'Design & UX' | 'Product' | 'Enterprise';
export type CategoryType = 'All' | TestimonialCategory;

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  companyDomain?: string;
  avatar: string;
  rating: number; // 1 to 5
  quote: string;
  highlight?: string;
  metrics?: {
    label: string;
    value: string;
  };
  date: string;
  category: TestimonialCategory;
  verified: boolean;
  featured?: boolean;
  upvotes: number;
  tags: string[];
  source?: 'Case Study' | 'G2' | 'Twitter' | 'ProductHunt' | 'Direct' | 'Trustpilot';
  avatarInitials?: string;
  story?: string;
}

export type SortOption = 'featured' | 'recent' | 'highest_rated' | 'most_upvoted';
export type LayoutMode = 'grid' | 'masonry' | 'compact';

// ==========================================
// STATIC DATA
// ==========================================
export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'Linearis Cloud',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'The level of craftsmanship and architectural clarity completely changed how our core team ships features. What used to take two sprints of complex backend glue code now takes an afternoon. Our build cycles went from 45 minutes down to 3 minutes.',
    highlight: 'Build cycles went from 45 minutes down to 3 minutes',
    metrics: {
      value: '15x Faster',
      label: 'Build & Deploy Pipeline'
    },
    date: '3 days ago',
    category: 'Engineering',
    verified: true,
    featured: true,
    upvotes: 84,
    tags: ['Architecture', 'Speed', 'DevOps'],
    source: 'G2'
  },
  {
    id: 'test-2',
    name: 'Marcus Vance',
    role: 'Co-Founder & CEO',
    company: 'Vanguard Capital',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'Switching our customer portal to this infrastructure immediately eliminated our churn bottlenecks. Our enterprise clients consistently praise the responsiveness and pristine interface. It gave us instant credibility with Fortune 500 partners.',
    highlight: 'Instant credibility with Fortune 500 partners',
    metrics: {
      value: '+215%',
      label: 'Annual Contract Value'
    },
    date: '1 week ago',
    category: 'Founders',
    verified: true,
    featured: true,
    upvotes: 62,
    tags: ['Enterprise Growth', 'B2B SaaS', 'Retention'],
    source: 'ProductHunt'
  },
  {
    id: 'test-3',
    name: 'Sophia Chen',
    role: 'Head of Product Design',
    company: 'Aether Labs',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'Rarely do you find an experience that respects white space and typographical hierarchy with this level of precision. The attention to micro-interactions and layout balance makes working within the system feel seamless and enjoyable every single day.',
    highlight: 'Micro-interactions and layout balance feel seamless',
    metrics: {
      value: '99.4%',
      label: 'User Delight Score'
    },
    date: '2 weeks ago',
    category: 'Design & UX',
    verified: true,
    featured: false,
    upvotes: 49,
    tags: ['Design System', 'Typography', 'UX'],
    source: 'Direct'
  },
  {
    id: 'test-4',
    name: 'David K. Larson',
    role: 'Chief Technology Officer',
    company: 'Monolith Financial',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'Security and compliance checks were passed without a single red flag from our rigorous internal auditing board. The platform is rock solid, resilient under heavy traffic surges, and impeccably engineered.',
    highlight: 'Rock solid and passed audit without a single red flag',
    metrics: {
      value: '99.99%',
      label: 'Guaranteed Uptime'
    },
    date: '2 weeks ago',
    category: 'Enterprise',
    verified: true,
    featured: false,
    upvotes: 38,
    tags: ['Fintech', 'SOC2 Compliant', 'Scalability'],
    source: 'Trustpilot'
  },
  {
    id: 'test-5',
    name: 'Amara Okafor',
    role: 'Principal Product Manager',
    company: 'ScribeFlow',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'We replaced four separate fragmented tools with this unified platform. Onboarding new team members went from two weeks of training to literally twenty minutes of intuitive self-service. Our entire roadmap accelerated.',
    highlight: 'Onboarding went from two weeks to 20 minutes',
    metrics: {
      value: '-75%',
      label: 'Onboarding Time'
    },
    date: '3 weeks ago',
    category: 'Product',
    verified: true,
    featured: false,
    upvotes: 41,
    tags: ['Productivity', 'Roadmap', 'Efficiency'],
    source: 'G2'
  },
  {
    id: 'test-6',
    name: 'Julian Sterling',
    role: 'Lead Frontend Architect',
    company: 'Kroma Digital',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'The documentation is pure clarity, and the API surface is thoughtful and predictable. You can tell this was built by developers who obsess over developer ergonomics and zero runtime bloat.',
    highlight: 'Developer ergonomics and zero runtime bloat',
    metrics: {
      value: '42 kB',
      label: 'Ultra-Lean Bundle Size'
    },
    date: '1 month ago',
    category: 'Engineering',
    verified: true,
    featured: false,
    upvotes: 55,
    tags: ['Developer Experience', 'Performance'],
    source: 'Twitter'
  },
  {
    id: 'test-7',
    name: 'Claire Beauchamp',
    role: 'Founder & Managing Director',
    company: 'Atelier Studio',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'Our agency delivers high-end bespoke client experiences, and this tool enables us to deliver white-glove quality on every single deliverable. The feedback from our luxury brand clients has been unanimous praise.',
    highlight: 'Enables us to deliver white-glove quality every time',
    metrics: {
      value: '4.98 / 5',
      label: 'Client Review Rating'
    },
    date: '1 month ago',
    category: 'Founders',
    verified: true,
    featured: false,
    upvotes: 29,
    tags: ['Agency', 'Client Satisfaction'],
    source: 'Direct'
  },
  {
    id: 'test-8',
    name: 'Hiroshi Tanaka',
    role: 'Staff UX Researcher',
    company: 'Pulse Dynamics',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'Our accessibility audits scored 100/100 across screen readers, high-contrast monitors, and keyboard navigation. Finding an interface this visually elegant that also adheres strictly to WCAG guidelines is extraordinary.',
    highlight: 'Accessibility audits scored 100/100',
    metrics: {
      value: '100%',
      label: 'WCAG AAA Compliance'
    },
    date: '1 month ago',
    category: 'Design & UX',
    verified: true,
    featured: false,
    upvotes: 36,
    tags: ['Accessibility', 'Inclusive Design'],
    source: 'G2'
  },
  {
    id: 'test-9',
    name: 'Rachel Zimmerman',
    role: 'Director of Global Operations',
    company: 'Apex Logistics',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=256&auto=format&fit=crop',
    rating: 5,
    quote: 'Managing distributed workflows across 14 time zones used to be chaotic. The real-time synchronization and transparent activity feeds kept our 450-person department perfectly aligned without endless status meetings.',
    highlight: '450-person department aligned without endless status meetings',
    metrics: {
      value: '18 hrs',
      label: 'Saved Per Member / Mo'
    },
    date: '2 months ago',
    category: 'Enterprise',
    verified: true,
    featured: false,
    upvotes: 27,
    tags: ['Operations', 'Global Teams', 'Sync'],
    source: 'ProductHunt'
  }
];

const CASE_STUDY_CUSTOMERS = [
  { name: 'David Lavender', role: 'CEO', company: 'Daven Electric', initials: 'DL', avatar: '/casepictures/david-lavender-callacy-2.webp' },
  { name: 'Laurie Branch', role: 'CEO', company: 'Ironpeak', initials: 'LB', avatar: '/casepictures/laurie-branch-callacy.webp' },
  { name: 'Damian Eales', role: 'CEO', company: 'Realtor.com', initials: 'DE', avatar: '' },
  { name: 'Jim Eicher', role: 'Owner', company: "Moser's Motors", initials: 'JE', avatar: '' },
  { name: 'Daniel', role: 'Owner', company: 'Master Locksmith Oxnard', initials: 'D', avatar: '' },
  { name: 'Victor Odermat', role: 'Owner', company: 'Brown Bear Car Wash', initials: 'VO', avatar: '' },
] as const;

export const CASE_STUDY_TESTIMONIALS: Testimonial[] = STUDIES.map((study, index): Testimonial => {
  const customer = CASE_STUDY_CUSTOMERS[index];
  return {
    id: `case-study-${index + 1}`,
    name: customer.name,
    role: customer.role,
    company: customer.company,
    avatar: customer.avatar,
    avatarInitials: customer.avatar ? undefined : customer.initials,
    rating: 5,
    quote: study.quote,
    highlight: study.title,
    metrics: study.results[0],
    date: 'Published customer case study',
    category: study.industry as TestimonialCategory,
    verified: true,
    featured: index === 0,
    upvotes: 0,
    tags: [study.industry, 'AI Receptionist', 'Call Handling', ...study.results.map((result) => result.label)],
    source: 'Case Study',
    story: study.story,
  };
});

export const TRUSTED_COMPANIES = [
  { name: 'Linearis', domain: 'linearis.io' },
  { name: 'Vanguard', domain: 'vanguard.com' },
  { name: 'Aether Labs', domain: 'aether.design' },
  { name: 'Monolith Financial', domain: 'monolith.fin' },
  { name: 'ScribeFlow', domain: 'scribeflow.co' },
  { name: 'Kroma Digital', domain: 'kroma.dev' },
  { name: 'Atelier', domain: 'atelier.paris' }
];

export const STATS_HIGHLIGHTS = [
  { value: '6', label: 'Published Customer Stories', subtext: 'Named businesses with full case studies' },
  { value: '90%', label: 'Call Problem Solved', subtext: 'Reported by Brown Bear Car Wash' },
  { value: '230%', label: 'Business Growth', subtext: "Reported by Moser's Motors" },
  { value: '3 → 9', label: 'Team Growth', subtext: 'Master Locksmith Oxnard' }
];
