import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Sun,
  Moon,
  Stethoscope,
  Building2,
  Landmark,
  Scale,
  GraduationCap,
  ShoppingCart,
  Plane,
  Car,
  Users,
  Globe,
  Wrench,
  Shield,
  Smile,
  Zap,
  Home,
  Lock,
  Wind,
  Droplets,
  Sparkles,
  UtensilsCrossed,
  Hospital,
  Flame,
  Check,
  Music,
  Pause,
} from "lucide-react";
import {
  Phone,
  PhoneCall,
  Calendar,
  UserCheck,
  Headphones,
  Workflow,
  Database,
 
  Bot,
  MessageSquare,
  Mail,
  Clock,
  
  ArrowRight,
  ArrowRightLeft,
  Briefcase,
  FileText,
  Receipt,
  BarChart3,
  Plug,
  Languages,
  ScrollText,
} from "lucide-react";
import {
  Activity,
  BatteryCharging,
  Bone,

  CarFront,
  CircleDot,
  Fan,
  Footprints,
 
  House,
  KeyRound,
  PawPrint,
  
  ShieldCheck,
  SmilePlus,
  BookOpen,
  Newspaper,
  Trophy,
  BookMarked,
  Handshake,
  Hash,

} from "lucide-react";
import { LucideIcon } from "lucide-react";

const APP_BASE = "https://app.callacy.com";

/* ================= ANTHEM ================= */

type AnthemLine = { text: string; section?: boolean };

const ANTHEM_LINES: AnthemLine[] = [
  
  { text: "Phone keeps ringing, I don't even worry,", section: true },
  { text: "Business moving fast, never in a hurry," },
  { text: "Every opportunity knocking at the door," },
  { text: "Callacy got my back, now I'm asking for more." },
  { text: "Midnight, sunrise, working overtime," },
  { text: "Every single customer gets an instant reply," },
  { text: "No stress, no pressure, no call left behind," },
  { text: "Callacy AI got a future-state mind." },
  { text: "Pre-Chorus", section: true },
  { text: "Hands in the air," },
  { text: "We're breaking through," },
  { text: "Building tomorrow," },
  { text: "Something brand new." },
  { text: "Chorus", section: true },
  { text: "Whoa-oh-oh-oh!" },
  { text: "Answer the future," },
  { text: "Answer the call," },
  { text: "Callacy AI standing tall." },
  { text: "Whoa-oh-oh-oh!" },
  { text: "Never stop," },
  { text: "Never fall," },
  { text: "Callacy AI answers it all." },
  { text: "Whoa-oh-oh-oh!" },
  { text: "We're on fire tonight," },
  { text: "Everything feels right," },
  { text: "Callacy AI," },
  { text: "Taking us higher tonight." },
  { text: "Every dream started with a single ring," ,section: true},
  { text: "Now we're turning conversations into everything," },
  { text: "From local businesses to global names," },
  { text: "Callacy AI changing the game." },
  { text: "Fast like lightning, smooth like gold," },
  { text: "Every customer story gets heard and told," },
  { text: "No missed chances, no goodbye," },
  { text: "That's the power of Callacy AI." },
  { text: "Drop", section: true },
  { text: "Hey! Hey! Hey!" },
  { text: "Callacy!" },
  { text: "Hey! Hey! Hey!" },
  { text: "Callacy!" },
  { text: "AI! AI! AI!" },
  { text: "Callacy AI!" },
  { text: "Bridge", section: true },
  { text: "When the world keeps calling," },
  { text: "We'll be there." },
  { text: "When the pressure's rising," },
  { text: "We don't care." },
  { text: "Every voice." },
  { text: "Every dream." },
  { text: "Every moment in between." },
  { text: "Final Chorus", section: true },
  { text: "Whoa-oh-oh-oh!" },
  { text: "Answer the future," },
  { text: "Answer the call," },
  { text: "Callacy AI answers it all." },
  { text: "Whoa-oh-oh-oh!" },
  { text: "Side by side," },
  { text: "We'll never fall," },
  { text: "Callacy AI answers it all." },
  { text: "Callacy AI…" },
  { text: "Callacy AI…" },
  { text: "Callacy AI…" },
];

const ANTHEM2_LINES: AnthemLine[] = [
  { text: "Verse 1", section: true },
  { text: "The clock strikes seven, dinner's cold," },
  { text: "His little girl is five years old," },
  { text: "She's staring through the window pane," },
  { text: "Asking, \"When's Dad coming home again?\"" },
  { text: "His son is holding a soccer ball," },
  { text: "Waiting to show him it all," },
  { text: "A goal he scored for the very first time," },
  { text: "But Dad's still working overtime." },
  { text: "Pre-Chorus", section: true },
  { text: "The phone keeps ringing every night," },
  { text: "Pulling him away from life," },
  { text: "Chasing dreams, building it all," },
  { text: "Living from one call to another call." },
  { text: "Chorus", section: true },
  { text: "Then Callacy AI answered the call," },
  { text: "So he didn't have to lose it all," },
  { text: "The business kept moving, customers smiled," },
  { text: "And he got back time with his child." },
  { text: "Because success isn't just growing fast," },
  { text: "It's making the moments last," },
  { text: "Callacy AI gives time back to you," },
  { text: "For the people who matter most." },
  { text: "Verse 2", section: true },
  { text: "His wife would smile and hide the pain," },
  { text: "Saying, \"Maybe tomorrow will change,\"" },
  { text: "But tomorrow turned to another year," },
  { text: "And memories slowly disappeared." },
  { text: "A birthday cake, a school play too," },
  { text: "Moments he never knew he flew through," },
  { text: "Working hard to build their dreams," },
  { text: "Missing what those dreams should mean." },
  { text: "Pre-Chorus", section: true },
  { text: "Another call, another lead," },
  { text: "Another customer in need," },
  { text: "But every minute spent away," },
  { text: "Was time he'd never get back someday." },
  { text: "Chorus", section: true },
  { text: "Then Callacy AI answered the call," },
  { text: "So he didn't have to lose it all," },
  { text: "Every customer heard a voice," },
  { text: "Every opportunity had a choice." },
  { text: "The business grew stronger every day," },
  { text: "While he watched his kids laugh and play," },
  { text: "Callacy AI gave him something rare," },
  { text: "The freedom to finally be there." },
  { text: "Bridge", section: true },
  { text: "One day your children won't ask," },
  { text: "\"Dad, can you play with me?\"" },
  { text: "One day they'll stop waiting by the door." },
  { text: "And all the money in the world," },
  { text: "Won't buy back one missed bedtime," },
  { text: "One missed hug," },
  { text: "One missed \"I love you.\"" },
  { text: "Final Chorus", section: true },
  { text: "So let Callacy AI answer the call," },
  { text: "While you're there for the moments that matter most of all," },
  { text: "Because businesses are built for a reason," },
  { text: "To create a better life, not miss it." },
  { text: "Every caller answered." },
  { text: "Every opportunity captured." },
  { text: "Every family moment protected." },
  { text: "Callacy AI." },
  { text: "Answer Every Call." },
  { text: "Live Every Moment." },
];

type Anthem = { id: string; title: string; subtitle: string; src: string; lines: AnthemLine[] };

