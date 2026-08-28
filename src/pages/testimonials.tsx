import React, { useState, useMemo } from 'react';
import {
  Star,
  ShieldCheck,
  ThumbsUp,
  Copy,
  Check,
  Search,
  MessageSquarePlus,
  LayoutGrid,
  Columns3,
  List,
  ArrowRight,
  ArrowDown,
  X,
  AlertCircle
} from 'lucide-react';
import PublicPageLayout from '@/components/public-page-layout';
import { APP_SIGNUP } from '@/lib/api';
import { Link } from 'wouter';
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

// ==========================================
// TOAST COMPONENT
// ==========================================
interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="flex items-center gap-3 bg-red-600 text-white px-4 py-2.5 rounded-md border border-red-700 text-xs font-medium shadow-lg shadow-red-600/20">
        <Check className="w-3.5 h-3.5 text-white shrink-0" />
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-2 text-red-200 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// ==========================================
// HEADER COMPONENT
// ==========================================
interface HeaderProps {
  onOpenSubmit: () => void;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSubmit, totalCount }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-red-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Eyebrow */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-red-600 text-white flex items-center justify-center font-bold text-xs tracking-tight shadow-xs shadow-red-600/20">
            <span>T</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-neutral-900 tracking-tight text-base">
                Testimonials
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                / Stories
              </span>
            </div>
          </div>
        </div>

        {/* Center Rating Summary */}
        <div className="hidden md:flex items-center gap-2.5 text-xs text-neutral-500">
          <span className="text-[11px] uppercase tracking-wider text-neutral-400">Global Score</span>
          <div className="flex items-center text-neutral-900 font-semibold gap-1">
            <Star className="w-3.5 h-3.5 fill-red-600 text-red-600" />
            <span className="text-neutral-900 font-semibold">4.9 / 5.0</span>
          </div>
          <span className="text-red-200">â€¢</span>
          <span className="text-neutral-500">{totalCount}+ verified reviews</span>
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <button
            id="btn-write-review"
            onClick={onOpenSubmit}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-medium tracking-wide shadow-xs shadow-red-600/20 transition-all active:scale-[0.98] cursor-pointer"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Submit Review</span>
          </button>
        </div>
      </div>
    </header>
  );
};