const ANTHEMS: Anthem[] = [
  { id: "business-freedom", title: "Business Freedom", subtitle: "The hustle anthem", src: "/anthem.mpeg", lines: ANTHEM_LINES },
  { id: "family-freedom", title: "Family Freedom", subtitle: "Answer every call. Live every moment.", src: "/anthem2.mpeg", lines: ANTHEM2_LINES },
];

function EqualizerBars({ active = false, className = "" }: { active?: boolean; className?: string }) {
  return (
    <span className={`anthem-eq ${active ? "anthem-eq-on" : ""} ${className}`} aria-hidden="true">
      <span /><span /><span /><span />
    </span>
  );
}

/* ================= TYPES ================= */

type NavItem = {
  name: string;
  href: string;
  icon?: LucideIcon;
  /** Optional subtitle. Only the Resources menu renders this today. */
  description?: string;
};

type NavLink = {
  name: string;
  isDropdown?: boolean;
  isAnchor?: boolean;
  href?: string;
  items?: NavItem[];
};

/* ================= COMPONENT ================= */

const globalIndustries: NavItem[] = [
  // Home Services
  // Healthcare
  { name: "Healthcare", href: "/au/industries/healthcare", icon: Stethoscope },
  { name: "Medical Clinic", href: "/au/industries/medical-clinic", icon: Hospital },
  { name: "Dental", href: "/au/industries/dental", icon: SmilePlus },
  { name: "Chiropractor", href: "/au/industries/chiropractor", icon: Bone },
  { name: "Podiatrist", href: "/au/industries/podiatrist", icon: Footprints },
  { name: "Physiotherapist", href: "/au/industries/physiotherapist", icon: Activity },
  { name: "Vet", href: "/au/industries/vet", icon: PawPrint },
  {name:"Tradies",href:"/au/industries/tradies",icon:Wrench},
  // Professional Services
  { name: "Legal", href: "/au/industries/legal", icon: Scale },
  { name: "Real Estate", href: "/au/industries/real-estate", icon: Building2 },
  { name: "Education", href: "/au/industries/education", icon: GraduationCap },
     { name: "Financial Services", href: "/au/industries/financial-services", icon: Landmark }, 
  // Retail & Hospitality
 
{ name: "E-commerce & Retail", href: "/au/industries/e-commerce", icon: ShoppingCart },
{ name: "Hospitality & Travel", href: "/au/industries/hospital-travel", icon: Plane },
   { name: "Automotive", href: "/au/industries/automotive", icon: Car },
  { name: "Recruitment & HR", href: "/au/industries/recruitment-hr", icon: Users },
   { name: "Government", href: "/au/industries/government", icon: Globe },
  { name: "Security", href: "/au/industries/security", icon: Shield },
  { name: "Tire Shop", href: "/au/industries/tire-shop-owner", icon: CircleDot },
  { name: "Car Wash", href: "/au/industries/car-wash", icon: Droplets },
  { name: "Mechanic shop", href: "/au/industries/mechanic-shop", icon: Wrench },
   { name: "Car Dealership", href: "/au/industries/car-dealership", icon: CarFront },
   { name: "Plumbing", href: "/au/industries/plumbing", icon: Droplets },
   { name: "HVAC", href: "/au/industries/hvac", icon: Wind },
{ name: "Electricians", href: "/au/industries/electrician", icon: Zap },
{ name: "Roofing", href: "/au/industries/roofing", icon: Home },
{ name: "Locksmith", href: "/au/industries/locksmith", icon: Lock },
{ name: "AC Technician", href: "/au/industries/ac-technician", icon: Fan },
{ name: "Gas Fliter", href: "/au/industries/gas-fitter", icon:Flame },
];

const usIndustries: NavItem[] = [
  { name: "Healthcare", href: "/industries/healthcare", icon: Stethoscope },
  { name: "Law Firm", href: "/industries/law-firm", icon: Scale },
  { name: "Real Estate", href: "/industries/real-estate", icon: Building2 },
  { name: "HVAC", href: "/industries/hvac", icon: Wind },
  { name: "Plumbing", href: "/industries/plumbing", icon: Droplets },
  { name: "Education", href: "/industries/education", icon: GraduationCap },
  { name: "Electricians", href: "/industries/electrician", icon: Zap },
  { name: "Roofing", href: "/industries/roofing", icon: Home },
  { name: "Dental", href: "/industries/dental", icon: Smile },
  { name: "Medical Clinic", href: "/industries/medical-clinic", icon: Hospital },
  { name: "Chiropractor", href: "/industries/chiropractor", icon: Bone },
  { name: "Podiatrist", href: "/industries/podiatrist", icon: Footprints },
  { name: "Physiotherapist", href: "/industries/physiotherapist", icon: Activity },
  { name: "Vet", href: "/industries/vet", icon: PawPrint },
  {name:"Tradies",href:"/industries/tradies",icon:Wrench},
  { name: "Locksmith", href: "/industries/locksmith", icon: Lock },
  { name: "Automotive Repair", href: "/industries/automotive", icon: Car },
  { name: "Insurance", href: "/industries/insurance", icon: Shield },
  { name: "Salons & Spa", href: "/industries/salon-and-spa", icon: Sparkles },
  { name: "Restaurants", href: "/industries/restaurants", icon: UtensilsCrossed },
    { name: "Tire Shop", href: "/industries/tire-shop-owner", icon: CircleDot },
  { name: "Car Wash", href: "/industries/car-wash", icon: Droplets },
  { name: "Mechanic shop", href: "/industries/mechanic-shop", icon: Wrench },
   { name: "Car Dealership", href: "/industries/car-dealership", icon: CarFront },
   
];
const solutions: NavItem[] = [
  { name: "AI Receptionist", href: "/au/solutions/ai-receptionist", icon: Workflow },
  { name: "AI Phone Answering", href: "/au/solutions/ai-phone-answering", icon: Phone },
  { name: "AI Outbound Calling", href: "/au/solutions/ai-outbound-calling", icon: PhoneCall },
  { name: "AI Appointment Booking", href: "/au/solutions/ai-appointment-booking", icon: Calendar },
  { name: "AI Lead Qualification", href: "/au/solutions/ai-lead-qualification", icon: UserCheck },
  { name: "AI Customer Support", href: "/au/solutions/ai-customer-support", icon: Headphones },
  { name: "AI Workflow Automation", href: "/au/solutions/ai-workflow-automation", icon: Workflow },
  { name: "AI CRM Platform", href: "/au/solutions/ai-crm-platform", icon: Database },
  { name: "AI Call Center", href: "/au/solutions/ai-call-center", icon: Building2 },
  { name: "AI Custom Agents", href: "/au/solutions/ai-custom-agents", icon: Bot },
  { name: "AI Text Messaging", href: "/au/solutions/ai-text-messaging", icon: MessageSquare },
  
  { name: "Automated Email", href: "/au/solutions/automated-email", icon: Mail },
  { name: "Smart Scheduling", href: "/au/solutions/smart-scheduling", icon: Clock },
  { name: "Customer CRM", href: "/au/solutions/customer-crm", icon: Users },
  { name: "Train Your Agent", href: "/au/solutions/train-your-agent", icon: GraduationCap },
  { name: "Live Call Transfers", href: "/au/solutions/live-call-transfer", icon: ArrowRightLeft },
  { name: "Jobs Manager", href: "/au/solutions/jobs-manager", icon: Briefcase },
  { name: "Automated Invoicing", href: "/au/solutions/automated-invoicing", icon: Receipt },
  { name: "Automated Quoting", href: "/au/solutions/automated-quoting", icon: FileText },
  { name: "Analytics Dashboard", href: "/au/solutions/analytics-dashboard", icon: BarChart3 },
  { name: "API Integrations", href: "/au/solutions/api-integrations", icon: Plug },
  { name: "Multilingual Support", href: "/au/solutions/multilingual-support", icon: Languages },
  { name: "Call Transcripts", href: "/au/solutions/call-transcript", icon: ScrollText },
  { name: "AI Communication Platform", href: "/au/solutions/ai-communication-platform", icon: MessageSquare },
];
const usSolutions: NavItem[] = [
  { name: "AI Receptionist", href: "/solutions/ai-receptionist", icon: Workflow },
  { name: "AI Phone Answering", href: "/solutions/ai-phone-answering", icon: Phone },
  { name: "AI Outbound Calling", href: "/solutions/ai-outbound-calling", icon: PhoneCall },
  { name: "AI Appointment Booking", href: "/solutions/ai-appointment-booking", icon: Calendar },
  { name: "AI Lead Qualification", href: "/solutions/ai-lead-qualification", icon: UserCheck },
  { name: "AI Customer Support", href: "/solutions/ai-customer-support", icon: Headphones },
  { name: "AI Workflow Automation", href: "/solutions/ai-workflow-automation", icon: Workflow },
  { name: "AI CRM Platform", href: "/solutions/ai-crm-platform", icon: Database },
  { name: "AI Call Center", href: "/solutions/ai-call-center", icon: Building2 },
  { name: "AI Custom Agents", href: "/solutions/ai-custom-agents", icon: Bot },
  { name: "AI Communication Platform", href: "/solutions/ai-communication-platform", icon: MessageSquare },
  { name: "AI Text Messaging", href: "/solutions/ai-text-messaging", icon: MessageSquare },
  { name: "Automated Email", href: "/solutions/automated-email", icon: Mail },
  { name: "Smart Scheduling", href: "/solutions/smart-scheduling", icon: Clock },
  { name: "Customer CRM", href: "/solutions/customer-crm", icon: Users },
  { name: "Train Your Agent", href: "/solutions/train-your-agent", icon: GraduationCap },
  { name: "Live Call Transfers", href: "/solutions/live-call-transfers", icon: ArrowRightLeft },
  { name: "Jobs Manager", href: "/solutions/jobs-manager", icon: Briefcase },
  { name: "Automated Invoicing", href: "/solutions/automated-invoicing", icon: Receipt },
  { name: "Automated Quoting", href: "/solutions/automated-quoting", icon: FileText },
  { name: "Analytics Dashboard", href: "/solutions/analytics-dashboard", icon: BarChart3 },
  { name: "API Integrations", href: "/solutions/api-integrations", icon: Plug },
  { name: "Multilingual Support", href: "/solutions/multilingual-support", icon: Languages },
  { name: "Call Transcripts", href: "/solutions/call-transcripts", icon: ScrollText },
];
const ukIndustries: NavItem[] = [
  // Healthcare
  { name: "Healthcare", href: "/uk/industries/healthcare", icon: Stethoscope },
  { name: "Medical Clinic", href: "/uk/industries/medical-clinic", icon: Hospital },
  { name: "Dental", href: "/uk/industries/dental", icon: SmilePlus },
  { name: "Chiropractor", href: "/uk/industries/chiropractor", icon: Bone },
  { name: "Podiatrist", href: "/uk/industries/podiatrist", icon: Footprints },
  { name: "Physiotherapist", href: "/uk/industries/physiotherapist", icon: Activity },
  { name: "Vet", href: "/uk/industries/vet", icon: PawPrint },
  { name: "Tradies", href: "/uk/industries/tradies", icon: Wrench },
  // Professional Services
  { name: "Legal", href: "/uk/industries/legal", icon: Scale },
  { name: "Real Estate", href: "/uk/industries/real-estate", icon: Building2 },
  { name: "Education", href: "/uk/industries/education", icon: GraduationCap },
  { name: "Financial Services", href: "/uk/industries/financial-services", icon: Landmark },
  { name: "Insurance", href: "/uk/industries/insurance", icon: ShieldCheck },
  // Retail & Hospitality
  { name: "E-commerce & Retail", href: "/uk/industries/e-commerce", icon: ShoppingCart },
  { name: "Hospitality & Travel", href: "/uk/industries/hospital-travel", icon: Plane },
  { name: "Automotive", href: "/uk/industries/automotive", icon: Car },
  { name: "Recruitment & HR", href: "/uk/industries/recruitment-hr", icon: Users },
  { name: "Government", href: "/uk/industries/government", icon: Globe },
  { name: "Security", href: "/uk/industries/security", icon: Shield },
  { name: "Tire Shop", href: "/uk/industries/tire-shop-owner", icon: CircleDot },
  { name: "Car Wash", href: "/uk/industries/car-wash", icon: Droplets },
  { name: "Mechanic shop", href: "/uk/industries/mechanic-shop", icon: Wrench },
  { name: "Car Dealership", href: "/uk/industries/car-dealership", icon: CarFront },
   { name: "Salons & Spa", href: "/uk/industries/salon-and-spa", icon: Sparkles },
    { name: "Restaurants", href: "/uk/industries/restaurants", icon: UtensilsCrossed },
  // Home Services
  { name: "Plumbing", href: "/uk/industries/plumbing", icon: Droplets },
  { name: "HVAC", href: "/uk/industries/hvac", icon: Wind },
  { name: "Electricians", href: "/uk/industries/electrician", icon: Zap },
  { name: "Roofing", href: "/uk/industries/roofing", icon: Home },
  { name: "Locksmith", href: "/uk/industries/locksmith", icon: Lock },
  { name: "AC Technician", href: "/uk/industries/ac-technician", icon: Fan },
  { name: "Gas Fliter", href: "/uk/industries/gas-fitter", icon: Flame },
];
const ukSolutions: NavItem[] = [
  { name: "AI Receptionist", href: "/uk/solutions/ai-receptionist", icon: Workflow },
  { name: "AI Phone Answering", href: "/uk/solutions/ai-phone-answering", icon: Phone },
  { name: "AI Outbound Calling", href: "/uk/solutions/ai-outbound-calling", icon: PhoneCall },
  { name: "AI Appointment Booking", href: "/uk/solutions/ai-appointment-booking", icon: Calendar },
  { name: "AI Lead Qualification", href: "/uk/solutions/ai-lead-qualification", icon: UserCheck },
  { name: "AI Customer Support", href: "/uk/solutions/ai-customer-support", icon: Headphones },
  { name: "AI Workflow Automation", href: "/uk/solutions/ai-workflow-automation", icon: Workflow },
  { name: "AI CRM Platform", href: "/uk/solutions/ai-crm-platform", icon: Database },
  { name: "AI Call Center", href: "/uk/solutions/ai-call-center", icon: Building2 },
  { name: "AI Custom Agents", href: "/uk/solutions/ai-custom-agents", icon: Bot },
  { name: "AI Communication Platform", href: "/uk/solutions/ai-communication-platform", icon: MessageSquare },
  { name: "AI Text Messaging", href: "/uk/solutions/ai-text-messaging", icon: MessageSquare },
  { name: "Automated Email", href: "/uk/solutions/automated-email", icon: Mail },
  { name: "Smart Scheduling", href: "/uk/solutions/smart-scheduling", icon: Clock },
  { name: "Customer CRM", href: "/uk/solutions/customer-crm", icon: Users },
  { name: "Train Your Agent", href: "/uk/solutions/train-your-agent", icon: GraduationCap },
  { name: "Live Call Transfers", href: "/uk/solutions/live-call-transfers", icon: ArrowRightLeft },
  { name: "Jobs Manager", href: "/uk/solutions/jobs-manager", icon: Briefcase },
  { name: "Automated Invoicing", href: "/uk/solutions/automated-invoicing", icon: Receipt },
  { name: "Automated Quoting", href: "/uk/solutions/automated-quoting", icon: FileText },
  { name: "Analytics Dashboard", href: "/uk/solutions/analytics-dashboard", icon: BarChart3 },
  { name: "API Integrations", href: "/uk/solutions/api-integrations", icon: Plug },
  { name: "Multilingual Support", href: "/uk/solutions/multilingual-support", icon: Languages },
  { name: "Call Transcripts", href: "/uk/solutions/call-transcripts", icon: ScrollText },
];
// Category groupings used by the desktop mega-menu and the mobile drawer.
const SOLUTION_GROUPS: { title: string; names: string[] }[] = [
  { title: "Never Miss a Call", names: ["AI Receptionist", "AI Phone Answering", "AI Customer Support", "Live Call Transfers", "Call Transcripts"] },
  { title: "Win More Customers", names: ["AI Lead Qualification", "AI Outbound Calling", "Automated Email", "AI CRM Platform", "AI Text Messaging"] },
  { title: "Book More Jobs", names: ["AI Appointment Booking", "Smart Scheduling", "Jobs Manager", "Automated Quoting", "Automated Invoicing", "Multilingual Support", "AI Call Center"] },
  { title: "Run Your Business", names: ["Customer CRM", "AI Workflow Automation", "Analytics Dashboard", "API Integrations", "Train Your Agent", "AI Custom Agents", "AI Communication Platform"] },
];