// ==========================================
// HERO SECTION COMPONENT
// ==========================================
interface HeroSectionProps {
  onScrollToStories: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToStories
}) => {
  return (
    <section className="relative isolate overflow-hidden pt-16 pb-14 sm:pt-20 sm:pb-16 bg-white border-b border-red-100 dark:border-white/10 dark:bg-zinc-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(239,68,68,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(239,68,68,0.055)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)] dark:bg-[linear-gradient(to_right,rgba(248,113,113,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,113,113,0.07)_1px,transparent_1px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-56 h-[34rem] w-[34rem] rounded-full bg-red-200/45 blur-[110px] dark:bg-red-900/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-rose-200/50 blur-[110px] dark:bg-rose-900/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[58%] top-[-12rem] h-[34rem] w-px rotate-[32deg] bg-gradient-to-b from-transparent via-red-300/70 to-transparent"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-red-600">
            Success Stories
          </span>
          <h1 className="text-4xl font-light leading-[1.08] tracking-tighter text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
            Real businesses using Callacy as their AI receptionist.
          </h1>
          <p className="mt-6 max-w-2xl text-sm font-normal leading-relaxed text-neutral-500 sm:text-base">
            Customer feedback from businesses using Callacy to answer calls, capture leads, book customers, and keep their teams focused on the work.
          </p>
          <button
            id="hero-scroll-btn"
            onClick={onScrollToStories}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-red-600 px-5 py-3 text-xs font-medium tracking-wide text-white shadow-md shadow-red-600/20 transition-all hover:-translate-y-0.5 hover:bg-red-700 active:scale-[0.98]"
          >
            <span>Explore Stories</span>
            <ArrowDown className="h-3.5 w-3.5 text-red-200" />
          </button>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// STATS BANNER COMPONENT
// ==========================================
export const StatsBanner: React.FC = () => {
  const cardStyles = [
    {
      shell: 'border-red-200 bg-gradient-to-br from-red-50 via-white to-rose-50 dark:border-red-900/60 dark:from-red-950/45 dark:via-zinc-950 dark:to-rose-950/30',
      label: 'text-red-600 dark:text-red-400',
      value: 'text-red-950 dark:text-red-100',
      glow: 'bg-red-400',
    },
    {
      shell: 'border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:border-emerald-900/60 dark:from-emerald-950/45 dark:via-zinc-950 dark:to-teal-950/30',
      label: 'text-emerald-700 dark:text-emerald-400',
      value: 'text-emerald-950 dark:text-emerald-100',
      glow: 'bg-emerald-400',
    },
    {
      shell: 'border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:border-violet-900/60 dark:from-violet-950/45 dark:via-zinc-950 dark:to-indigo-950/30',
      label: 'text-violet-700 dark:text-violet-400',
      value: 'text-violet-950 dark:text-violet-100',
      glow: 'bg-violet-400',
    },
    {
      shell: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:border-amber-900/60 dark:from-amber-950/45 dark:via-zinc-950 dark:to-orange-950/30',
      label: 'text-amber-700 dark:text-amber-400',
      value: 'text-amber-950 dark:text-amber-100',
      glow: 'bg-amber-400',
    },
  ];

  return (
    <section className="bg-white py-10 border-b border-red-100 dark:border-white/10 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS_HIGHLIGHTS.map((stat, index) => {
            const style = cardStyles[index];
            return (
              <div
                key={stat.label}
                className={`group relative min-h-40 overflow-hidden rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${style.shell}`}
              >
                <span aria-hidden="true" className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-15 blur-2xl transition-transform duration-300 group-hover:scale-150 ${style.glow}`} />
                <span aria-hidden="true" className={`absolute inset-x-6 top-0 h-0.5 rounded-full ${style.glow}`} />
                <span className={`relative mb-5 block text-[11px] font-bold uppercase tracking-[0.14em] ${style.label}`}>
                  {stat.label}
                </span>
                <div className="relative mt-auto">
                  <div className={`mb-1 text-3xl font-medium tracking-tight ${style.value}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {stat.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// SPOTLIGHT TESTIMONIAL COMPONENT
// ==========================================
interface SpotlightProps {
  testimonial: Testimonial;
  onSelect: (testimonial: Testimonial) => void;
  onCopyQuote: (quote: string) => void;
  copiedId: string | null;
}

export const SpotlightTestimonial: React.FC<SpotlightProps> = ({
  testimonial,
  onSelect,
  onCopyQuote,
  copiedId
}) => {
  const isCopied = copiedId === testimonial.id;

  return (
    <article className="relative bg-white p-8 sm:p-10 border border-red-200/90 shadow-minimal transition-all">
      {/* Top indicator bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-red-100">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
            Featured Highlight
          </span>
          <span className="text-red-200">/</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-xs flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
            Verified Case
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
          <ShieldCheck className="h-3.5 w-3.5 text-red-600" />
          <span>Published customer case study</span>
        </div>
      </div>

      {/* Main Quote & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-2xl sm:text-3xl text-neutral-800 font-light leading-relaxed italic tracking-tight">
            &ldquo;{testimonial.quote}&rdquo;
          </p>

          {testimonial.highlight && (
            <p className="text-xs text-red-600 uppercase tracking-widest font-semibold pt-2">
              Outcome: <span className="text-neutral-700 lowercase font-normal italic">{testimonial.highlight}</span>
            </p>
          )}
        </div>

        {/* Right side Key Impact Metric & Author */}
        <div className="lg:col-span-4 bg-red-50/40 p-6 border border-red-100 flex flex-col justify-between h-full">
          {testimonial.metrics && (
            <div className="mb-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-red-600 mb-1">
                Measured Result
              </div>
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900">
                {testimonial.metrics.value}
              </div>
              <p className="text-xs text-neutral-500 mt-1 font-normal">
                {testimonial.metrics.label}
              </p>
            </div>
          )}

          {/* Author info */}
          <div className="flex items-center gap-3.5 pt-4 border-t border-red-100">
            {testimonial.avatarInitials ? (
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs font-bold shrink-0 border border-red-200">
                {testimonial.avatarInitials}
              </div>
            ) : (
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover border border-red-200 shrink-0"
              />
            )}
            <div>
              <h3 className="font-semibold text-neutral-900 text-sm tracking-tight">
                {testimonial.name}
              </h3>
              <p className="text-xs text-neutral-500 uppercase tracking-wide mt-0.5">
                {testimonial.role}, {testimonial.company}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-red-100">
        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <span>Source: <span className="text-neutral-700 font-medium">{testimonial.source || 'Direct Verified'}</span></span>
          <span>â€¢</span>
          <span>{testimonial.date}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onCopyQuote(testimonial.quote)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:text-red-600 transition-colors cursor-pointer"
            title="Copy testimonial quote"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-red-600" />
                <span className="text-red-600 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Quote</span>
              </>
            )}
          </button>

          <button
            onClick={() => onSelect(testimonial)}
            className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700 underline underline-offset-4 cursor-pointer transition-colors"
          >
            <span>Read full story</span>
            <ArrowRight className="w-3.5 h-3.5 text-red-600" />
          </button>
        </div>
      </div>
    </article>
  );
};

// ==========================================
// TESTIMONIAL CARD COMPONENT
// ==========================================
interface TestimonialCardProps {
  testimonial: Testimonial;
  layoutMode: LayoutMode;
  onSelect: (testimonial: Testimonial) => void;
  onUpvote: (id: string, e: React.MouseEvent) => void;
  onCopyQuote: (quote: string, id: string) => void;
  isUpvoted: boolean;
  copiedId: string | null;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  layoutMode,
  onSelect,
  onUpvote,
  onCopyQuote,
  isUpvoted: hasUpvoted,
  copiedId
}) => {
  const isCopied = copiedId === testimonial.id;

  if (layoutMode === 'compact') {
    return (
      <article className="bg-white p-4 border border-red-100/90 hover:border-red-300 transition-all shadow-minimal flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-[220px]">
          {testimonial.avatarInitials ? (
            <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 border border-red-200 flex items-center justify-center text-xs font-bold shrink-0">
              {testimonial.avatarInitials}
            </div>
          ) : (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-10 h-10 rounded-full object-cover border border-red-200 shrink-0"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          )}
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-semibold text-neutral-900">
                {testimonial.name}
              </h3>
              {testimonial.verified && (
                <span title="Verified Customer" aria-label="Verified Customer">
                  <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-red-600 shrink-0" />
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400 uppercase tracking-wide">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </div>

        <p className="text-xs text-neutral-600 line-clamp-1 italic max-w-xl flex-1">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
          {testimonial.metrics && (
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-xs">
              {testimonial.metrics.value}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-red-600">
            <ShieldCheck className="h-3.5 w-3.5" /> Verified
          </span>
          <button
            onClick={() => onSelect(testimonial)}
            className="text-xs font-medium text-red-600 hover:text-red-700 underline underline-offset-4 cursor-pointer"
          >
            View
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white p-6 sm:p-8 flex flex-col justify-between border border-red-100/90 hover:border-red-300 transition-all shadow-minimal hover:shadow-xs h-full">
      {/* Top row: Category & Rating */}
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-red-100">
          {/* Category Chip */}
          <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
            {testimonial.category}
          </span>

          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-red-600">
            <ShieldCheck className="h-3.5 w-3.5" /> Verified
          </span>
        </div>

        {/* Main Quote Content */}
        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed italic mb-6">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

      </div>

      {/* Author and Action Row */}
      <div className="flex items-center justify-between gap-3 mt-auto pt-4 border-t border-red-100">
        {/* Author Bio */}
        <div
          onClick={() => onSelect(testimonial)}
          className="flex items-center gap-3 cursor-pointer group min-w-0"
        >
          {testimonial.avatarInitials ? (
            <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 border border-red-200 flex items-center justify-center text-xs font-bold shrink-0">
              {testimonial.avatarInitials}
            </div>
          ) : (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-10 h-10 rounded-full object-cover border border-red-200 shrink-0"
            />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-red-600 transition-colors truncate">
                {testimonial.name}
              </h3>
              {testimonial.verified && (
                <span title="Verified Customer" aria-label="Verified Customer">
                  <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-red-600 shrink-0" />
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400 uppercase tracking-wide truncate">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={(e) => onUpvote(testimonial.id, e)}
            title={hasUpvoted ? 'Upvoted' : 'Helpful'}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs transition-colors cursor-pointer rounded-xs ${
              hasUpvoted
                ? 'bg-red-600 text-white font-medium shadow-xs shadow-red-600/20'
                : 'bg-white hover:bg-red-50 text-neutral-700 hover:text-red-700 border border-red-200'
            }`}
          >
            <ThumbsUp className={`w-3 h-3 ${hasUpvoted ? 'fill-white' : ''}`} />
            <span>{testimonial.upvotes}</span>
          </button>

          <button
            onClick={() => onCopyQuote(testimonial.quote, testimonial.id)}
            title="Copy quote"
            className="p-1.5 bg-white hover:bg-red-50 text-neutral-500 hover:text-red-600 border border-red-200 transition-colors cursor-pointer rounded-xs"
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5 text-red-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

// ==========================================
// FILTER BAR COMPONENT
// ==========================================
const CATEGORIES: CategoryType[] = [
  'All',
  'Electrical Services',
  'Insurance',
  'Real Estate',
  'Auto Repair',
  'Locksmith',
  'Car Wash'
];

interface FilterBarProps {
  activeCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedRating: number | null;
  onRatingChange: (rating: number | null) => void;
  layoutMode: LayoutMode;
  onLayoutModeChange: (mode: LayoutMode) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalFilteredCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  selectedRating,
  onRatingChange,
  layoutMode,
  onLayoutModeChange,
  sortBy,
  onSortChange,
  totalFilteredCount
}) => {
  return (
    <div className="space-y-4">
      {/* Category Pills & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Scroll Container */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none border-b border-red-100 sm:border-b-0">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-md text-xs tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-red-600 text-white font-medium shadow-xs shadow-red-600/20'
                    : 'text-neutral-600 hover:text-red-600 hover:bg-red-50/60 border border-neutral-200/80'
                }`}
              >
                {cat === 'All' ? 'All Stories' : cat}
              </button>
            );
          })}
        </div>

        {/* Search Field */}
        <div className="relative min-w-[260px] md:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search stories, people, companies..."
            className="w-full pl-9 pr-4 py-2 rounded-md bg-white border border-neutral-200 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:border-red-600 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-red-600 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Second Row: Secondary Filters, Sort & View Switches */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-100 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-neutral-400 font-normal">
            Showing <span className="text-red-600 font-semibold">{totalFilteredCount}</span> verified customer stories
          </span>
        </div>

        {/* Right side controls: Sorting & Layout */}
        <div className="flex items-center gap-3">
          {/* Sorting Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-400 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-white border border-neutral-200 text-neutral-700 px-2.5 py-1 rounded-xs text-xs focus:outline-hidden focus:border-red-600 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="recent">Most Recent</option>
              <option value="most_upvoted">Most Helpful</option>
              <option value="highest_rated">Highest Rated</option>
            </select>
          </div>

          {/* Layout Mode Buttons */}
          <div className="flex items-center border border-neutral-200 p-0.5 rounded-xs bg-white">
            <button
              onClick={() => onLayoutModeChange('grid')}
              title="Grid View"
              className={`p-1.5 rounded-xs transition-colors cursor-pointer ${
                layoutMode === 'grid' ? 'bg-red-600 text-white shadow-xs shadow-red-600/20' : 'text-neutral-400 hover:text-red-600'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onLayoutModeChange('masonry')}
              title="Masonry Wall"
              className={`p-1.5 rounded-xs transition-colors cursor-pointer ${
                layoutMode === 'masonry' ? 'bg-red-600 text-white shadow-xs shadow-red-600/20' : 'text-neutral-400 hover:text-red-600'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onLayoutModeChange('compact')}
              title="Compact View"
              className={`p-1.5 rounded-xs transition-colors cursor-pointer ${
                layoutMode === 'compact' ? 'bg-red-600 text-white shadow-xs shadow-red-600/20' : 'text-neutral-400 hover:text-red-600'
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SUBMIT TESTIMONIAL MODAL
// ==========================================
interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: (newReview: Testimonial) => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop'
];

export const SubmitModal: React.FC<SubmitModalProps> = ({
  isOpen,
  onClose,
  onSubmitSuccess
}) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [quote, setQuote] = useState('');
  const [highlight, setHighlight] = useState('');
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState<'Founders' | 'Engineering' | 'Design & UX' | 'Product' | 'Enterprise'>('Engineering');
  const [avatar, setAvatar] = useState(PRESET_AVATARS[0]);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [showCustomAvatarInput, setShowCustomAvatarInput] = useState(false);
  const [metricValue, setMetricValue] = useState('');
  const [metricLabel, setMetricLabel] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!role.trim()) errs.role = 'Role or Title is required';
    if (!company.trim()) errs.company = 'Company is required';
    if (!quote.trim()) errs.quote = 'Please share your testimonial feedback';
    else if (quote.trim().length < 15) errs.quote = 'Please write at least 15 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newTestimonial: Testimonial = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      role: role.trim(),
      company: company.trim(),
      avatar: customAvatarUrl.trim() || avatar,
      avatarInitials: (!customAvatarUrl && !avatar) ? name.slice(0, 2).toUpperCase() : undefined,
      rating,
      quote: quote.trim(),
      highlight: highlight.trim() || undefined,
      metrics: metricValue.trim() && metricLabel.trim() ? {
        value: metricValue.trim(),
        label: metricLabel.trim()
      } : undefined,
      date: 'Just now',
      category,
      verified: true,
      featured: false,
      upvotes: 1,
      tags: [category, 'Community'],
      source: 'Direct'
    };

    onSubmitSuccess(newTestimonial);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-900/40 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-white border border-red-200 max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 my-8 text-neutral-900 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-red-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-red-600 block mb-1">
              Testimonial Submission
            </span>
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-neutral-900">
              Share your team&apos;s story
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body grid: Form & Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            {/* Rating Selector */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-red-600 mb-1.5">
                Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-red-600 text-red-600'
                          : 'text-neutral-200'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs text-neutral-500 font-medium ml-2">
                  {rating === 5 ? 'Exceptional' : rating === 4 ? 'Great' : rating === 3 ? 'Good' : 'Fair'}
                </span>
              </div>
            </div>

            {/* Name & Role */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="e.g. Sarah Chen"
                  className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
                />
                {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                  Job Role / Title *
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    if (errors.role) setErrors({ ...errors, role: '' });
                  }}
                  placeholder="e.g. Lead Designer"
                  className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
                />
                {errors.role && <p className="text-[11px] text-red-600 mt-1">{errors.role}</p>}
              </div>
            </div>

            {/* Company & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    if (errors.company) setErrors({ ...errors, company: '' });
                  }}
                  placeholder="e.g. Arca"
                  className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
                />
                {errors.company && <p className="text-[11px] text-red-600 mt-1">{errors.company}</p>}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 bg-white focus:outline-hidden focus:border-red-600"
                >
                  <option value="Founders">Founders & Execs</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Design & UX">Design & UX</option>
                  <option value="Product">Product Management</option>
                  <option value="Enterprise">Enterprise Scale</option>
                </select>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                Your Feedback & Experience *
              </label>
              <textarea
                rows={3}
                value={quote}
                onChange={(e) => {
                  setQuote(e.target.value);
                  if (errors.quote) setErrors({ ...errors, quote: '' });
                }}
                placeholder="The attention to detail in the interface is simply breathtaking. It has completely transformed our workflow."
                className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
              />
              {errors.quote && <p className="text-[11px] text-red-600 mt-1">{errors.quote}</p>}
            </div>

            {/* Highlight quote */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
                Headline or Key Highlight (Optional)
              </label>
              <input
                type="text"
                value={highlight}
                onChange={(e) => setHighlight(e.target.value)}
                placeholder="e.g. Cut review cycles in half"
                className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
              />
            </div>

            {/* Measurable Metric */}
            <div className="p-3.5 bg-red-50/40 border border-red-100">
              <label className="block text-[10px] uppercase tracking-widest font-bold text-red-600 mb-2">
                Measurable Impact Metric (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={metricValue}
                  onChange={(e) => setMetricValue(e.target.value)}
                  placeholder="Metric (e.g. +300% or 12 hrs/wk)"
                  className="px-3 py-1.5 rounded-md border border-neutral-200 bg-white text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
                />
                <input
                  type="text"
                  value={metricLabel}
                  onChange={(e) => setMetricLabel(e.target.value)}
                  placeholder="Description (e.g. Design Velocity)"
                  className="px-3 py-1.5 rounded-md border border-neutral-200 bg-white text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
                />
              </div>
            </div>

            {/* Avatar Picker */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                  Profile Photo
                </label>
                <button
                  type="button"
                  onClick={() => setShowCustomAvatarInput(!showCustomAvatarInput)}
                  className="text-[11px] text-neutral-400 hover:text-red-600 underline cursor-pointer"
                >
                  {showCustomAvatarInput ? 'Use Presets' : 'Custom Image URL'}
                </button>
              </div>

              {showCustomAvatarInput ? (
                <input
                  type="url"
                  value={customAvatarUrl}
                  onChange={(e) => setCustomAvatarUrl(e.target.value)}
                  placeholder="https://example.com/your-photo.jpg"
                  className="w-full px-3.5 py-2 rounded-md border border-neutral-200 text-xs text-neutral-900 focus:outline-hidden focus:border-red-600"
                />
              ) : (
                <div className="flex items-center gap-2.5">
                  {PRESET_AVATARS.map((presetUrl) => (
                    <button
                      type="button"
                      key={presetUrl}
                      onClick={() => setAvatar(presetUrl)}
                      className={`relative rounded-full p-0.5 transition-all cursor-pointer ${
                        avatar === presetUrl
                          ? 'ring-2 ring-red-600 scale-105'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={presetUrl}
                        alt="Preset avatar"
                        className="w-9 h-9 rounded-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex items-center justify-end gap-3 border-t border-red-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-neutral-500 hover:text-neutral-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="submit-review-btn"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-medium tracking-wide shadow-xs shadow-red-600/20 transition-all cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Publish to Wall</span>
              </button>
            </div>
          </form>

          {/* Right Live Preview */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="sticky top-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-red-600 mb-2">
                Live Card Preview
              </div>
              <article className="bg-white p-6 flex flex-col justify-between border border-red-200/90 shadow-minimal">
                {/* Category & Rating */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-red-100">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
                    {category}
                  </span>
                  <div className="flex items-center text-red-600">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-red-600 text-red-600" />
                    ))}
                  </div>
                </div>

                {/* Highlight */}
                {highlight ? (
                  <p className="text-xs text-red-600 uppercase tracking-widest font-semibold mb-2">
                    Outcome: <span className="text-neutral-700 font-normal italic lowercase">{highlight}</span>
                  </p>
                ) : null}

                {/* Quote */}
                <p className="text-sm text-neutral-700 leading-relaxed italic mb-6">
                  &ldquo;{quote || 'The attention to detail in the interface is simply breathtaking. It has completely transformed our workflow.'}&rdquo;
                </p>

                {/* Metric */}
                {metricValue && metricLabel && (
                  <div className="mb-4 p-3 bg-red-50/40 border border-red-100 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-red-600">{metricLabel}</span>
                    <span className="text-xs font-semibold text-neutral-900">
                      {metricValue}
                    </span>
                  </div>
                )}

                {/* Author */}
                <div className="pt-4 border-t border-red-100 flex items-center gap-3">
                  <img
                    src={customAvatarUrl || avatar}
                    alt="Preview avatar"
                    className="w-10 h-10 rounded-full object-cover border border-red-200"
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      <h3 className="text-xs font-semibold text-neutral-900">
                        {name || 'Sarah Chen'}
                      </h3>
                      <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                    </div>
                    <p className="text-xs text-neutral-400 uppercase tracking-wide">
                      {role || 'Lead Designer'}, {company || 'Arca'}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// TESTIMONIAL DETAIL MODAL
// ==========================================
interface DetailModalProps {
  testimonial: Testimonial | null;
  onClose: () => void;
  onCopyQuote: (quote: string, id: string) => void;
  copiedId: string | null;
}

export const TestimonialDetailModal: React.FC<DetailModalProps> = ({
  testimonial,
  onClose,
  onCopyQuote,
  copiedId
}) => {
  if (!testimonial) return null;
  const isCopied = copiedId === testimonial.id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-neutral-900/40 backdrop-blur-xs">
      <div
        className="relative bg-white border border-red-200 max-w-2xl w-full p-6 sm:p-8 text-neutral-900 my-8 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-red-100 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
              {testimonial.category}
            </span>
            {testimonial.verified && (
              <>
                <span className="text-red-200">/</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                  Verified Case
                </span>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-5 flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
          <ShieldCheck className="h-3.5 w-3.5 text-red-600" />
          <span>Feedback published in a full Callacy case study</span>
        </div>

        {/* Full Quotation */}
        <div className="mb-6">
          <p className="text-xl sm:text-2xl text-neutral-800 font-light italic leading-relaxed tracking-tight">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
        </div>

        {/* Highlight Banner */}
        {testimonial.highlight && (
          <div className="p-3 bg-red-50/40 border border-red-100 mb-6 text-xs text-neutral-700">
            <span className="font-bold uppercase tracking-wider text-[10px] text-red-600 block mb-0.5">Key Outcome</span>
            {testimonial.highlight}
          </div>
        )}

        {/* Metrics Banner */}
        {testimonial.metrics && (
          <div className="p-4 bg-red-50/40 border border-red-100 flex items-center justify-between mb-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-red-600 block mb-0.5">
                Measurable Impact
              </span>
              <div className="text-xs text-neutral-600 font-normal">{testimonial.metrics.label}</div>
            </div>
            <div className="text-2xl font-light tracking-tight text-neutral-900">
              {testimonial.metrics.value}
            </div>
          </div>
        )}

        {/* Author Bio & Date */}
        <div className="pt-5 border-t border-red-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {testimonial.avatarInitials ? (
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 border border-red-200 flex items-center justify-center text-xs font-bold shrink-0">
                {testimonial.avatarInitials}
              </div>
            ) : (
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover border border-red-200 shrink-0"
              />
            )}
            <div>
              <h3 className="font-semibold text-neutral-900 text-sm">
                {testimonial.name}
              </h3>
              <p className="text-xs text-neutral-400 uppercase tracking-wide">
                {testimonial.role}, {testimonial.company}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {testimonial.story && (
              <Link
                href={testimonial.story}
                className="inline-flex items-center gap-1.5 border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-50"
              >
                Read Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <button
              onClick={() => onCopyQuote(testimonial.quote, testimonial.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:text-red-600 border border-red-200 hover:border-red-300 transition-colors cursor-pointer"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-red-600" />
                  <span className="text-red-600 font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Quote</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white shadow-xs shadow-red-600/20 transition-colors cursor-pointer rounded-xs"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// FOOTER COMPONENT
// ==========================================
interface FooterProps {
  onOpenSubmit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSubmit }) => {
  return (
    <footer className="bg-white border-t border-red-100 pt-16 pb-12 text-neutral-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bottom CTA Card */}
        <div className="bg-white border border-red-200/90 shadow-minimal p-8 sm:p-12 text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold uppercase tracking-widest text-red-600 block mb-3">
            Contribute Your Story
          </span>
          <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-900 mb-3">
            Join leaders scaling their infrastructure
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto mb-8 font-normal leading-relaxed">
            Share how your team improved velocity, reliability, and design polish. Your story will inspire thousands of builders.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenSubmit}
              className="px-5 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white font-medium text-xs tracking-wide shadow-xs shadow-red-600/20 transition-all cursor-pointer"
            >
              Submit a Testimonial
            </button>
            <a
              href="#stories-section"
              className="px-5 py-2 rounded-md bg-white hover:bg-red-50 text-neutral-800 hover:text-red-700 border border-red-200 font-medium text-xs tracking-wide transition-colors"
            >
              Browse All Stories
            </a>
          </div>
        </div>

        {/* Footer info bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-red-100 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-wider uppercase text-neutral-900 text-[11px]">Testimonials</span>
            <span className="text-red-300">/</span>
            <span>Verified Customer Stories</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-neutral-400">
            <span>Red & White Theme</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(CASE_STUDY_TESTIMONIALS);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [upvotedIds, setUpvotedIds] = useState<Set<string>>(new Set());

  // Modals & UI States
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Spotlight featured story
  const spotlightItem = useMemo(() => {
    return testimonials.find((t) => t.featured) || testimonials[0];
  }, [testimonials]);

  // Filter & Sort Logic
  const filteredTestimonials = useMemo(() => {
    return testimonials
      .filter((item) => {
        // Category filter
        if (activeCategory !== 'All' && item.category !== activeCategory) {
          return false;
        }

        // Rating filter
        if (selectedRating !== null && item.rating < selectedRating) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchName = item.name.toLowerCase().includes(query);
          const matchCompany = item.company.toLowerCase().includes(query);
          const matchQuote = item.quote.toLowerCase().includes(query);
          const matchRole = item.role.toLowerCase().includes(query);
          const matchTag = item.tags.some((t) => t.toLowerCase().includes(query));

          if (!matchName && !matchCompany && !matchQuote && !matchRole && !matchTag) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'featured') {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.upvotes - a.upvotes;
        }
        if (sortBy === 'most_upvoted') {
          return b.upvotes - a.upvotes;
        }
        if (sortBy === 'highest_rated') {
          return b.rating - a.rating;
        }
        return 0;
      });
  }, [testimonials, activeCategory, searchQuery, selectedRating, sortBy]);

  // Handle Upvote toggle
  const handleUpvote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setUpvotedIds((prev) => {
      const next = new Set(prev);
      const isAlreadyUpvoted = next.has(id);

      setTestimonials((current) =>
        current.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              upvotes: isAlreadyUpvoted ? item.upvotes - 1 : item.upvotes + 1
            };
          }
          return item;
        })
      );

      if (isAlreadyUpvoted) {
        next.delete(id);
        showToast('Upvote removed');
      } else {
        next.add(id);
        showToast('Thank you for your feedback!');
      }

      return next;
    });
  };

  // Copy Quote helper
  const handleCopyQuote = (quoteText: string, id?: string) => {
    navigator.clipboard.writeText(`"${quoteText}"`);
    if (id) setCopiedId(id);
    showToast('Quote copied to clipboard!');
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  // Trigger temporary toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add new submission
  const handleAddTestimonial = (newReview: Testimonial) => {
    setTestimonials((prev) => [newReview, ...prev]);
    showToast('Your review has been published!');
  };

  const handleScrollToStories = () => {
    document.getElementById('stories-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PublicPageLayout
      title="Customer Testimonials | What Businesses Say About Callacy"
      description="Discover customer stories and verified reviews from teams using Callacy to improve their workflows and customer experience."
    >
      <style>{`
        .dark .testimonials-page { background: #09090b; color: #f4f4f5; }
        .dark .testimonials-page .bg-white { background-color: #111113; }
        .dark .testimonials-page .text-neutral-900,
        .dark .testimonials-page .text-neutral-800,
        .dark .testimonials-page .text-neutral-700 { color: #f4f4f5; }
        .dark .testimonials-page .text-neutral-500 { color: #a1a1aa; }
        .dark .testimonials-page .text-neutral-400 { color: #71717a; }
        .dark .testimonials-page .border-neutral-200,
        .dark .testimonials-page .border-red-100 { border-color: rgba(255,255,255,.1); }
        .dark .testimonials-page .border-red-200 { border-color: rgba(239,68,68,.28); }
        .dark .testimonials-page .bg-red-50 { background-color: rgba(127,29,29,.22); }
        .dark .testimonials-page input,
        .dark .testimonials-page textarea,
        .dark .testimonials-page select {
          background-color: #18181b;
          border-color: rgba(255,255,255,.12);
          color: #f4f4f5;
          color-scheme: dark;
        }
        .dark .testimonials-page input::placeholder,
        .dark .testimonials-page textarea::placeholder { color: #71717a; }
      `}</style>
      <div className="testimonials-page min-h-screen bg-white text-neutral-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col font-sans transition-colors">

      {/* Hero Section */}
      <HeroSection
        onScrollToStories={handleScrollToStories}
      />

      {/* Statistics Highlights Banner */}
      <StatsBanner />

      {/* Main Container */}
      <main id="stories-section" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
        {/* Spotlight Featured Testimonial */}
        {spotlightItem && (
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-600">
                Featured Impact Story
              </span>
            </div>
            <SpotlightTestimonial
              testimonial={spotlightItem}
              onSelect={setSelectedTestimonial}
              onCopyQuote={(q) => handleCopyQuote(q, spotlightItem.id)}
              copiedId={copiedId}
            />
          </div>
        )}

        {/* Section Header & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-900">
              Customer Stories
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              Browse verified AI receptionist feedback by industry, customer, or business outcome.
            </p>
          </div>
          <button
            onClick={() => setIsSubmitOpen(true)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white hover:bg-red-50 text-neutral-800 hover:text-red-600 text-xs font-medium border border-neutral-200 hover:border-red-200 transition-all cursor-pointer"
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-red-600" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Interactive Filter & View Bar */}
        <div className="mb-8">
          <FilterBar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedRating={selectedRating}
            onRatingChange={setSelectedRating}
            layoutMode={layoutMode}
            onLayoutModeChange={setLayoutMode}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalFilteredCount={filteredTestimonials.length}
          />
        </div>

        {/* Testimonials Display Grid / Masonry / Compact */}
        {filteredTestimonials.length === 0 ? (
          <div className="bg-white border border-red-200 shadow-minimal p-12 text-center my-6 max-w-lg mx-auto">
            <div className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-4 text-red-600">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-1">
              No matching stories found
            </h3>
            <p className="text-xs text-neutral-500 mb-6">
              Try adjusting your search terms or clearing the selected filters to view more customer reviews.
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                  setSelectedRating(null);
                }}
                className="px-4 py-2 rounded-md bg-red-600 text-white text-xs font-medium hover:bg-red-700 shadow-xs shadow-red-600/20 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : (
          <div
            className={
              layoutMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : layoutMode === 'masonry'
                ? 'columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6'
                : 'flex flex-col gap-3'
            }
          >
            {filteredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className={layoutMode === 'masonry' ? 'break-inside-avoid' : ''}
              >
                <TestimonialCard
                  testimonial={testimonial}
                  layoutMode={layoutMode}
                  onSelect={setSelectedTestimonial}
                  onUpvote={handleUpvote}
                  onCopyQuote={handleCopyQuote}
                  isUpvoted={upvotedIds.has(testimonial.id)}
                  copiedId={copiedId}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Closing CTA */}
      <section className="px-4 pb-16 pt-4 sm:px-6 sm:pb-24 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-zinc-950 px-6 py-12 text-white shadow-2xl shadow-red-950/20 sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-red-600/30 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-rose-700/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_right,black,transparent)]"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-red-300">
                Your story starts here
              </span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ready to make every customer conversation count?
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
                Put Callacy to work for your business and experience an AI front desk that answers, qualifies, books, and follows up around the clock.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={APP_SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-500"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-red-400/50 hover:bg-red-500/10"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <TestimonialDetailModal
        testimonial={selectedTestimonial}
        onClose={() => setSelectedTestimonial(null)}
        onCopyQuote={handleCopyQuote}
        copiedId={copiedId}
      />

      {/* Submit Testimonial Modal */}
      <SubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onSubmitSuccess={handleAddTestimonial}
      />

      {/* Toast Notifications */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
      </div>
    </PublicPageLayout>
  );
}