const INDUSTRY_GROUPS: { title: string; names: string[] }[] = [
  { title: "Home Services", names: ["HVAC", "Plumbing", "Electricians", "Roofing", "Locksmith", "Tradies", "Security", "AC Technician", "Gas Fliter"] },
  { title: "Healthcare", names: ["Healthcare", "Medical Clinic", "Dental", "Chiropractor", "Podiatrist", "Physiotherapist", "Vet"] },
  { title: "Professional Services", names: ["Law Firm", "Legal", "Real Estate", "Insurance", "Financial Services", "Education", "Recruitment & HR", "Government"] },
  { title: "Retail & Hospitality", names: ["Restaurants", "Salons & Spa", "Hospitality & Travel", "E-commerce & Retail", "Automotive", "Automotive Repair", "Tire Shop", "Battery Service", "Mechanic shop", "Car Wash", "Car Dealership"] },
];

type Region = { code: string; label: string; short: string; cc: string; base: string };
const REGIONS: Region[] = [
  { code: "us", label: "United States", short: "US", cc: "us", base: "/" },
  { code: "au", label: "Australia", short: "AU", cc: "au", base: "/au" },
  { code: "uk", label: "United Kingdom", short: "UK", cc: "gb", base: "/uk" },
  { code: "nz", label: "New Zealand", short: "NZ", cc: "nz", base: "/nz" },
  { code: "ca", label: "Canada", short: "CA", cc: "ca", base: "/ca" },
];

// Cross-platform flag (emoji flags don't render on Windows/Chrome).
function Flag({ cc, className = "" }: { cc: string; className?: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${cc}.png`}
      srcSet={`https://flagcdn.com/w80/${cc}.png 2x`}
      width={20}
      height={15}
      loading="lazy"
      alt=""
      aria-hidden="true"
      className={`h-[15px] w-5 shrink-0 rounded-[3px] object-cover ${className}`}
    />
  );
}

export default function PublicHeader({
  countryconfig,
}: {
  countryconfig?: any;
}){
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  /* The bar is transparent over the hero and condenses into a floating pill
     once the page moves. Read once on mount too - a reload partway down the
     page would otherwise start in the tall state and snap on the first
     scroll event. */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [regionOpen, setRegionOpen] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const anthemRef = useRef<HTMLAudioElement>(null);
  const lyricScrollRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [anthemPlaying, setAnthemPlaying] = useState(false);
  const [anthemOpen, setAnthemOpen] = useState(false);
  const [selectedAnthem, setSelectedAnthem] = useState<number | null>(null);
  const [activeLine, setActiveLine] = useState(0);
  const [location, navigate] = useLocation();

  const currentAnthem = selectedAnthem != null ? ANTHEMS[selectedAnthem] : null;

  // Indices of the actual lyric lines (excludes section labels), used to sync
  // playback progress to the highlighted line.
  const lyricPositions = (currentAnthem?.lines ?? []).reduce<number[]>((acc, l, i) => {
    if (!l.section) acc.push(i);
    return acc;
  }, []);

  // Opening the panel shows the anthem chooser (no auto-play).
  const openAnthem = () => setAnthemOpen(true);

  const closeAnthem = () => {
    setAnthemOpen(false);
    const audio = anthemRef.current;
    if (audio) audio.pause();
    setAnthemPlaying(false);
    setSelectedAnthem(null);
  };

  const toggleAnthemPanel = () => (anthemOpen ? closeAnthem() : openAnthem());

  // Pick an anthem from the chooser and start playing it.
  const selectAnthem = (index: number) => {
    setSelectedAnthem(index);
    setActiveLine(0);
    lineRefs.current = [];
    const audio = anthemRef.current;
    if (audio) {
      audio.src = ANTHEMS[index].src;
      audio.currentTime = 0;
      audio.play().then(() => setAnthemPlaying(true)).catch(() => {});
    }
  };

  // Go back to the anthem chooser.
  const backToChooser = () => {
    const audio = anthemRef.current;
    if (audio) audio.pause();
    setAnthemPlaying(false);
    setSelectedAnthem(null);
  };

  const toggleAnthemPlay = () => {
    const audio = anthemRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setAnthemPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setAnthemPlaying(false);
    }
  };

  const handleAnthemTime = () => {
    const audio = anthemRef.current;
    if (!audio || !audio.duration || isNaN(audio.duration) || lyricPositions.length === 0) return;
    const order = Math.floor((audio.currentTime / audio.duration) * lyricPositions.length);
    const idx = lyricPositions[Math.min(lyricPositions.length - 1, Math.max(0, order))];
    setActiveLine(idx);
  };

  const seekToLine = (i: number) => {
    const audio = anthemRef.current;
    if (!audio) return;
    const order = lyricPositions.indexOf(i);
    if (order >= 0 && audio.duration && !isNaN(audio.duration)) {
      audio.currentTime = (order / lyricPositions.length) * audio.duration;
    }
    audio.play().then(() => setAnthemPlaying(true)).catch(() => {});
    setActiveLine(i);
  };

  // Keep the active lyric centered in the scroll panel.
  useEffect(() => {
    const c = lyricScrollRef.current;
    const el = lineRefs.current[activeLine];
    if (c && el) {
      c.scrollTo({ top: el.offsetTop - c.clientHeight / 2 + el.clientHeight / 2, behavior: "smooth" });
    }
  }, [activeLine]);

  // Close the region dropdown only on an outside click (not on mouse-leave),
  // so it doesn't disappear the moment the cursor moves off it.
  useEffect(() => {
    if (!regionOpen) return;
    const onDown = (e: MouseEvent) => {
      if (regionRef.current && !regionRef.current.contains(e.target as Node)) {
        setRegionOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [regionOpen]);

  // Active region from the URL prefix (defaults to US at the root).
  const currentRegion =
    REGIONS.find((r) => r.code !== "us" && (location === r.base || location.startsWith(r.base + "/"))) ??
    REGIONS[0];

  const selectRegion = (region: Region) => {
    setRegionOpen(false);
    setMobileMenuOpen(false);
    if (region.code !== currentRegion.code) navigate(region.base);
  };
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = localStorage.getItem("callacy-theme");
    if (stored) return stored === "dark";
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("callacy-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("callacy-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((d) => !d);

  // Close any open menu when the route changes. Clicking a dropdown link
  // navigates before onMouseLeave fires, so without this the panel stays open
  // (expanding below the fold) until a manual refresh resets the state.
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setRegionOpen(false);
  }, [location]);

  const isAU =
  location === "/au" ||
  location === "/AU" ||
  location.startsWith("/au/") ||
  location.startsWith("/AU/");

const isUK =
  location === "/uk" ||
  location === "/UK" ||
  location.startsWith("/uk/") ||
  location.startsWith("/UK/");

const isCA = location === "/ca" || location.startsWith("/ca/");
const isNZ = location === "/nz" || location.startsWith("/nz/");

// Region-aware path prefix: "" for US (root), "/au" or "/uk" otherwise.
const regionPrefix = isUK ? "/uk" : isAU ? "/au" : "";

// CA and NZ only have their own home, pricing and blog pages; every other
// link (solutions, industries, about) keeps using the US pages.
const localPrefix = isCA ? "/ca" : isNZ ? "/nz" : regionPrefix;

// US is the default branch. CA and NZ share its solutions/industries lists
// below, but get their own Blog link instead of the US Resources menu.
const isUS = !isUK && !isAU && !isCA && !isNZ;

const industries = isUK ? ukIndustries : isAU ? globalIndustries : usIndustries;
const solutionsList = isUK ? ukSolutions : isAU ? solutions : usSolutions;

/**
 * US "Resources" menu. Anchors match the section ids rendered by pages/usblog.tsx
 * (`slugify` there), plus the #industry-guides anchor at the head of the
 * industry groups.
 *
 * Glossary, Partner Program and For AI Agents have no pages yet — these hrefs
 * are placeholders and will 404 until those routes exist.
 */
const resourcesList: NavItem[] = [
  // Industry Guides retired — routes disabled in App.tsx.
  // { name: "Industry Guides", href: "/guide", icon: BookOpen, description: "Tailored for your profession" },
  { name: "Blog", href: "/blog", icon: Newspaper, description: "Tips and updates" },
  { name: "Best AI Receptionists", href: "/blog/best-ai-receptionist-small-business-in-2026", icon: Trophy, description: "10 services tested and compared" },
  { name: "Compare", href: "/comparison", icon: Scale, description: "vs. alternatives" },
 
  { name: "Phone Resources", href: "/resources", icon: FileText, description: "Scripts, checklists & guides" },
  { name: "Partner Program", href: "/white-label-ai-calling", icon: Handshake, description: "Resell AI voice agents" },
  { name: "For AI Agents", href: "/for-agents", icon: Bot, description: "MCP integration guide" },
  { name: "Area Codes", href: "/area-code", icon: Hash, description: "Find a local number" },
];

const navLinks: NavLink[] = [
  {
    name: "Solutions",
    isDropdown: true,
    items: solutionsList,
  },
  {
    name: "Industries",
    isDropdown: true,
    items: industries,
  },
  { name: "About Us", href: `${regionPrefix}/about` },
  { name: "Pricing", href: `${localPrefix}/pricing` },
  // Docs lives in the footer ("API Docs") rather than the header.
  // US listing moved to /resources; every other region links to its own blog.
  ...(isUS
    ? [{ name: "Resources", isDropdown: true, items: resourcesList } as NavLink]
    : [{ name: "Blog", href: `${localPrefix}/blog` } as NavLink]),
];
  const handleAnchorClick = (href: string) => {
    if (!href) return;

    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }

    setMobileMenuOpen(false);
  };

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border/25 bg-background/45 backdrop-blur-md backdrop-saturate-150 supports-[backdrop-filter]:bg-background/40"
      }`}
    >
      <audio
        ref={anthemRef}
        preload="none"
        onTimeUpdate={handleAnthemTime}
        onPlay={() => setAnthemPlaying(true)}
        onPause={() => setAnthemPlaying(false)}
        onEnded={() => setAnthemPlaying(false)}
      />
      <style>{`
        .anthem-eq { display:inline-flex; align-items:flex-end; gap:2px; height:16px; color:currentColor; }
        .anthem-eq > span { width:3px; height:5px; border-radius:2px; background:currentColor; opacity:.5; }
        .anthem-eq-on > span { animation: anthemEq .9s ease-in-out infinite; }
        .anthem-eq-on > span:nth-child(2){ animation-delay:.15s; }
        .anthem-eq-on > span:nth-child(3){ animation-delay:.3s; }
        .anthem-eq-on > span:nth-child(4){ animation-delay:.45s; }
        @keyframes anthemEq { 0%,100%{ height:5px; opacity:.5 } 50%{ height:16px; opacity:1 } }
      `}</style>

      {/* ANTHEM now-playing panel (shared by desktop & mobile) */}
     {anthemOpen && (
  <div
    className="fixed inset-0 z-[60] "
    onClick={closeAnthem}
  >
    <div
      className="
        absolute right-4 top-[80px] w-[300px] max-w-[calc(100vw-2rem)]
        md:right-[15rem]
        overflow-hidden rounded-[22px]
        border border-white/60 dark:border-white/10
        bg-white/85 dark:bg-zinc-950/85
        shadow-[0_30px_100px_-35px_rgba(15,23,42,0.65)]
        backdrop-blur-2xl
      "
      onClick={(e) => e.stopPropagation()}
    >
      {/* Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-primary/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative p-3">
        {!currentAnthem ? (
          /* Anthem chooser */
          <div className="px-0.5 py-0.5">
            <div className="px-2.5 pb-2 pt-1.5">
              <div className="text-[9px] font-black uppercase tracking-[0.26em] text-primary">
                Callacy AI
              </div>
              <div className="mt-0.5 text-[13px] font-bold text-zinc-950 dark:text-white">
                Choose an Anthem
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              {ANTHEMS.map((a, i) => (
                <button
                  key={a.id}
                  onClick={() => selectAnthem(i)}
                  className="
                    group flex items-center gap-2.5 rounded-2xl
                    border border-black/5 dark:border-white/10
                    bg-white/75 dark:bg-white/[0.04]
                    px-2.5 py-2 text-left transition
                    hover:border-primary/40 hover:bg-primary/5
                  "
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_10px_24px_-12px_rgba(79,125,224,0.9)] transition group-hover:scale-105">
                    <Music className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-bold text-zinc-950 dark:text-white">{a.title}</span>
                    <span className="block truncate text-[11px] text-zinc-500 dark:text-zinc-400">{a.subtitle}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div
              className="
                flex items-center gap-3 rounded-3xl
                border border-black/5 dark:border-white/10
                bg-white/75 dark:bg-white/[0.04]
                px-4 py-3.5
                shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]
              "
            >
              <button
                onClick={toggleAnthemPlay}
                aria-label={anthemPlaying ? "Pause" : "Play"}
                className="
                  flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl
                  bg-primary text-white
                  shadow-[0_14px_35px_-14px_rgba(79,125,224,0.9)]
                  transition hover:scale-105 active:scale-95
                "
              >
                {anthemPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Music className="h-5 w-5" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <button
                  onClick={backToChooser}
                  className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.28em] text-primary transition hover:opacity-80"
                >
                  <ChevronLeft className="h-3 w-3" />
                  Anthems
                </button>
                <div className="mt-0.5 truncate text-[15px] font-extrabold text-zinc-950 dark:text-white">
                  {currentAnthem.title}
                </div>
              </div>

              <div className="rounded-full bg-primary/10 px-2.5 py-1">
                <EqualizerBars active={anthemPlaying} className="text-primary" />
              </div>
            </div>

            {/* Lyrics */}
            <div
              ref={lyricScrollRef}
              className="
                anthem-scroll [scrollbar-width:none]
        [-ms-overflow-style:none]
        [&::-webkit-scrollbar]:hidden overflow-y-auto scrollbar-none relative mt-3 max-h-[310px]
                rounded-3xl border border-black/5 dark:border-white/10
                bg-white/55 dark:bg-white/[0.03]
                px-2 py-2
              "
            >
              {currentAnthem.lines.map((line, i) =>
                line.section ? (
                  <div
                    key={i}
                    className="px-3 pt-4 pb-1 text-[10px] font-black uppercase tracking-[0.24em] text-zinc-400"
                  >
                    {line.text}
                  </div>
                ) : (
                  <button
                    key={i}
                    ref={(el) => (lineRefs.current[i] = el)}
                    onClick={() => seekToLine(i)}
                    className={`group relative mb-0.5 block w-full rounded-xl px-3 py-1.5 text-left text-[12px] leading-snug transition-all ${
                      activeLine === i
                        ? "bg-primary text-white shadow-[0_16px_35px_-20px_rgba(79,125,224,0.9)]"
                        : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                    }`}
                  >
                    {activeLine === i && (
                      <span className="absolute left-1.5 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-white/90" />
                    )}
                    <span className="block pl-1">{line.text}</span>
                  </button>
                )
              )}
            </div>
          </>
        )}
      </div>
    </div>
  </div>
)}
      {/* At rest this is a full-width transparent strip; scrolled it becomes
          the floating pill - narrower, rounded, frosted, and lifted off the
          top edge. */}
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled
            ? "mt-3 max-w-6xl rounded-full border border-border/60 bg-background/80 px-4 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-6"
            : "mt-0 max-w-[1350px] rounded-none border border-transparent bg-transparent px-4 shadow-none sm:px-6 lg:px-5 2xl:px-0"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled ? "h-14" : "h-20"
          }`}
        >

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <Link href={localPrefix || "/"}>
              <div className="flex items-center gap-2 cursor-pointer">
                <img
                  src="/logo-64.webp"
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    scrolled ? "h-7 w-7" : "h-8 w-8"
                  }`}
                  width="32"
                  height="32"
                  alt="Callacy AI"
                />
                {/* Collapsed by max-width rather than unmounted, so the mark
                    slides out from behind the icon instead of popping. */}
                <span
                  className={`overflow-hidden whitespace-nowrap font-display font-semibold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    scrolled ? "max-w-0 text-lg opacity-0" : "max-w-[160px] text-xl opacity-100"
                  }`}
                >
                  Callacy AI
                </span>
              </div>
            </Link>

            {/* Anthem music icon */}
          
          </div>

          {/* DESKTOP MENU */}
          <div
            className={`hidden items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
              scrolled ? "gap-6 text-[13.5px]" : "gap-8 text-[15px]"
            } ${
              scrolled ? "font-semibold text-foreground/95" : "font-semibold text-foreground"
            }`}
          >

            {navLinks.map((link) => {
              if (link.isDropdown) {
                const isOpen = openDropdown === link.name;

                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button className="flex items-center gap-1">
                      {link.name}
                      <ChevronDown className={`w-4 h-4 ${isOpen ? "rotate-180" : ""}`} />
                    </button>

                 <div
  className={`absolute top-full z-50 mt-0 overflow-hidden rounded-3xl border border-white/10 bg-white/95 shadow-2xl backdrop-blur-xl dark:bg-black/95 transition-all duration-200 ${
    link.name === "Solutions"
      ? "left-1/2 -translate-x-[35%]"
      : "left-1/2 -translate-x-1/2"
  } ${
    isOpen
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-2 pointer-events-none"
  }`}
>
  {link.name === "Solutions" ? (
    <div className="w-[500px] p-4">
      <div className="grid grid-cols-2 gap-1">
        {[
          {
            title: "Never Miss a Call",
            icon: Phone,
            items: solutionsList.filter((item) =>
              [
                "AI Receptionist",
                "AI Phone Answering",
                "AI Customer Support",
                "Live Call Transfers",
                "Call Transcripts",
              ].includes(item.name)
            ),
          },
          {
            title: "Win More Customers",
            icon: UserCheck,
            items: solutionsList.filter((item) =>
              [
                "AI Lead Qualification",
                "AI Outbound Calling",
                "Automated Email",
                "AI CRM Platform",
                "AI Text Messaging"

              ].includes(item.name)
            ),
          },
          {
            title: "Book More Jobs",
            icon: Calendar,
            items: solutionsList.filter((item) =>
              [
                "AI Appointment Booking",
                "Smart Scheduling",
                "Jobs Manager",
                "Automated Quoting",
                "Automated Invoicing","Multilingual Support",
                "AI Call Center",
                
              ].includes(item.name)
            ),
          },
          {
            title: "Run Your Business",
            icon: Workflow,
            items: solutionsList.filter((item) =>
              [
                "Customer CRM",
                "AI Workflow Automation",
                "Analytics Dashboard",
                "API Integrations",
                "Train Your Agent",
                "AI Custom Agents",
                "AI Communication Platform",
              ].includes(item.name)
            ),
          },
        ].map((group) => {
          const GroupIcon = group.icon;

          return (
            <div
              key={group.title}
              className="rounded-2xl   p-1 transition-all duration-300 hover:border-primary/30 hover:bg-primary/5  dark:"
            >
              <div className="mb-1 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20  text-primary">
                  <GroupIcon className="h-5 w-5" />
                </div>

                <div>
                  <h4 className="text-[15px] font-semibold text-foreground">
                    {group.title}
                  </h4>
                  <div className="mt-1 h-px w-20 bg-gradient-to-r from-primary to-transparent" />
                </div>
              </div>

              <div className="space-y-0">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link key={item.name} href={item.href}>
                      <span className="group/item flex cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-1 text-sm text-foreground/85 transition hover:bg-primary/8 hover:text-primary dark:hover:bg-white/5">
                        <span className="flex items-center gap-3">
                          {Icon && (
                            <Icon className="h-4 w-4 shrink-0 text-primary" />
                          )}
                          {item.name}
                        </span>

                        <ChevronRight className="h-3.5 w-3.5 opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <Link href={`${regionPrefix}/solutions`}>
        <span className="mt-3 flex items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-medium text-primary hover:bg-primary/10 cursor-pointer">
          <Globe className="w-4 h-4 shrink-0" />
          View All Solutions →
        </span>
      </Link>
    </div>
  ) : (
     link.name === "Industries" ? (
  <div className="w-[450px] p-2">
    <div className="grid grid-cols-2 gap-1">
      {[
  {
    title: "Home Services",
    icon: Wrench,
    items: link.items?.filter((item) =>
      [
        "HVAC",
        "Plumbing",
        "Electricians",
        "Roofing",
        "Locksmith",
        "Tradies",
        "Security",
        "AC Technician",
        "Gas Fliter"
      ].includes(item.name)
    ),
  },
  {
    title: "Healthcare",
    icon: Stethoscope,
    items: link.items?.filter((item) =>
      [
        "Medical Clinic",
        "Dental",
        "Chiropractor",
        "Podiatrist",
        "Physiotherapist",
        "Vet",
      ].includes(item.name)
    ),
  },
  {
    title: "Professional Services",
    icon: Briefcase,
    items: link.items?.filter((item) =>
      [
        "Law Firm",
        "Legal",
        "Real Estate",
        "Insurance",
        "Financial Services",
        "Education",
        "Recruitment & HR",
        "Government",
      ].includes(item.name)
    ),
  },
  {
    title: "Retail & Hospitality",
    icon: ShoppingCart,
    items: link.items?.filter((item) =>
      [
        "Restaurants",
        "Salons & Spa",
        "Hospitality & Travel",
        "E-commerce & Retail",
        "Automotive",
        "Automotive Repair",
        "Tire Shop",
        "Battery Service",
        "Mechanic shop",
        "Car Wash",
        "Car Dealership"
      ].includes(item.name)
    ),
  },
].map((group) => {
        const GroupIcon = group.icon;

        return (
          <div
            key={group.title}
            className="rounded-2xl  p-0 transition-all duration-300"
          >
            <div className="mb-1 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <GroupIcon className="h-5 w-5" />
              </div>
              {group.title === 'Healthcare' ? (
                <Link href={`${regionPrefix}/industries/healthcare`}>
                  <div className="cursor-pointer">
                    <h4 className="text-[15px] font-semibold text-foreground">
                      {group.title}
                    </h4>
                    <div className="mt-2 h-px w-20 bg-gradient-to-r from-primary to-transparent" />
                  </div>
                </Link>
              ) : (
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground">
                    {group.title}
                  </h4>
                  <div className="mt-1 h-px w-20 bg-gradient-to-r from-primary to-transparent" />
                </div>
              )}
            </div>

            <div className="space-y-0">
              {group.items?.map((item) => {
                const Icon = item.icon;

                return (
                  <Link key={item.name} href={item.href}>
                    <span className="group/item flex cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-[5px] text-sm leading-[17.7px] text-foreground/85 transition hover:bg-primary/10 hover:text-primary dark:hover:bg-white/5">
                      <span className="flex items-center gap-1">
                        {Icon && <Icon className="h-4 w-4 shrink-0 text-primary" />}
                        {item.name}
                      </span>

                      <ChevronRight className="h-3.5 w-3.5 opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>

    <Link href={`${regionPrefix}/industries`}>
      <span className=" flex items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-medium text-primary hover:bg-primary/10 cursor-pointer">
        <Globe className="w-4 h-4 shrink-0" />
        View All Industries →
      </span>
    </Link>
  </div>
) : link.name === "Resources" ? (
  <div className="w-[250px] p-2">
    <div className="space-y-0.5">
      {link.items?.map((item) => {
        const Icon = item.icon;

        return (
          <Link key={item.name} href={item.href}>
            <span className="group/item flex cursor-pointer items-start justify-between gap-3 rounded-xl px-2.5 py-2 transition hover:bg-primary/10 dark:hover:bg-white/5">
              <span className="flex items-start gap-2.5">
                {Icon && (
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                )}
                <span className="flex flex-col">
                  <span className="text-sm font-medium leading-snug text-foreground/90 transition group-hover/item:text-primary">
                    {item.name}
                  </span>
                  {item.description && (
                    <span className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </span>
              </span>

              <ChevronRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
            </span>
          </Link>
        );
      })}
    </div>

   
  </div>
) : (
  <div></div>
)
  )}
</div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.isAnchor ? "/#solutions" : (link.href ?? "#")}
                >
                  <span
                    className="cursor-pointer"
                    onClick={(e) => {
                      if (link.isAnchor && link.href) {
                        e.preventDefault();
                        handleAnchorClick(link.href.replace("/#", "#"));
                      }
                    }}
                  >
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* ACTIONS */}
          <div className="hidden md:flex items-center gap-3">
            {/* Region selector */}
            <div className="relative" ref={regionRef}>
              <button
                onClick={() => setRegionOpen((o) => !o)}
                aria-label="Select region"
                aria-expanded={regionOpen}
                className="flex h-9 items-center gap-1.5 rounded-md border border-border/60 pl-1.5 pr-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                <Flag cc={currentRegion.cc} />
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${regionOpen ? "rotate-180" : ""}`} />
              </button>

              <div
                className={`absolute right-0 top-full z-50 mt-0  overflow-hidden rounded-2xl border border-white/10 bg-white/95 shadow-2xl backdrop-blur-xl dark:bg-black/95 transition-all duration-200 ${
                  regionOpen ? "opacity-100 translate-y-0" : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
               
                <div className="p-1.5">
                  {REGIONS.map((region) => {
                    const active = region.code === currentRegion.code;
                    return (
                      <button
                        key={region.code}
                        onClick={() => selectRegion(region)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition ${
                          active
                            ? "bg-red-600 text-white font-semibold"
                            : "text-foreground/85 hover:bg-primary/5 hover:text-primary"
                        }`}
                      >
                        <Flag cc={region.cc} />
                        <span className="flex-1 text-left">{region.short}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Anthem trigger */}
            <button
              onClick={toggleAnthemPanel}
              aria-label="Play anthem"
              aria-expanded={anthemOpen}
              className={`flex h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors ${
                anthemOpen ? "border-primary/40 bg-primary/5" : "border-border/60 hover:bg-accent"
              }`}
            >
              {anthemOpen ?<EqualizerBars active={anthemPlaying} className="text-primary"/>:<Music className="h-4 w-4 text-primary" />} 
              <span className="font-semibold text-primary">Our</span>
              <span className=" font-semibold text-primary">Anthem</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`flex items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-all duration-500 hover:bg-accent hover:text-foreground ${scrolled ? "h-8 w-8" : "h-9 w-9"}`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a href={`${APP_BASE}/login`}>
              <span className={`inline-flex items-center justify-center rounded-md border border-input bg-background font-medium transition-all duration-500 hover:bg-accent hover:text-accent-foreground ${scrolled ? "h-9 px-3.5 text-[13px]" : "h-10 px-4 text-sm"}`}>Sign In</span>
            </a>
            <a href={`${APP_BASE}/signup`}>
              <button className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-red-500 to-red-700 font-semibold text-white ring-1 ring-inset ring-white/15 shadow-[0_4px_14px_-2px_rgba(220,38,38,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-500 hover:from-red-400 hover:to-red-600 hover:shadow-[0_8px_22px_-3px_rgba(220,38,38,0.7),inset_0_1px_0_rgba(255,255,255,0.6)] active:translate-y-px ${scrolled ? "h-9 px-4 text-[13px]" : "h-10 px-5 text-sm"}`}>
                {/* Gloss: a highlight across the top half, so the pill reads as
                    a lit surface rather than a flat fill. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="_btn-shimmer pointer-events-none absolute top-0 left-0 h-full w-14"
                  style={{ background: 'rgba(255,255,255,0.35)', clipPath: 'polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)' }}
                />
                <span className="relative z-10">Get Started</span>
                <ArrowRight aria-hidden="true" className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </a>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={`${APP_BASE}/signup`}
              className="group relative inline-flex h-9 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-b from-red-500 to-red-700 px-3.5 text-xs font-semibold text-white ring-1 ring-inset ring-white/15 shadow-[0_4px_14px_-2px_rgba(220,38,38,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] transition-colors hover:from-red-400 hover:to-red-600"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
              <span className="relative z-10 whitespace-nowrap">Get Started</span>
              <ArrowRight aria-hidden="true" className="relative z-10 h-3.5 w-3.5" />
            </a>
            <button
              className="p-2 -mr-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-black dark:text-white" />
            </button>
          </div>

        </div>
      </div>

    </nav>

      {/* The drawer and its backdrop are siblings of <nav>, not children.
          The bar carries `backdrop-blur`, and backdrop-filter makes an element
          a containing block for fixed-position descendants - so nested here,
          the drawer's `fixed inset-0 h-full` resolved against the 80px bar
          instead of the viewport and the page showed straight through it. */
      }
      {/* MOBILE DRAWER BACKDROP */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-background shadow-2xl flex flex-col transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
          <Link href={localPrefix || "/"} onClick={() => setMobileMenuOpen(false)}>
            <div className="flex items-center gap-2">
              <img src="/logo-64.webp" className="w-7 h-7" width="28" height="28" />
              <span className="font-display text-lg font-semibold">Callacy AI</span>
            </div>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-md  transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer nav items */}
        <nav className="flex-1 overflow-y-auto px-2 py-3">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.isDropdown ? (
                <>
                  <button
                    onClick={() =>
                      setOpenDropdown(openDropdown === link.name ? null : link.name)
                    }
                    className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium   rounded-lg transition-colors"
                  >
                    {link.name}
                    <ChevronRight
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                        openDropdown === link.name ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === link.name && (
                    <div className="ml-3 mb-1 border-l border-gray-100 dark:border-gray-800 pl-3">
                      {/* Resources is a flat list, unlike the grouped Solutions/Industries menus. */}
                      {link.name === "Resources" ? (
                        link.items?.map((item) => (
                          <Link key={item.name} href={item.href}>
                            <span
                              className="flex items-center gap-2.5 px-2 py-2 text-sm rounded-md cursor-pointer transition-colors hover:bg-accent"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {item.icon && <item.icon className="w-4 h-4 text-gray-400 shrink-0" />}
                              {item.name}
                            </span>
                          </Link>
                        ))
                      ) : (
                        <>
                          {(link.name === "Solutions" ? SOLUTION_GROUPS : INDUSTRY_GROUPS).map((group) => {
                            const items = link.items?.filter((it) => group.names.includes(it.name)) ?? [];
                            if (items.length === 0) return null;
                            return (
                              <div key={group.title} className="mb-1.5">
                                <div className="px-2 pt-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                                  {group.title}
                                </div>
                                {items.map((item) => (
                                  <Link key={item.name} href={item.href}>
                                    <span
                                      className="flex items-center gap-2.5 px-2 py-2 text-sm rounded-md cursor-pointer transition-colors hover:bg-accent"
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {item.icon && <item.icon className="w-4 h-4 text-gray-400 shrink-0" />}
                                      {item.name}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            );
                          })}
                          <Link href={link.name === "Solutions" ? `${regionPrefix}/solutions` : `${regionPrefix}/industries`}>
                            <span
                              className="flex items-center gap-2.5 px-2 py-2.5 text-sm text-primary font-medium hover:bg-primary/5 rounded-md cursor-pointer transition-colors border-t border-gray-100 dark:border-gray-800 mt-1 pt-3"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <Globe className="w-4 h-4 shrink-0" />
                              {link.name === "Solutions" ? "View All Solutions →" : "View All Industries →"}
                            </span>
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <Link href={link.href ?? "#"}>
                  <span
                    className="flex items-center px-3 py-3 text-sm font-medium  rounded-lg cursor-pointer transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </span>
                </Link>
              )}
            </div>
          ))}
          <div className="mt-2 border-t border-gray-100 px-3 pt-3 dark:border-slate-700">
            <button
              onClick={toggleTheme}
              className="flex w-full items-center gap-2 py-2 text-sm font-medium text-foreground"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {isDark ? "Light mode" : "Dark mode"}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                toggleAnthemPanel();
              }}
              aria-expanded={anthemOpen}
              className="flex w-full items-center gap-2 py-2 text-sm font-medium text-foreground"
            >
              {anthemPlaying ? <Pause className="h-4 w-4" /> : <Music className="h-4 w-4" />}
              {anthemOpen ? "Close anthem" : "Our Anthem"}
            </button>
          </div>
        </nav>

        {/* Drawer footer actions */}
        <div className="px-4 py-5 border-t border-gray-100 dark:border-slate-700 flex flex-col gap-3">
          {/* Region selector */}
          <div>
            <span className="px-1 text-[10px] font-semibold uppercase tracking-[0.8px] text-muted-foreground">
              Region
            </span>
            <div className="mt-0 grid grid-cols-3 gap-2">
              {REGIONS.map((region) => {
                const active = region.code === currentRegion.code;
                return (
                  <button
                    key={region.code}
                    onClick={() => selectRegion(region)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-sm transition ${
                      active
                        ? "border-primary/40 bg-primary/10 text-primary font-semibold"
                        : "border-border/60 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Flag cc={region.cc} />
                    {region.short}
                  </button>
                );
              })}
            </div>
          </div>

          

          {/* Theme toggle row */}
         
          <a href={`${APP_BASE}/login`} className="w-full">
            <span className="inline-flex h-10 w-full items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">Sign In</span>
          </a>
          <a href={`${APP_BASE}/signup`} className="w-full">
            <button className="group relative inline-flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-red-500 to-red-700 px-5 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 shadow-[0_4px_14px_-2px_rgba(220,38,38,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:from-red-400 hover:to-red-600 hover:shadow-[0_8px_22px_-3px_rgba(220,38,38,0.7),inset_0_1px_0_rgba(255,255,255,0.6)] active:translate-y-px">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-full w-14"
                style={{ background: 'rgba(255,255,255,0.35)', clipPath: 'polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)' }}
              />
              <span className="relative z-10">Get Started</span>
              <ArrowRight aria-hidden="true" className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </a>
        </div>
      </div>
    </>
  );
}
