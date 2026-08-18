import { useState, useEffect, useRef, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronRight,
  Book,
  Bot,
  Phone,
  PhoneForwarded,
  Webhook,
  Gauge,
  Shield,
  Rocket,
  ExternalLink,
  FileText,
  Receipt,
  Brain,
  Zap,
  Settings2,
  Play,
  LayoutGrid,
  Calendar,
  ClipboardList,
  History,
  MessageSquare,
  BarChart3,
  Layers,
  Target,
  Eye,
  GitBranch,
  Clock,
  Link2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  DollarSign,
  RefreshCw,
  ArrowRight,
  Info,
  Timer,
  BellRing,
  ChevronUp,
  ListChecks,
  Wand2,
  Globe,
  Users,
  UserPlus,
  Tag,
  Upload,
  PhoneCall,
  Download,
  Filter,
  Activity,
  Search,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import PublicHeader from "@/components/layout/public-header";

type SectionId = "getting-started" | "authentication" | "agents" | "calls" | "ai-receptionist" | "webhooks" | "rate-limits" | "runtime-instructions" | "automation-engine" | "automation-overview" | "automation-rules" | "automation-templates" | "automation-deposit-matrix" | "automation-quote-policy" | "automation-activity" | "automation-sequences" | "automation-nl-workflows" | "pricing-engine" | "pricing-overview" | "pricing-ai-setup" | "pricing-job-types" | "pricing-intake-questions" | "pricing-ai-assistant";

interface NavChild {
  id: string;
  label: string;
  method?: string;
}

interface NavItem {
  id: SectionId | string;
  label: string;
  icon: any;
  children?: NavChild[];
  type?: "group-header";
  groupItems?: NavItem[];
}

const navigation: NavItem[] = [
  {
    id: "api-reference-group",
    label: "API Reference",
    icon: Link2,
    type: "group-header",
    groupItems: [
      { id: "getting-started", label: "Getting Started", icon: Rocket },
      { id: "authentication", label: "Authentication", icon: Shield },
      {
        id: "agents",
        label: "Agents API",
        icon: Bot,
        children: [
          { id: "create-agent", label: "Create Agent", method: "POST" },
          { id: "list-agents", label: "List Agents", method: "GET" },
          { id: "get-agent", label: "Get Agent", method: "GET" },
          { id: "update-agent", label: "Update Agent", method: "PATCH" },
          { id: "delete-agent", label: "Delete Agent", method: "DELETE" },
        ]
      },
      {
        id: "calls",
        label: "Calls API",
        icon: Phone,
        children: [
          { id: "create-phone-call", label: "Create Phone Call", method: "POST" },
          { id: "create-web-call", label: "Create Web Call", method: "POST" },
          { id: "list-calls", label: "List Calls", method: "GET" },
          { id: "get-call", label: "Get Call", method: "GET" },
        ]
      },
      { id: "webhooks", label: "Webhooks", icon: Webhook },
      { id: "rate-limits", label: "Rate Limits", icon: Gauge },
    ]
  },
  {
    id: "ai-receptionist",
    label: "AI Agent Editor",
    icon: PhoneForwarded,
    children: [
      { id: "agent-identity", label: "Agent Identity" },
      { id: "agent-voice-model", label: "Voice & Model" },
      { id: "agent-phone", label: "Phone Number" },
      { id: "agent-call-settings", label: "Call Settings" },
      { id: "agent-receptionist", label: "AI Receptionist Mode" },
      { id: "agent-transfer", label: "Agent Transfer" },
      { id: "agent-functions", label: "Functions" },
      { id: "agent-business-profile", label: "Business Profile" },
      { id: "agent-faq", label: "FAQ" },
      { id: "agent-knowledge-base", label: "Knowledge Base" },
      { id: "agent-mcp", label: "MCP" },
      { id: "agent-webhooks-vars", label: "Webhooks & Variables" },
    ]
  },
  {
    id: "contacts",
    label: "Contacts (CRM)",
    icon: Users,
    children: [
      { id: "contacts-overview", label: "Overview" },
      { id: "contacts-types", label: "Contact Types" },
      { id: "contacts-fields", label: "Contact Fields" },
      { id: "contacts-status", label: "Statuses & Tags" },
      { id: "contacts-import", label: "Importing Contacts" },
      { id: "contacts-interactions", label: "Call History & Interactions" },
      { id: "contacts-campaigns", label: "Using Contacts in Campaigns" },
      { id: "contacts-workflows", label: "Contacts in NL Workflows" },
    ]
  },
  {
    id: "campaigns",
    label: "Campaigns",
    icon: PhoneCall,
    children: [
      { id: "campaigns-overview", label: "Overview" },
      { id: "campaigns-create", label: "Creating a Campaign" },
      { id: "campaigns-agent", label: "Agent & Phone Setup" },
      { id: "campaigns-contacts", label: "Selecting Contacts" },
      { id: "campaigns-schedule", label: "Scheduling & Time Windows" },
      { id: "campaigns-dial-settings", label: "Dial Settings & Retries" },
      { id: "campaigns-goals", label: "Goals & Budget" },
      { id: "campaigns-status", label: "Campaign Statuses" },
      { id: "campaigns-results", label: "Results & Analytics" },
    ]
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: Calendar,
    children: [
      { id: "appointments-overview", label: "Overview" },
      { id: "appointments-agent-booking", label: "Agent Booking Flow" },
      { id: "appointments-types", label: "Appointment Types" },
      { id: "appointments-providers", label: "Providers" },
      { id: "appointments-availability", label: "Availability & Hours" },
      { id: "appointments-exceptions", label: "Unavailability & Exceptions" },
      { id: "appointments-booking-fields", label: "Custom Booking Fields" },
      { id: "appointments-calendar-sync", label: "Calendar Sync" },
      { id: "appointments-statuses", label: "Appointment Statuses" },
    ]
  },
  {
    id: "quotes",
    label: "Quotes System",
    icon: FileText,
    children: [
      { id: "quote-overview", label: "Overview" },
      { id: "quote-lifecycle", label: "Quote Lifecycle" },
      { id: "quote-types", label: "Quote Types" },
      { id: "structure-types", label: "Structure Types (S1-S8)" },
      { id: "ai-quote-generation", label: "AI Quote Generation" },
      { id: "confidence-scoring", label: "Confidence Scoring" },
      { id: "auto-decision", label: "Auto-Decision Gate" },
      { id: "payment-policies", label: "Payment Modes" },
      { id: "public-quote-access", label: "Public Access" },
    ]
  },
  {
    id: "invoices",
    label: "Invoice System",
    icon: Receipt,
    children: [
      { id: "invoice-overview", label: "Overview" },
      { id: "invoice-types", label: "Invoice Types & Numbering" },
      { id: "deposit-invoices", label: "Deposit Invoices" },
      { id: "final-invoices", label: "Final Invoices" },
      { id: "public-invoice-access", label: "Public Access & Payments" },
      { id: "booking-guard", label: "Booking Guard" },
      { id: "locked-rules", label: "Locked Rules" },
    ]
  },
  {
    id: "pricing-engine",
    label: "Pricing Engine",
    icon: BarChart3,
    children: [
      { id: "pricing-overview", label: "Overview" },
      { id: "pricing-ai-setup", label: "AI-Driven Setup" },
      { id: "pricing-job-types", label: "Job Types & Rules" },
      { id: "pricing-intake-questions", label: "Intake Questions" },
      { id: "pricing-ai-assistant", label: "AI Pricing Assistant" },
    ]
  },
  {
    id: "automation-engine",
    label: "Automation Engine",
    icon: Zap,
    children: [
      { id: "automation-overview", label: "Overview" },
      { id: "automation-rules", label: "Rules" },
      { id: "automation-templates", label: "Templates" },
      { id: "automation-deposit-matrix", label: "Deposit Rules" },
      { id: "automation-quote-policy", label: "Quote Policy" },
      { id: "automation-activity", label: "Activity Log" },
      { id: "automation-sequences", label: "Sequences" },
      { id: "automation-nl-workflows", label: "NL Workflows" },
    ]
  },
];

const LANGUAGE_LABELS: Record<string, string> = {
  javascript: "JavaScript",
  python: "Python",
  curl: "cURL",
  bash: "Shell",
  json: "JSON",
  "response-json": "Response",
};

function CodeBlock({ code, language, section }: { code: string; language: string; section?: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const testId = section ? `button-copy-${section}-${language}` : `button-copy-${language}`;

  return (
    <div className="docs-code">
      <div className="docs-code-head">
        <span className="docs-code-lang">{LANGUAGE_LABELS[language] ?? language}</span>
        <button
          type="button"
          className="docs-code-copy"
          onClick={copyToClipboard}
          data-testid={testId}
          aria-label={copied ? "Code copied" : "Copy code"}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="docs-code-body"><code>{code}</code></pre>
    </div>
  );
}

function MethodBadge({ method }: { method: string }) {
  return (
    <span className="docs-method" data-method={method}>
      {method}
    </span>
  );
}

function EndpointCard({
  method,
  path,
  description,
  requestBody,
  responseBody,
  jsCode,
  pythonCode,
  curlCode,
  sectionId,
}: {
  method: string;
  path: string;
  description: string;
  requestBody?: string;
  responseBody: string;
  jsCode: string;
  pythonCode: string;
  curlCode: string;
  sectionId?: string;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const section = sectionId || path.replace(/[/:]/g, '-').replace(/^-/, '');

  return (
    <div className="docs-endpoint" data-open={isOpen ? "true" : undefined}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <button type="button" className="docs-endpoint-head" data-testid={`trigger-${section}`}>
            <span className="flex w-full items-center gap-3">
              <MethodBadge method={method} />
              <code className="docs-endpoint-path">{path}</code>
              <ChevronDown className={cn("docs-endpoint-caret", !isOpen && "-rotate-90")} />
            </span>
            <span className="docs-endpoint-desc">{description}</span>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="docs-endpoint-body">
            {requestBody && (
              <div className="mb-6">
                <h4 className="docs-field-label">Request Body</h4>
                <CodeBlock code={requestBody} language="json" section={section} />
              </div>
            )}

            <div className="mb-6">
              <h4 className="docs-field-label">Response</h4>
              <CodeBlock code={responseBody} language="response-json" section={section} />
            </div>

            <div>
              <h4 className="docs-field-label">Code Examples</h4>
              <Tabs defaultValue="javascript" className="w-full">
                <TabsList className="docs-tabs">
                  <TabsTrigger value="javascript" className="docs-tab" data-testid={`tab-${section}-javascript`}>JavaScript</TabsTrigger>
                  <TabsTrigger value="python" className="docs-tab" data-testid={`tab-${section}-python`}>Python</TabsTrigger>
                  <TabsTrigger value="curl" className="docs-tab" data-testid={`tab-${section}-curl`}>cURL</TabsTrigger>
                </TabsList>
                <TabsContent value="javascript" className="mt-3">
                  <CodeBlock code={jsCode} language="javascript" section={section} />
                </TabsContent>
                <TabsContent value="python" className="mt-3">
                  <CodeBlock code={pythonCode} language="python" section={section} />
                </TabsContent>
                <TabsContent value="curl" className="mt-3">
                  <CodeBlock code={curlCode} language="curl" section={section} />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

/* ---------- Documentation shell: top bar, sidebar, on-this-page rail ---------- */

const sectionIndex: Record<string, { group: string; label: string }> = (() => {
  const map: Record<string, { group: string; label: string }> = {};
  const walk = (items: NavItem[], group: string) => {
    items.forEach((item) => {
      if (item.type === "group-header" && item.groupItems) {
        walk(item.groupItems, item.label);
        return;
      }
      map[item.id] = { group, label: item.label };
      item.children?.forEach((child) => {
        map[child.id] = { group: item.label, label: child.label };
      });
    });
  };
  walk(navigation, "Documentation");
  return map;
})();

function matchesQuery(item: NavItem, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (item.label.toLowerCase().includes(q)) return true;
  if (item.children?.some((c) => c.label.toLowerCase().includes(q))) return true;
  if (item.groupItems?.some((gi) => matchesQuery(gi, query))) return true;
  return false;
}

/** The public header is content-sized, so every docs offset is measured from it. */
function useHeaderHeight() {
  const [height, setHeight] = useState(72);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("nav.fixed.top-0");
    if (!header) return;
    const measure = () => setHeight(Math.round(header.getBoundingClientRect().height) || 72);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return height;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="docs-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />;
}

function DocsTopBar({
  query,
  onQueryChange,
  navOpen,
  onToggleNav,
}: {
  query: string;
  onQueryChange: (v: string) => void;
  navOpen: boolean;
  onToggleNav: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = !!target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        onQueryChange("");
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onQueryChange]);

  return (
    <div className="docs-topbar" data-testid="docs-topbar">
      <div className="mx-auto flex h-full max-w-[1600px] items-center gap-3 px-4 md:px-6">
        <button
          onClick={onToggleNav}
          className="docs-icon-btn lg:hidden"
          aria-label={navOpen ? "Close documentation navigation" : "Open documentation navigation"}
          aria-expanded={navOpen}
          data-testid="button-toggle-docs-nav"
        >
          {navOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="docs-brand-chip">
            <Book className="h-[15px] w-[15px]" />
          </span>
          <span className="docs-brand-name">Callacy Documentation</span>
          <span className="docs-badge hidden sm:inline">v7.3</span>
        </div>

        <div className="relative mx-auto hidden w-full max-w-lg md:block">
          <Search className="docs-search-icon" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search documentation..."
            aria-label="Search documentation navigation"
            data-testid="input-docs-search"
            className="docs-search"
          />
          <kbd className="docs-kbd hidden lg:block">/</kbd>
        </div>

        <div className="ml-auto shrink-0 md:ml-0">
          <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
            <Button size="sm" className="docs-cta" data-testid="button-get-started">
              <span className="hidden sm:inline">Get API Key</span>
              <span className="sm:hidden">API Key</span>
              <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </a>
        </div>
      </div>
      <ScrollProgress />
    </div>
  );
}

function OnThisPage({ sectionKey }: { sectionKey: string }) {
  const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const root = document.getElementById("main-content");
    if (!root) return;
    const found = Array.from(root.querySelectorAll<HTMLElement>("h2, h3"))
      .filter((el) => (el.textContent || "").trim().length > 1)
      .map((el, i) => {
        const text = (el.textContent || "").trim();
        if (!el.id) {
          const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
          el.id = `toc-${i}-${slug || "section"}`;
        }
        return { id: el.id, text, level: el.tagName === "H3" ? 3 : 2 };
      });
    setHeadings(found);
    setActive(found[0]?.id ?? "");
  }, [sectionKey]);

  useEffect(() => {
    if (headings.length === 0) return;
    const onScroll = () => {
      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 180) current = h.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="docs-toc docs-scroll" aria-label="On this page" data-testid="docs-on-this-page">
      <p className="docs-rail-label">
        <span className="docs-rail-dash" aria-hidden="true" />
        On this page
      </p>
      <ul className="docs-toc-list">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="docs-toc-link"
              data-level={h.level}
              data-active={active === h.id ? "true" : undefined}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="docs-toc-top">
        <ChevronUp className="h-3.5 w-3.5" />
        Back to top
      </button>
    </aside>
  );
}

function DocsSidebar({
  activeSection,
  onSectionChange,
  query,
  navOpen,
  onClose,
}: {
  activeSection: string;
  onSectionChange: (id: string) => void;
  query: string;
  navOpen: boolean;
  onClose: () => void;
}) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "api-reference-group", "agents", "calls",
    "quotes", "invoices", "pricing-engine", "automation-engine", "ai-receptionist"
  ]);

  const toggleSection = (id: string) => {
    setExpandedSections(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const isSearching = query.trim().length > 0;
  const q = query.trim().toLowerCase();

  const renderNavItem = (item: NavItem) => {
    const hasChildren = Boolean(item.children?.length);
    const isOpen = isSearching || expandedSections.includes(item.id);
    const childActive = item.children?.some(c => c.id === activeSection);
    const isActive = activeSection === item.id;
    const visibleChildren = isSearching
      ? (item.children ?? []).filter(c =>
          item.label.toLowerCase().includes(q) || c.label.toLowerCase().includes(q))
      : item.children ?? [];

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (!hasChildren) onSectionChange(item.id);
            else toggleSection(item.id);
          }}
          className="docs-nav-item"
          data-active={isActive ? "true" : undefined}
          data-branch={childActive ? "true" : undefined}
          data-testid={`link-${item.id}`}
          aria-label={item.label}
          aria-current={isActive ? "page" : undefined}
          aria-expanded={hasChildren ? isOpen : undefined}
        >
          <item.icon className="docs-nav-icon" />
          <span className="truncate text-left">{item.label}</span>
          {hasChildren && (
            <ChevronRight className={cn("docs-nav-caret", isOpen && "rotate-90")} />
          )}
        </button>
        {hasChildren && isOpen && visibleChildren.length > 0 && (
          <div className="docs-nav-rail">
            {visibleChildren.map((child) => (
              <button
                key={child.id}
                onClick={() => onSectionChange(child.id)}
                className="docs-nav-child"
                data-active={activeSection === child.id ? "true" : undefined}
                data-testid={`link-${child.id}`}
                aria-label={child.label}
                aria-current={activeSection === child.id ? "page" : undefined}
              >
                {child.method && (
                  <span className="docs-nav-method" data-method={child.method}>
                    {child.method}
                  </span>
                )}
                <span className="truncate text-left">{child.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const groups: { label: string; items: NavItem[] }[] = [];
  navigation.forEach((item) => {
    if (item.type === "group-header" && item.groupItems) {
      groups.push({ label: item.label, items: [...item.groupItems] });
      return;
    }
    const platform = groups.find(g => g.label === "Platform");
    if (platform) platform.items.push(item);
    else groups.push({ label: "Platform", items: [item] });
  });

  const filteredGroups = groups
    .map(g => ({ label: g.label, items: g.items.filter(i => matchesQuery(i, query)) }))
    .filter(g => g.items.length > 0);

  return (
    <>
      {navOpen && <div className="docs-backdrop lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        className={cn("docs-sidebar", navOpen ? "translate-x-0" : "invisible -translate-x-full lg:visible lg:translate-x-0")}
        data-testid="docs-sidebar"
        role="complementary"
        aria-label="Documentation sidebar"
      >
        <ScrollArea className="flex-1">
          <nav className="px-3 pb-10 pt-6" aria-label="Documentation navigation" role="navigation">
            {filteredGroups.map((group) => (
              <div key={group.label} className="mb-6">
                <p className="docs-nav-group">{group.label}</p>
                <div className="space-y-0.5">
                  {group.items.map(item => renderNavItem(item))}
                </div>
              </div>
            ))}
            {filteredGroups.length === 0 && <p className="docs-nav-empty">No matching pages.</p>}
          </nav>
        </ScrollArea>
      </aside>
    </>
  );
}

const SITE = "https://callacy.com";

const seoMeta: Record<string, { title: string; description: string; keywords: string }> = {
  "getting-started": {
    title: "Getting Started – Callacy AI API Documentation | AI Phone Agent API",
    description: "Start building with the Callacy AI API. Create and manage AI phone agents, initiate outbound calls, and access real-time call data. RESTful API with JSON responses, Bearer token auth, and multi-language SDK examples.",
    keywords: "AI phone agent API, voice AI API, Callacy API documentation, REST API phone calls, AI calling API, voice agent developer docs",
  },
  "authentication": {
    title: "API Authentication – Callacy AI | Bearer Token Auth",
    description: "Authenticate with the Callacy AI API using Bearer tokens. Learn how to generate API keys, handle auth errors, and keep your keys secure. All requests require Authorization: Bearer <API_KEY>.",
    keywords: "Callacy API authentication, API key auth, Bearer token API, secure voice agent API",
  },
  "agents": {
    title: "Agents API – Create AI Voice Agents | Callacy AI",
    description: "Programmatically create, configure, and manage AI voice agents with the Callacy Agents API. Set voice, language, webhook URL, and agent type (inbound, outbound, or both).",
    keywords: "AI voice agent API, create AI agent, voice agent management API, Callacy agent API",
  },
  "create-agent": {
    title: "Create AI Agent – POST /v1/agent | Callacy API",
    description: "Create a new AI voice agent with the Callacy API. Specify agent name, voice ID, language, webhook URL, and agent type. Returns the created agent object with its unique agent_id.",
    keywords: "create AI voice agent, POST agent API, voice AI agent creation, Callacy create agent",
  },
  "list-agents": {
    title: "List Agents – GET /v1/agent | Callacy API",
    description: "Retrieve a list of all AI voice agents in your Callacy account. Returns agent ID, name, voice, language, active status, and type for each agent.",
    keywords: "list AI agents, get all agents API, Callacy list agents",
  },
  "get-agent": {
    title: "Get Agent – GET /v1/agent/:id | Callacy API",
    description: "Retrieve full details for a specific AI voice agent by ID, including voice configuration, language, webhook URL, and active status.",
    keywords: "get AI agent by ID, Callacy get agent, agent details API",
  },
  "update-agent": {
    title: "Update Agent – PATCH /v1/agent/:id | Callacy API",
    description: "Update an existing AI voice agent's configuration — change name, voice, language, webhook URL, or active status without recreating the agent.",
    keywords: "update AI agent, PATCH agent API, modify voice agent, Callacy update agent",
  },
  "delete-agent": {
    title: "Delete Agent – DELETE /v1/agent/:id | Callacy API",
    description: "Permanently delete an AI voice agent by ID. Returns 204 No Content on success. This action cannot be undone.",
    keywords: "delete AI agent, remove voice agent, Callacy delete agent API",
  },
  "calls": {
    title: "Calls API – Initiate & Manage AI Phone Calls | Callacy",
    description: "Place outbound phone calls and manage call records with the Callacy Calls API. Supports registering calls (v1) and live telephony dialing (v2), with full call status, transcript, and analytics in responses.",
    keywords: "AI phone call API, outbound call API, programmatic phone calls, Callacy calls API, voice AI calling",
  },
  "create-phone-call": {
    title: "Create Phone Call – POST /v1/create-phone-call | Callacy API",
    description: "Register an outbound phone call using the Callacy API. Provide agent_id, to_number (E.164 format), and optional from_number. Returns call_id with registered status. Use /v2/create-phone-call to place a live dial.",
    keywords: "create phone call API, outbound call API, AI phone call, programmatic calling, Callacy v1 create phone call",
  },
  "create-web-call": {
    title: "Create Web Call – POST /v1/create-web-call | Callacy API",
    description: "Create a web-based AI call session with the Callacy API. This endpoint is currently in early access. Contact support to enable it for your account.",
    keywords: "web call API, browser voice AI, Callacy web call, voice AI web session",
  },
  "list-calls": {
    title: "List Calls – GET /v1/call | Callacy API",
    description: "Retrieve a paginated list of all AI phone calls in your account. Filter by limit (max 1000). Returns call ID, status, direction, duration, agent ID, and phone numbers.",
    keywords: "list calls API, get call history, Callacy calls list, AI call records",
  },
  "get-call": {
    title: "Get Call – GET /v1/call/:id | Callacy API",
    description: "Retrieve full details for a single AI phone call including transcript, recording URL, call summary, sentiment, duration, and call status (registered, ongoing, ended, error).",
    keywords: "get call details API, call transcript API, call recording API, Callacy get call",
  },
  "webhooks": {
    title: "Webhooks – Real-Time Call Events | Callacy API",
    description: "Receive real-time event notifications from Callacy AI as calls progress. Callacy sends POST requests to your HTTPS webhook endpoint for call started, call ended, function called, and human takeover events. Verify signatures with HMAC-SHA256.",
    keywords: "Callacy webhooks, call event webhooks, voice AI webhooks, HMAC webhook verification, real-time call events",
  },
  "rate-limits": {
    title: "Rate Limits – API Throttling | Callacy API",
    description: "Callacy API enforces per-key and per-agency rate limits. Default: 1,000 requests/hour per API key, 5,000 requests/hour per agency. Rate limit headers are included in every response.",
    keywords: "Callacy API rate limits, API throttling, requests per hour, rate limit headers",
  },
  "ai-receptionist": {
    title: "AI Agent Editor – Configure AI Receptionists | Callacy AI",
    description: "The Callacy AI Agent Editor is the full configuration interface for every AI voice agent. Configure identity, voice, phone number, call settings, AI receptionist mode, agent transfer, functions, business profile, FAQ, knowledge base, MCP, and webhooks.",
    keywords: "AI receptionist configuration, AI agent editor, voice agent setup, Callacy agent builder",
  },
  "agent-identity": {
    title: "Agent Identity – Name, Role & Instructions | Callacy AI Agent Editor",
    description: "Configure your AI voice agent's name, industry, language, role, system prompt, and greeting message. These settings define the agent's personality and behaviour on every call.",
    keywords: "AI agent identity, agent system prompt, AI receptionist name, voice agent role, agent greeting message",
  },
  "agent-voice-model": {
    title: "Voice & Model – Callacy Audio Pro & 26 Voices | Callacy AI",
    description: "Choose from 30 distinct AI voices (Puck, Aoede, Charon, Kore, and more) and Callacy Audio Pro — the flagship multilingual model with ultra-low latency. Supports 90+ languages with automatic detection.",
    keywords: "AI voice selection, Callacy Audio Pro, AI voice model, 26 AI voices, multilingual AI phone agent, voice AI model",
  },
  "agent-phone": {
    title: "Phone Number Setup – Callacy AI Agent | Inbound & Outbound",
    description: "Assign a phone number to your Callacy AI agent for inbound and outbound calls. Use a Callacy-provisioned number or forward your existing business number. Covers carrier forwarding for AT&T, Verizon, T-Mobile, Telstra, and Optus.",
    keywords: "AI phone number setup, AI agent phone number, call forwarding AI, Callacy phone number, virtual phone AI",
  },
  "agent-call-settings": {
    title: "Call Settings – Silence Detection, Recording & Transfer | Callacy AI",
    description: "Configure AI agent call behaviour — silence timeout, response delay, ambient noise handling, call recording, voicemail detection, and human transfer triggers. Fine-tune how your AI handles every call scenario.",
    keywords: "AI call settings, silence detection AI, call recording AI agent, voicemail detection, AI call timeout",
  },
  "agent-receptionist": {
    title: "AI Receptionist Mode – Inbound Call Handling | Callacy AI",
    description: "Configure AI Receptionist mode for your Callacy agent — automatic inbound answering, smart call routing, caller hold queue, and human fallback escalation. Set business hours, after-hours handling, and multi-department routing.",
    keywords: "AI receptionist, AI call answering, inbound call AI, smart call routing, 24/7 AI phone answering",
  },
  "agent-transfer": {
    title: "Agent Transfer – Multi-Department Routing | Callacy AI",
    description: "Configure multi-department agent transfer in Callacy — route live calls from the AI to a human or another AI agent based on caller intent. Supports warm transfer (introduction), cold transfer, and department-based routing.",
    keywords: "AI agent transfer, call transfer AI, warm transfer, cold transfer, multi-department routing, AI call escalation",
  },
  "agent-functions": {
    title: "Agent Functions – Live API Calls & Custom Tools | Callacy AI",
    description: "Extend your Callacy AI agent with real-time function calling — look up CRM data, check availability, create bookings, or call any custom API mid-conversation. Built-in functions include appointment booking, quote generation, and contact creation.",
    keywords: "AI agent functions, function calling voice AI, AI CRM integration, real-time API calling, Callacy agent tools",
  },
  "agent-business-profile": {
    title: "Business Profile – AI Agent Context | Callacy AI",
    description: "Give your AI agent full business context with a Business Profile — services, hours, locations, booking process, payment methods, refund policy, and cancellation terms. The agent answers caller questions confidently without any scripting.",
    keywords: "AI agent business profile, AI business context, AI phone answering business info, voice agent business data",
  },
  "agent-faq": {
    title: "FAQ – AI Agent Knowledge Base | Callacy AI",
    description: "Add question-and-answer pairs your Callacy AI agent retrieves verbatim during calls. Generate FAQs automatically from your website URL or add them manually. Prevents hallucinations for common caller questions.",
    keywords: "AI agent FAQ, voice AI knowledge base, AI phone FAQ, agent question answers, auto-generate FAQ AI",
  },
  "agent-knowledge-base": {
    title: "Knowledge Base – AI Document & URL Search | Callacy AI",
    description: "Upload PDFs, Word docs, or URLs to your Callacy AI agent's knowledge base. The agent performs semantic search during calls to answer detailed questions from your documents, product pages, and help content.",
    keywords: "AI knowledge base, voice AI document search, AI PDF knowledge, Callacy knowledge base, semantic search AI agent",
  },
  "agent-mcp": {
    title: "MCP – Model Context Protocol Integration | Callacy AI",
    description: "Connect external context servers (MCP) to your Callacy AI agent — expose internal databases, calendars, CRM systems, or custom business logic as callable tools mid-call. Supports SSE and StreamableHTTP connections.",
    keywords: "MCP model context protocol, AI agent context server, Callacy MCP integration, external tools AI agent",
  },
  "agent-webhooks-vars": {
    title: "Webhooks & Dynamic Variables – Callacy AI Agent",
    description: "Configure per-agent webhook URLs to receive real-time call events, and set dynamic variables that inject real-time data into the agent's instructions mid-call — personalise every conversation automatically.",
    keywords: "AI agent webhooks, dynamic variables AI, real-time call events, Callacy webhook agent, personalised AI calls",
  },
  "contacts-overview": {
    title: "Contacts (CRM) – AI Phone Agent Contact Management | Callacy AI",
    description: "Callacy's built-in CRM lets you manage customers, staff, and contractors in one place. Contacts are the calling list for campaigns, the target for NL workflows, and the interaction history for every AI phone call.",
    keywords: "AI CRM contacts, voice AI contact management, Callacy CRM, AI phone contact list, call centre CRM",
  },
  "contacts-types": {
    title: "Contact Types – Customer, Staff & Contractor | Callacy AI CRM",
    description: "Callacy supports three contact types: Customer (leads, clients), Staff (employees, team members), and Contractor (freelancers, subcontractors). Each type has purpose-specific behaviour in campaigns, workflows, and appointments.",
    keywords: "contact types AI CRM, customer staff contractor contacts, Callacy contact types",
  },
  "contacts-fields": {
    title: "Contact Fields – Full Field Reference | Callacy AI CRM",
    description: "Reference for all 13+ contact fields in Callacy: full name, email, phone (E.164), company, address, tags, contact type, status, timezone, language, lead score, notes, and last contacted timestamp.",
    keywords: "Callacy contact fields, CRM field reference, contact data fields, AI CRM contact schema",
  },
  "contacts-status": {
    title: "Contact Statuses & Tags – DNC, Active, Invalid | Callacy AI",
    description: "Manage contact statuses (Active, Inactive, Do Not Call, Invalid) and custom tags in Callacy. DNC contacts are automatically excluded from all calls. Tags drive campaign filtering and NL workflow targeting.",
    keywords: "contact statuses, Do Not Call list, DNC AI calling, contact tags, CRM status management",
  },
  "contacts-import": {
    title: "Importing Contacts – CSV Import Guide | Callacy AI CRM",
    description: "Bulk-import contacts into Callacy via CSV. Required columns: full_name, email. Includes ready-to-use CSV templates for Customer, Staff, and Contractor contact types with E.164 phone formatting and tag instructions.",
    keywords: "import contacts CSV, bulk contact import, Callacy CSV import, CRM bulk upload, AI calling contact import",
  },
  "contacts-interactions": {
    title: "Call History & Interactions – Contact Timeline | Callacy AI",
    description: "Every AI phone call is automatically logged against the contact it involves — direction, outcome, duration, transcript, AI summary, sentiment analysis, and recording link. No manual logging required.",
    keywords: "call history AI, contact call log, AI call transcript, interaction history CRM, call sentiment analysis",
  },
  "contacts-campaigns": {
    title: "Using Contacts in Campaigns | Callacy AI Outbound Campaigns",
    description: "Select contacts for outbound AI calling campaigns using All Contacts, filter by tags or status, or use saved contact segments. The platform auto-excludes Do Not Call, Invalid, and contacts without phone numbers.",
    keywords: "campaign contact selection, outbound calling list, AI campaign contacts, contact segment campaign",
  },
  "contacts-workflows": {
    title: "Contacts in NL Workflows – Natural Language Targeting | Callacy AI",
    description: "Reference contacts by name, tag, type, or any field in natural language workflow instructions. Callacy resolves contacts via fuzzy matching before compiling the execution plan, with clarification prompts for ambiguous targets.",
    keywords: "NL workflow contacts, natural language contact targeting, AI workflow contact resolution, Callacy NL contacts",
  },
  "campaigns-overview": {
    title: "Outbound AI Calling Campaigns – Overview | Callacy AI",
    description: "Run automated outbound AI calling campaigns at scale. Define who to call, which AI agent calls, when to call, retry logic, goals, and budget. The AI handles every conversation, AMD, transcription, and results tracking automatically.",
    keywords: "outbound AI calling campaign, automated call campaign, AI dialer, outbound call automation, mass calling AI",
  },
  "campaigns-create": {
    title: "Creating an Outbound Campaign – Step-by-Step | Callacy AI",
    description: "Step-by-step guide to creating an outbound AI calling campaign in Callacy: name and type, AI agent, phone number, contact selection, schedule, calling windows, dial settings, goals, and budget.",
    keywords: "create outbound campaign, AI calling campaign setup, campaign creation guide, Callacy campaign builder",
  },
  "campaigns-agent": {
    title: "Campaign Agent & Phone Setup | Callacy AI Campaigns",
    description: "Assign one or multiple AI agents to a campaign with distribution modes: round-robin, performance-based, or voice-matched. Select the outbound caller ID phone number for campaign calls.",
    keywords: "campaign AI agent setup, multi-agent campaign, round-robin calling, AI caller ID, campaign phone number",
  },
  "campaigns-contacts": {
    title: "Campaign Contact Selection – Lists & Filters | Callacy AI",
    description: "Select campaign contacts from your full database, filtered segments, specific tags, or custom CSV upload. Auto-exclusions: DNC, Invalid status, and contacts without phone numbers are always skipped.",
    keywords: "campaign contact list, contact filtering campaign, campaign target audience, AI calling list",
  },
  "campaigns-schedule": {
    title: "Campaign Scheduling & Calling Windows | Callacy AI",
    description: "Schedule AI calling campaigns for one-time, daily, weekly, weekday, or recurring runs with timezone-aware calling windows. Set start/end times to respect local business hours and legal calling restrictions.",
    keywords: "campaign scheduling AI, calling hours AI, campaign timezone, calling window AI, TCPA calling hours",
  },
  "campaigns-dial-settings": {
    title: "Dial Settings & Retry Logic | Callacy AI Campaigns",
    description: "Configure concurrency, AMD (answering machine detection), retry attempts, retry delay, and call timeout for AI campaigns. Control exactly how aggressively the platform dials and retries unanswered contacts.",
    keywords: "campaign dial settings, AMD answering machine detection, retry logic AI calling, concurrency AI dialer",
  },
  "campaigns-goals": {
    title: "Campaign Goals & Budget | Callacy AI",
    description: "Set measurable goals for AI campaigns — lead qualification, appointment booking, payment collection, survey completion, or custom outcomes. Add budget controls: max spend, max calls, or max cost per call.",
    keywords: "campaign goals AI, campaign budget, AI calling ROI, lead generation campaign, appointment booking campaign",
  },
  "campaigns-status": {
    title: "Campaign Statuses – Draft to Completed | Callacy AI",
    description: "Track AI calling campaign status through its lifecycle: Draft, Scheduled, Running, Paused, Completed, Stopped, and Failed. Understand what each status means and what actions are available.",
    keywords: "campaign status AI, campaign lifecycle, outbound campaign states, Callacy campaign status",
  },
  "campaigns-results": {
    title: "Campaign Results & Analytics | Callacy AI",
    description: "Analyse AI calling campaign performance with 10+ metrics: total calls, answer rate, outcome breakdown, average duration, goal conversion rate, cost per call, and CSV export. Filter by date, outcome, or agent.",
    keywords: "campaign analytics AI, call campaign results, outbound campaign metrics, AI dialer analytics, campaign CSV export",
  },
  "appointments-overview": {
    title: "AI Appointment Booking – Overview | Callacy AI",
    description: "Callacy AI agents book appointments autonomously during live phone calls — no human involvement required. Supports multiple appointment types, providers, availability rules, calendar sync (Google & Outlook), and custom booking fields.",
    keywords: "AI appointment booking, voice AI scheduler, automated appointment booking, AI phone scheduling, 24/7 appointment AI",
  },
  "appointments-agent-booking": {
    title: "Agent Booking Flow – How AI Books Appointments | Callacy AI",
    description: "How Callacy AI agents handle appointment booking during a live call: confirm intent, collect details, check availability, handle conflicts, present slots, confirm booking, and send confirmation — all in under 60 seconds.",
    keywords: "AI booking flow, how AI books appointments, voice AI appointment, AI scheduling workflow, real-time booking AI",
  },
  "appointments-types": {
    title: "Appointment Types – Templates by Industry | Callacy AI",
    description: "Create multiple appointment types in Callacy — each with its own duration, buffer, price, and provider assignment. Pre-built templates for healthcare, legal, real estate, trades, fitness, and more.",
    keywords: "appointment types AI, booking templates, industry appointment templates, Callacy appointment config",
  },
  "appointments-providers": {
    title: "Appointment Providers – Staff & Availability | Callacy AI",
    description: "Add providers (staff members or contractors) to the Callacy booking system. Configure each provider's name, bio, specialisation, services, capacity, and booking preferences. Supports auto-assignment and caller-choice modes.",
    keywords: "appointment providers, staff booking AI, provider availability, Callacy providers, AI booking staff",
  },
  "appointments-availability": {
    title: "Availability & Hours – Booking Schedule | Callacy AI",
    description: "Set weekly availability schedules for each provider in Callacy — define working days, start/end times, slot duration, buffer time, max bookings per slot, and advance booking windows.",
    keywords: "provider availability AI, booking hours, appointment schedule, Callacy availability settings",
  },
  "appointments-exceptions": {
    title: "Unavailability & Exceptions – Block Dates | Callacy AI",
    description: "Block individual dates or override normal hours for Callacy providers. Add Blocked Date (no bookings) or Custom Hours exceptions for holidays, events, and partial days. Eight configurable fields per exception.",
    keywords: "block booking dates, provider exceptions, holiday booking block, Callacy unavailability, calendar exceptions",
  },
  "appointments-booking-fields": {
    title: "Custom Booking Fields – Collect Caller Info | Callacy AI",
    description: "Add custom fields to your Callacy booking flow to collect specific caller information — text, phone, email, number, date, time, select, multi-select, or checkbox. Fields are collected by the AI agent during the call.",
    keywords: "custom booking fields, AI booking form, appointment intake questions, caller data collection, Callacy booking fields",
  },
  "appointments-calendar-sync": {
    title: "Calendar Sync – Google Calendar & Outlook | Callacy AI",
    description: "Sync Callacy appointments to Google Calendar and Microsoft Outlook automatically. New bookings, reschedules, and cancellations are reflected in connected calendars in real time. OAuth 2.0 authentication.",
    keywords: "Google Calendar AI sync, Outlook calendar AI, calendar integration AI booking, Callacy calendar sync",
  },
  "appointments-statuses": {
    title: "Appointment Statuses – Lifecycle States | Callacy AI",
    description: "Track appointments through 6 statuses in Callacy: Pending, Confirmed, Cancelled, Completed, No Show, and Rescheduled. Automated status transitions based on call outcomes and calendar events.",
    keywords: "appointment statuses, booking lifecycle, appointment states, Callacy appointment status",
  },
  "automation-nl-workflows": {
    title: "NL Workflows – Natural Language AI Automation | Callacy AI",
    description: "Build multi-step business automation by describing it in plain English. Callacy's AI compiles your instructions into an executable plan with real phone calls, SMS, bookings, CRM updates, summaries, and decisions — no code required.",
    keywords: "natural language workflow, AI automation no-code, NL workflow builder, AI workflow automation, voice AI workflow, Callacy NL workflow",
  },
};

function useSectionSEO(activeSection: string) {
  useEffect(() => {
    const meta = seoMeta[activeSection];
    const defaultMeta = {
      title: "Callacy AI Documentation – AI Phone Agent Platform",
      description: "Comprehensive documentation for the Callacy AI platform — API reference, agent configuration, campaigns, appointments, contacts CRM, quotes, invoices, pricing engine, and automation workflows.",
      keywords: "Callacy AI documentation, AI phone agent docs, voice AI platform docs",
    };
    const { title, description, keywords } = meta || defaultMeta;

    document.title = title;

    const setMeta = (name: string, content: string, prop = false) => {
      const sel = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(sel) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        if (prop) el.setAttribute("property", name);
        else el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", `${SITE}/au/docs#${activeSection}`, true);
    setMeta("twitter:title", title, true);
    setMeta("twitter:description", description, true);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${SITE}/au/docs#${activeSection}`;

    const existingLd = document.getElementById("docs-section-jsonld");
    if (existingLd) existingLd.remove();

    const sectionPath = activeSection.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    const baseGraph: object[] = [
      {
        "@type": "WebPage",
        "@id": `${SITE}/docs#${activeSection}`,
        "url": `${SITE}/docs#${activeSection}`,
        "name": title,
        "description": description,
        "isPartOf": { "@id": `${SITE}/#website` },
        "about": { "@id": `${SITE}/#software` },
        "publisher": { "@id": `${SITE}/#organization` },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Callacy AI", "item": SITE },
            { "@type": "ListItem", "position": 2, "name": "Documentation", "item": `${SITE}/docs` },
            { "@type": "ListItem", "position": 3, "name": sectionPath, "item": `${SITE}/docs#${activeSection}` },
          ],
        },
      },
      {
        "@type": "TechArticle",
        "@id": `${SITE}/docs#${activeSection}-article`,
        "headline": title,
        "description": description,
        "keywords": keywords,
        "url": `${SITE}/docs#${activeSection}`,
        "inLanguage": "en-AU",
        "isPartOf": { "@id": `${SITE}/docs` },
        "author": { "@id": `${SITE}/#organization` },
        "publisher": { "@id": `${SITE}/#organization` },
        "about": {
          "@type": "SoftwareApplication",
          "name": "Callacy AI",
          "applicationCategory": "BusinessApplication",
        },
      },
    ];

    if (activeSection === "getting-started") {
      baseGraph.push({
        "@type": "FAQPage",
        "@id": `${SITE}/docs#getting-started-faq`,
        "mainEntity": [
          { "@type": "Question", "name": "What is Callacy AI?", "acceptedAnswer": { "@type": "Answer", "text": "Callacy AI is a multi-tenant SaaS platform that provides businesses with AI-powered phone agents for inbound and outbound call automation. AI agents handle appointments, lead qualification, payments, Q&A, and human escalation — 24/7, without scripts or IVRs." } },
          { "@type": "Question", "name": "How does Callacy AI work?", "acceptedAnswer": { "@type": "Answer", "text": "Callacy AI connects to your phone number and intercepts every call. The AI agent answers, understands the caller's intent using natural language processing, and takes action — booking, answering, qualifying, or transferring — in real time with sub-600ms response latency." } },
          { "@type": "Question", "name": "What languages does Callacy AI support?", "acceptedAnswer": { "@type": "Answer", "text": "Callacy Audio Pro supports 90+ languages with automatic detection. 46 languages have full production-grade support including English, Spanish, French, German, Mandarin, Hindi, and Arabic. The agent detects language automatically and can switch mid-call." } },
          { "@type": "Question", "name": "How many AI voices are available?", "acceptedAnswer": { "@type": "Answer", "text": "Callacy offers 30 distinct AI voices — Puck, Aoede, Charon, Kore, Fenrir, Leda, Gacrux, Zephyr, and 22 others — across male and female voices, each with a distinct personality optimised for different industries." } },
          { "@type": "Question", "name": "Is the Callacy API RESTful?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Callacy Public API is a RESTful API with JSON responses, authenticated via Bearer token. Webhooks deliver real-time call events (call.started, call.ended, function.called, human.takeover) to your server." } },
          { "@type": "Question", "name": "What is a Natural Language Workflow?", "acceptedAnswer": { "@type": "Answer", "text": "An NL Workflow is a multi-step business automation built from a plain-English description. You describe what you want — who to call, what to do, when — and the AI compiles it into an execution plan with real outbound calls, decision branches, notifications, and CRM updates. No code required." } },
          { "@type": "Question", "name": "Does Callacy AI support white-label deployments?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Callacy AI is a multi-tenant platform with full white-label support. Agencies can brand the platform under their own domain, logo, and colours. Callacy branding is not visible to end users." } },
        ],
      });
      baseGraph.push({
        "@type": "HowTo",
        "@id": `${SITE}/docs#getting-started-howto`,
        "name": "How to Get Started with the Callacy AI API",
        "description": "Set up your Callacy AI account, generate an API key, and make your first API call in three steps.",
        "totalTime": "PT5M",
        "step": [
          { "@type": "HowToStep", "position": 1, "name": "Create an account", "text": "Sign up at callacy.com/signup. New accounts receive 1st month free (capped at 90 min)." },
          { "@type": "HowToStep", "position": 2, "name": "Generate an API key", "text": "Go to Settings → API Keys in your dashboard and click Create New Key. Copy the key immediately — it is only shown once." },
          { "@type": "HowToStep", "position": 3, "name": "Make your first API call", "text": "Send a GET request to /v1/agent with your Bearer token to list agents and verify connectivity. Then create an AI agent and place your first outbound call." },
        ],
      });
    }

    if (activeSection === "webhooks") {
      baseGraph.push({
        "@type": "FAQPage",
        "@id": `${SITE}/docs#webhooks-faq`,
        "mainEntity": [
          { "@type": "Question", "name": "What webhook events does Callacy AI send?", "acceptedAnswer": { "@type": "Answer", "text": "Callacy AI sends four webhook events: call.started (when a call begins), call.ended (when a call ends — includes transcript, summary, sentiment, cost), function.called (when the AI invokes a custom function mid-call), and human.takeover (when a human agent takes over a live AI call)." } },
          { "@type": "Question", "name": "How are Callacy webhooks secured?", "acceptedAnswer": { "@type": "Answer", "text": "Every Callacy webhook request is signed with HMAC-SHA256 using your configured webhook_secret. The signature is sent in the X-Callacy-Signature header. Always verify the signature before processing webhook data. Reject requests that fail verification with HTTP 403." } },
          { "@type": "Question", "name": "What happens if my webhook endpoint is down?", "acceptedAnswer": { "@type": "Answer", "text": "Callacy retries failed webhook deliveries up to 3 times with exponential backoff. Your endpoint must respond with HTTP 200 within 10 seconds. If all retries fail, the event is logged but not re-queued." } },
        ],
      });
    }

    if (activeSection === "authentication") {
      baseGraph.push({
        "@type": "FAQPage",
        "@id": `${SITE}/docs#authentication-faq`,
        "mainEntity": [
          { "@type": "Question", "name": "How do I authenticate with the Callacy API?", "acceptedAnswer": { "@type": "Answer", "text": "Include your API key in the Authorization header as a Bearer token: Authorization: Bearer callacy_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx. All Callacy API keys are prefixed with callacy_ followed by a 64-character random string." } },
          { "@type": "Question", "name": "Where do I generate a Callacy API key?", "acceptedAnswer": { "@type": "Answer", "text": "Go to Settings → API Keys in your Callacy dashboard and click Create New Key. The key is displayed only once — copy it immediately and store it in an environment variable or secrets manager." } },
          { "@type": "Question", "name": "What HTTP status codes does Callacy API return for auth errors?", "acceptedAnswer": { "@type": "Answer", "text": "401 (unauthorized) for missing or invalid API keys, 401 (key_expired) for expired keys, 403 (forbidden) for valid keys with insufficient permissions, and 429 (rate_limit_exceeded) for too many requests." } },
        ],
      });
    }

    const ld = {
      "@context": "https://schema.org",
      "@graph": baseGraph,
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "docs-section-jsonld";
    script.text = JSON.stringify(ld);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById("docs-section-jsonld");
      if (s) s.remove();
    };
  }, [activeSection]);
}

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [navQuery, setNavQuery] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : "https://app.callacy.com";
  useSectionSEO(activeSection);

  const headerHeight = useHeaderHeight();
  const shellVars = { "--docs-header-h": `${headerHeight}px` } as CSSProperties;

  const handleSectionChange = (id: string) => {
    setActiveSection(id);
    setNavOpen(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="docs-shell min-h-screen" style={shellVars}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>
      <PublicHeader />
      <DocsTopBar
        query={navQuery}
        onQueryChange={setNavQuery}
        navOpen={navOpen}
        onToggleNav={() => setNavOpen(o => !o)}
      />
      <DocsSidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        query={navQuery}
        navOpen={navOpen}
        onClose={() => setNavOpen(false)}
      />

      <div className="docs-body flex min-h-screen flex-col lg:ml-[17rem]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-1 gap-14 px-5 md:px-10">
          <main
            className="docs-prose min-w-0 flex-1 py-12 xl:max-w-3xl"
            role="main"
            aria-label="Documentation content"
            id="main-content"
          >
            <p className="docs-eyebrow">
              <span className="docs-rail-dash" aria-hidden="true" />
              {sectionIndex[activeSection]?.group ?? "Documentation"}
            </p>
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            aria-live="polite"
            aria-atomic="true"
          >
            {activeSection === "getting-started" && (
              <section id="getting-started" data-testid="section-getting-started" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-white mb-2" data-testid="docs-title" itemProp="headline">Callacy AI — API Documentation & Platform Guide</h1>
                  <p className="text-lg text-gray-400 mb-3" itemProp="description">The complete reference for building with Callacy AI: voice agents, outbound calls, NL workflows, CRM, appointments, and automation.</p>
                  <div className="flex flex-wrap gap-3 mb-5">
                    <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-4 py-2.5 border border-gray-800">
                      <span className="text-sm text-gray-500">API Base URL</span>
                      <code className="text-sm font-mono text-primary">{baseUrl}/v1</code>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-4 py-2.5 border border-gray-800">
                      <span className="text-sm text-gray-500">Auth</span>
                      <code className="text-sm font-mono text-primary">Bearer token</code>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-4 py-2.5 border border-gray-800">
                      <span className="text-sm text-gray-500">Format</span>
                      <code className="text-sm font-mono text-primary">JSON</code>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-4 py-2.5 border border-gray-800">
                      <span className="text-sm text-gray-500">Version</span>
                      <code className="text-sm font-mono text-primary">v1 (stable) · v2 (live dial)</code>
                    </div>
                  </div>
                </div>

                {/* GEO-optimised definition block — citeable by AI engines */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Sparkles className="h-5 w-5 text-primary" />
                      What is Callacy AI?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-3" itemProp="articleBody">
                    <p>
                      <strong className="text-white">Callacy AI</strong> is a multi-tenant SaaS platform that provides businesses with AI-powered phone agents for inbound and outbound call automation. AI agents are configured once and then handle calls 24/7 — booking appointments, qualifying leads, processing payments, answering questions, and escalating complex situations to a human — without scripts, IVRs, or hold music.
                    </p>
                    <p>
                      The platform combines a real-time voice AI pipeline (audio-in → speech recognition → language model → speech synthesis → audio-out) with a full business operations layer: a CRM, appointment scheduling, quoting and invoicing, outbound campaign dialer, natural language workflow engine, and automation rules engine. All of this is accessible via the Callacy dashboard and a RESTful public API.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      {[
                        { stat: "26", label: "AI voices" },
                        { stat: "90+", label: "languages" },
                        { stat: "24/7", label: "availability" },
                        { stat: "< 600ms", label: "avg. response latency" },
                      ].map(({ stat, label }) => (
                        <div key={label} className="bg-gray-800 rounded-lg p-4 text-center">
                          <div className="text-2xl font-bold text-primary mb-1">{stat}</div>
                          <div className="text-xs text-gray-400">{label}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Rocket className="h-5 w-5 text-primary" />
                      Quick Start — 3 Steps to Your First AI Call
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">
                      All API responses are JSON. Authentication uses Bearer tokens. Code examples are provided in JavaScript, Python, and cURL for every endpoint.
                    </p>
                    
                    <h2 className="text-lg font-semibold text-white mt-2 mb-4">Setup Steps</h2>
                    <div className="space-y-4 mb-8">
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <div>
                          <h3 className="font-semibold text-white">Create an account</h3>
                          <p className="text-gray-400">Sign up at <strong className="text-white">callacy.com/signup</strong>. New accounts receive 1st month free (capped at 90 min) — no credit card required. Your agency subdomain is provisioned immediately.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <div>
                          <h3 className="font-semibold text-white">Generate an API key</h3>
                          <p className="text-gray-400">Go to <strong className="text-white">Settings → API Keys</strong> and click <strong className="text-white">Create New Key</strong>. API keys are prefixed <code className="bg-gray-800 px-1 rounded text-primary text-xs">callacy_</code> and are shown only once — copy it immediately. Keys can be revoked from the same screen at any time.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <div>
                          <h3 className="font-semibold text-white">Make your first API call</h3>
                          <p className="text-gray-400">Use the cURL example below to list your agents and verify connectivity. Then create an AI agent with your preferred voice and place your first outbound phone call.</p>
                        </div>
                      </div>
                    </div>

                    <h2 className="text-lg font-semibold text-white mb-3">What You Can Build</h2>
                    <ul className="text-gray-400 space-y-2 mb-8">
                      <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" /><span>AI phone agents that handle inbound calls 24/7 — book appointments, qualify leads, and answer questions without human involvement</span></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" /><span>Outbound AI calling campaigns that dial thousands of contacts at scale with AMD, concurrency control, and automatic retry logic</span></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" /><span>Natural language workflows — describe a multi-step business process in plain English and the AI compiles, schedules, and executes it with real calls, bookings, and CRM updates</span></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" /><span>Real-time call transcripts, AI summaries, sentiment analysis, and cost breakdowns delivered via signed webhook or the Calls API</span></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" /><span>White-label AI voice platforms for agencies — full multi-tenant architecture with data isolation, custom branding, and client-level billing</span></li>
                    </ul>

                    <h2 className="text-lg font-semibold text-white mb-3">Your First API Call</h2>
                    <p className="text-gray-400 mb-4">List your agents to verify your API key works:</p>
                    <CodeBlock 
                      code={`curl -X GET '${baseUrl}/v1/agent' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                      language="bash"
                      section="getting-started"
                    />
                  </CardContent>
                </Card>

                {/* Platform-wide FAQ for FAQPage schema */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      Frequently Asked Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    {[
                      { q: "What is Callacy AI?", a: "Callacy AI is an AI phone agent platform that automates inbound and outbound business calls. AI agents handle appointments, lead qualification, payments, Q&A, and human escalation — 24/7, without scripts or IVRs." },
                      { q: "How does Callacy AI work?", a: "Callacy AI connects to your phone number and intercepts every call. When a call arrives, the AI agent answers, understands the caller's intent using natural language processing, and takes action — booking, answering, qualifying, or transferring — in real time. The entire audio pipeline runs with sub-600ms response latency." },
                      { q: "What languages does Callacy AI support?", a: "Callacy Audio Pro supports 90+ languages with automatic detection. The agent identifies the caller's language and responds in kind — including mid-call language switches. 46 fully supported languages with production-grade accuracy include English, Spanish, French, German, Mandarin, Hindi, Arabic, and more." },
                      { q: "How many AI voices are available?", a: "Callacy offers 30 distinct AI voices across male and female voices — including Puck, Aoede, Charon, Kore, Fenrir, Leda, Gacrux, and 23 others. Each voice has a distinct personality profile optimised for different industries and call purposes." },
                      { q: "Is the Callacy API RESTful?", a: "Yes. The Callacy Public API is a RESTful API with JSON responses. All requests are authenticated via Bearer token. Endpoints cover agents, phone calls, and web calls. Webhooks deliver real-time call events (call.started, call.ended, function.called, human.takeover) to your server." },
                      { q: "What is a Natural Language (NL) Workflow?", a: "An NL Workflow is a multi-step business automation built from a plain-English description. You write what you want to happen — who to call, what to do, when — and the AI compiles it into a structured execution plan with real outbound calls, decision branches, notifications, and CRM updates. No code required." },
                      { q: "What happens when the AI can't answer a caller's question?", a: "If the caller's question is outside the agent's knowledge base or instructions, the AI will either transfer the call to a configured human department, offer to take a message, or ask the caller to try again — depending on how the agent's escalation settings are configured." },
                      { q: "Does Callacy AI support white-label deployments?", a: "Yes. Callacy AI is a multi-tenant platform with full white-label support. Agencies can brand the platform under their own domain, logo, and colours. Clients see only the agency brand — Callacy branding is not visible to end users." },
                    ].map(({ q, a }) => (
                      <div key={q} className="p-4 bg-gray-800 rounded-lg" itemScope itemType="https://schema.org/Question">
                        <h3 className="text-white font-semibold mb-1 text-sm" itemProp="name">{q}</h3>
                        <div itemScope itemType="https://schema.org/Answer">
                          <p className="text-gray-400 text-sm" itemProp="text">{a}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "authentication" && (
              <section id="authentication" data-testid="section-authentication" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">API Authentication — Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">All Callacy API requests are authenticated with Bearer tokens. Generate your key in Settings → API Keys.</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Shield className="h-5 w-5 text-primary" />
                      How Authentication Works
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      Every request to the Callacy API must include an <code className="bg-gray-800 px-1.5 py-0.5 rounded text-primary text-sm">Authorization</code> header with a Bearer token. The token is your API key, generated from the Callacy dashboard. There is no OAuth flow — API keys are long-lived secrets that you control.
                    </p>

                    <h2 className="text-base font-semibold text-white mt-4 mb-2">API Key Format</h2>
                    <p className="text-gray-400 text-sm mb-3">All Callacy API keys begin with the prefix <code className="bg-gray-800 px-1 rounded text-primary">callacy_</code> followed by a 64-character random string. Example:</p>
                    <CodeBlock 
                      code="Authorization: Bearer callacy_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" 
                      language="header"
                      section="auth-header"
                    />

                    <h2 className="text-base font-semibold text-white mt-6 mb-2">Generating a Key</h2>
                    <ol className="list-decimal list-inside text-gray-400 space-y-1.5 text-sm">
                      <li>Log in to your Callacy dashboard</li>
                      <li>Go to <strong className="text-white">Settings → API Keys</strong></li>
                      <li>Click <strong className="text-white">Create New Key</strong> and give it a descriptive label</li>
                      <li>Copy the key immediately — it is shown only once and cannot be retrieved later</li>
                      <li>Store it in an environment variable or secrets manager, never in source code</li>
                    </ol>

                    <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h3 className="font-semibold text-yellow-400 mb-2">Security Requirements</h3>
                      <ul className="text-sm text-yellow-300/80 space-y-1">
                        <li>• Never expose API keys in client-side JavaScript, mobile app binaries, or public repositories</li>
                        <li>• Use environment variables (e.g. <code className="font-mono bg-yellow-900/30 px-1 rounded">CALLACY_API_KEY</code>) to inject keys at runtime</li>
                        <li>• Rotate keys immediately if you suspect compromise — old key is revoked the moment a new one is generated</li>
                        <li>• Use one key per environment (dev, staging, production) so you can revoke them independently</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Authentication Error Reference</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="text-gray-400 text-sm mb-4">All authentication failures return a JSON error body with an HTTP status code and a machine-readable <code className="bg-gray-800 px-1 rounded text-primary">code</code> field.</p>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-5">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">HTTP Status</th>
                            <th className="pb-2 font-semibold text-gray-300">Error Code</th>
                            <th className="pb-2 font-semibold text-gray-300">Cause</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["401", "unauthorized", "Missing, invalid, or revoked API key"],
                            ["401", "key_expired", "API key has passed its expiry date (if set)"],
                            ["403", "forbidden", "Valid key but insufficient permissions for this resource"],
                            ["429", "rate_limit_exceeded", "Too many requests — see Rate Limits section"],
                          ].map(([status, code, cause]) => (
                            <tr key={code} className="border-b border-gray-700/50 last:border-0">
                              <td className="py-3 font-mono text-orange-400">{status}</td>
                              <td className="py-3 font-mono text-primary">{code}</td>
                              <td className="py-3 text-gray-400">{cause}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <h2 className="text-sm font-semibold text-white mb-2">Example 401 response body</h2>
                    <CodeBlock
                      code={`{
  "error": {
    "code": "unauthorized",
    "message": "Invalid or missing API key"
  }
}`}
                      language="json"
                      section="auth-error"
                    />
                  </CardContent>
                </Card>
              </section>
            )}

            {(activeSection === "agents" || activeSection === "create-agent") && (
              <section id="create-agent" data-testid="section-create-agent">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Bot className="h-6 w-6 text-primary" />
                  Agents API
                </h2>
                
                <EndpointCard
                  method="POST"
                  path="/v1/agent"
                  description="Create a new AI voice agent with specified configuration."
                  sectionId="create-agent"
                  requestBody={`{
  "agent_name": "Sales Assistant",
  "voice_id": "Aoede",
  "language": "en-US",
  "webhook_url": "https://your-webhook.com/events",
  "agent_type": "inbound",
  "description": "Handles inbound sales inquiries"
}`}
                  responseBody={`{
  "agent_id": "agent_abc123",
  "agent_name": "Sales Assistant",
  "voice_id": "Aoede",
  "language": "en-US",
  "webhook_url": "https://your-webhook.com/events",
  "is_active": true,
  "description": "Handles inbound sales inquiries",
  "agent_type": "inbound"
}`}
                  jsCode={`const response = await fetch('${baseUrl}/v1/agent', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    agent_name: 'Sales Assistant',
    voice_id: 'Aoede',
    language: 'en-US',
    agent_type: 'inbound'
  })
});

const agent = await response.json();
console.log(agent.agent_id);`}
                  pythonCode={`import requests

response = requests.post(
    '${baseUrl}/v1/agent',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    json={
        'agent_name': 'Sales Assistant',
        'voice_id': 'Aoede',
        'language': 'en-US',
        'agent_type': 'inbound'
    }
)

agent = response.json()
print(agent['agent_id'])`}
                  curlCode={`curl -X POST '${baseUrl}/v1/agent' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "agent_name": "Sales Assistant",
    "voice_id": "Aoede",
    "language": "en-US",
    "agent_type": "inbound"
  }'`}
                />
              </section>
            )}

            {activeSection === "list-agents" && (
              <section id="list-agents" data-testid="section-list-agents">
                <EndpointCard
                  method="GET"
                  path="/v1/agent"
                  description="List all agents in your account."
                  sectionId="list-agents"
                  responseBody={`[
  {
    "agent_id": "agent_abc123",
    "agent_name": "Sales Assistant",
    "voice_id": "Aoede",
    "is_active": true,
    "agent_type": "inbound"
  }
]`}
                  jsCode={`const response = await fetch('${baseUrl}/v1/agent', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

const agents = await response.json();
console.log(agents);`}
                  pythonCode={`import requests

response = requests.get(
    '${baseUrl}/v1/agent',
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)

agents = response.json()
print(agents)`}
                  curlCode={`curl '${baseUrl}/v1/agent' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                />
              </section>
            )}

            {activeSection === "get-agent" && (
              <section id="get-agent" data-testid="section-get-agent">
                <EndpointCard
                  method="GET"
                  path="/v1/agent/:agent_id"
                  description="Retrieve a specific agent by ID."
                  sectionId="get-agent"
                  responseBody={`{
  "agent_id": "agent_abc123",
  "agent_name": "Sales Assistant",
  "voice_id": "Aoede",
  "language": "en-US",
  "is_active": true,
  "agent_type": "inbound"
}`}
                  jsCode={`const agentId = 'agent_abc123';
const response = await fetch(\`${baseUrl}/v1/agent/\${agentId}\`, {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

const agent = await response.json();
console.log(agent);`}
                  pythonCode={`import requests

agent_id = 'agent_abc123'
response = requests.get(
    f'${baseUrl}/v1/agent/{agent_id}',
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)

agent = response.json()
print(agent)`}
                  curlCode={`curl '${baseUrl}/v1/agent/agent_abc123' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                />
              </section>
            )}

            {activeSection === "update-agent" && (
              <section id="update-agent" data-testid="section-update-agent">
                <EndpointCard
                  method="PATCH"
                  path="/v1/agent/:agent_id"
                  description="Update an existing agent's configuration."
                  sectionId="update-agent"
                  requestBody={`{
  "agent_name": "Updated Sales Assistant",
  "is_active": false
}`}
                  responseBody={`{
  "agent_id": "agent_abc123",
  "agent_name": "Updated Sales Assistant",
  "voice_id": "Aoede",
  "is_active": false
}`}
                  jsCode={`const agentId = 'agent_abc123';
const response = await fetch(\`${baseUrl}/v1/agent/\${agentId}\`, {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    agent_name: 'Updated Sales Assistant',
    is_active: false
  })
});

const agent = await response.json();
console.log(agent);`}
                  pythonCode={`import requests

agent_id = 'agent_abc123'
response = requests.patch(
    f'${baseUrl}/v1/agent/{agent_id}',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    json={
        'agent_name': 'Updated Sales Assistant',
        'is_active': False
    }
)

agent = response.json()
print(agent)`}
                  curlCode={`curl -X PATCH '${baseUrl}/v1/agent/agent_abc123' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "agent_name": "Updated Sales Assistant",
    "is_active": false
  }'`}
                />
              </section>
            )}

            {activeSection === "delete-agent" && (
              <section id="delete-agent" data-testid="section-delete-agent">
                <EndpointCard
                  method="DELETE"
                  path="/v1/agent/:agent_id"
                  description="Delete an agent permanently."
                  sectionId="delete-agent"
                  responseBody={`// 204 No Content on success`}
                  jsCode={`const agentId = 'agent_abc123';
const response = await fetch(\`${baseUrl}/v1/agent/\${agentId}\`, {
  method: 'DELETE',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

if (response.status === 204) {
  console.log('Agent deleted successfully');
}`}
                  pythonCode={`import requests

agent_id = 'agent_abc123'
response = requests.delete(
    f'${baseUrl}/v1/agent/{agent_id}',
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)

if response.status_code == 204:
    print('Agent deleted successfully')`}
                  curlCode={`curl -X DELETE '${baseUrl}/v1/agent/agent_abc123' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                />
              </section>
            )}

            {(activeSection === "calls" || activeSection === "create-phone-call") && (
              <section id="create-phone-call" data-testid="section-create-phone-call">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Phone className="h-6 w-6 text-primary" />
                  Calls API
                </h2>
                
                <EndpointCard
                  method="POST"
                  path="/v1/create-phone-call"
                  description="Register an outbound phone call record for an AI agent. The call is created in registered status. To place a live call that immediately dials the recipient, use POST /v2/create-phone-call instead."
                  sectionId="create-phone-call"
                  requestBody={`{
  "agent_id": "agent_abc123",
  "to_number": "+14155551234",
  "from_number": "+18005551234",
  "metadata": {
    "customer_id": "cust_xyz"
  }
}`}
                  responseBody={`{
  "call_id": "call_xyz789",
  "agent_id": "agent_abc123",
  "call_status": "registered",
  "to_number": "+14155551234",
  "from_number": "+18005551234",
  "direction": "outbound",
  "metadata": {}
}`}
                  jsCode={`const response = await fetch('${baseUrl}/v1/create-phone-call', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    agent_id: 'agent_abc123',
    to_number: '+14155551234',
    from_number: '+18005551234'
  })
});

const call = await response.json();
console.log(call.call_id);`}
                  pythonCode={`import requests

response = requests.post(
    '${baseUrl}/v1/create-phone-call',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    json={
        'agent_id': 'agent_abc123',
        'to_number': '+14155551234',
        'from_number': '+18005551234'
    }
)

call = response.json()
print(call['call_id'])`}
                  curlCode={`curl -X POST '${baseUrl}/v1/create-phone-call' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "agent_id": "agent_abc123",
    "to_number": "+14155551234",
    "from_number": "+18005551234"
  }'`}
                />
              </section>
            )}

            {activeSection === "create-web-call" && (
              <section id="create-web-call" data-testid="section-create-web-call">
                <EndpointCard
                  method="POST"
                  path="/v1/create-web-call"
                  description="Create a web-based call session that can be embedded in your application. This endpoint is currently in early access — contact support to enable it for your account."
                  sectionId="create-web-call"
                  requestBody={`{
  "agent_id": "agent_abc123",
  "metadata": {
    "user_id": "user_123"
  }
}`}
                  responseBody={`{
  "error": {
    "code": "not_implemented",
    "message": "Web call creation is not yet available. Use /v2/create-phone-call for outbound calls."
  }
}`}
                  jsCode={`const response = await fetch('${baseUrl}/v1/create-web-call', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    agent_id: 'agent_abc123'
  })
});

const data = await response.json();
console.log(data);`}
                  pythonCode={`import requests

response = requests.post(
    '${baseUrl}/v1/create-web-call',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    json={
        'agent_id': 'agent_abc123'
    }
)

data = response.json()
print(data)`}
                  curlCode={`curl -X POST '${baseUrl}/v1/create-web-call' \\
  -H 'Authorization: Bearer YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "agent_id": "agent_abc123"
  }'`}
                />
              </section>
            )}

            {activeSection === "list-calls" && (
              <section id="list-calls" data-testid="section-list-calls">
                <EndpointCard
                  method="GET"
                  path="/v1/call"
                  description="List all calls with optional filtering."
                  sectionId="list-calls"
                  responseBody={`[
  {
    "call_id": "call_xyz789",
    "agent_id": "agent_abc123",
    "call_status": "ended",
    "to_number": "+14155551234",
    "direction": "outbound",
    "duration_seconds": 300
  }
]`}
                  jsCode={`const response = await fetch('${baseUrl}/v1/call?limit=50', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

const calls = await response.json();
console.log(calls);`}
                  pythonCode={`import requests

response = requests.get(
    '${baseUrl}/v1/call',
    headers={'Authorization': 'Bearer YOUR_API_KEY'},
    params={'limit': 50}
)

calls = response.json()
print(calls)`}
                  curlCode={`curl '${baseUrl}/v1/call?limit=50' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                />
              </section>
            )}

            {activeSection === "get-call" && (
              <section id="get-call" data-testid="section-get-call">
                <EndpointCard
                  method="GET"
                  path="/v1/call/:call_id"
                  description="Retrieve detailed information about a specific call including transcript."
                  sectionId="get-call"
                  responseBody={`{
  "call_id": "call_xyz789",
  "agent_id": "agent_abc123",
  "call_status": "ended",
  "start_timestamp": 1704067200000,
  "end_timestamp": 1704067500000,
  "to_number": "+14155551234",
  "direction": "outbound",
  "transcript": "Agent: Hello, how can I help you today?\\nUser: I have a question.",
  "recording_url": "https://storage.callacy.com/recordings/call_xyz789.mp3",
  "duration_seconds": 300
}`}
                  jsCode={`const callId = 'call_xyz789';
const response = await fetch(\`${baseUrl}/v1/call/\${callId}\`, {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});

const call = await response.json();
console.log(call.transcript);`}
                  pythonCode={`import requests

call_id = 'call_xyz789'
response = requests.get(
    f'${baseUrl}/v1/call/{call_id}',
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)

call = response.json()
print(call['transcript'])`}
                  curlCode={`curl '${baseUrl}/v1/call/call_xyz789' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                />
              </section>
            )}

            {activeSection === "ai-receptionist" && (
              <section id="ai-receptionist" data-testid="section-ai-receptionist">
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <PhoneForwarded className="h-5 w-5 text-primary" />
                      AI Agent Editor
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      The AI Agent Editor is the full configuration interface for every AI voice agent on the Callacy platform.
                      Access it from <strong>Dashboard → Agents → Create Agent</strong> or click the edit icon on any existing agent.
                    </p>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-4">
                      <h4 className="font-semibold text-blue-400 mb-3">Editor Sections</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm text-blue-300/80">
                        <span>• Agent Identity</span>
                        <span>• Voice & Model</span>
                        <span>• Phone Number</span>
                        <span>• Call Settings</span>
                        <span>• AI Receptionist Mode</span>
                        <span>• Agent Transfer</span>
                        <span>• Functions</span>
                        <span>• Business Profile</span>
                        <span>• FAQ</span>
                        <span>• Knowledge Base</span>
                        <span>• MCP</span>
                        <span>• Webhooks & Variables</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400">Select a section from the sidebar to dive into detailed documentation for each setting.</p>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-identity" && (
              <section id="agent-identity" data-testid="section-agent-identity" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Agent Identity — Name, Role, Instructions &amp; Greeting | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Configure your AI agent's name, industry, language, role, system prompt (custom instructions), and greeting message.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Bot className="h-5 w-5 text-primary" />
                      Agent Identity Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4 text-gray-400">Define the core personality and communication style of your AI agent. These settings shape every conversation.</p>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Agent Name</h2>
                        <p className="text-gray-400 text-sm">The display name shown in your dashboard and used to identify this agent across calls, campaigns, and workflows. Keep it descriptive (e.g. "Sales Line", "Support Bot").</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Industry</h2>
                        <p className="text-gray-400 text-sm">Select the business industry this agent serves — Healthcare, Legal, Real Estate, Home Services, and more. The platform uses this to pre-tune behaviour, terminology, and compliance-aware defaults for that sector.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Language</h2>
                        <p className="text-gray-400 text-sm">The language the agent will speak and understand. Over 40 locales are supported including English (AU/UK), Spanish, French, Mandarin, Arabic, Portuguese, Hindi, and more. The entire conversation pipeline adapts to the selected locale.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Agent Role</h2>
                        <p className="text-gray-400 text-sm">Describe the agent's job title or function — e.g. "Front Desk Receptionist", "Sales Representative", "Appointment Scheduler", "Technical Support". This role is injected into the agent's system prompt to anchor its identity.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Custom Instructions (System Prompt)</h2>
                        <p className="text-gray-400 text-sm">A free-text area for full behavioural instructions. Define the agent's tone, rules, what topics to avoid, how to handle edge cases, and any business-specific knowledge. These instructions are combined with the platform's built-in safety and compliance layers at runtime.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Greeting Message</h2>
                        <p className="text-gray-400 text-sm">The exact phrase the agent says when it first picks up a call. A good greeting sets the right expectations — e.g. "Hi, thanks for calling [Business Name]. I'm an AI assistant. How can I help you today?" Keep it warm, brief, and on-brand.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-voice-model" && (
              <section id="agent-voice-model" data-testid="section-agent-voice-model" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Voice &amp; Model — Callacy Audio Pro, 26 AI Voices &amp; 90+ Languages</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Choose the Callacy Audio Pro model and one of 30 distinct AI voices across male and female voices. Auto-detects caller language from 90+ options.</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Sparkles className="h-5 w-5 text-primary" />
                      AI Model &amp; Voice Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">Select the AI model that powers your agent and then choose a voice that fits your brand and call style. Both settings can be changed at any time without restarting active calls.</p>

                    <h2 className="text-white font-semibold mb-3">AI Model</h2>
                    <div className="p-4 bg-gray-800 rounded-lg mb-8">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-white font-semibold text-base">Callacy Audio Pro</h3>
                        <Badge className="text-[10px] bg-primary/20 text-primary hover:bg-primary/20">Recommended</Badge>
                      </div>
                      <p className="text-gray-400 text-sm mb-3">Callacy's flagship audio model. Delivers ultra-low latency, highly natural speech, and strong multi-turn reasoning — all in a single pipeline optimised for live phone conversations. Handles complex instructions, long call flows, and nuanced caller intent with consistent accuracy. Suitable for every industry and call type, from simple appointment reminders to high-stakes sales and support.</p>
                      <div className="flex items-start gap-2 p-3 bg-primary/10 border border-primary/20 rounded-lg">
                        <Globe className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <p className="text-sm text-primary/90"><strong>Multilingual:</strong> Callacy Audio Pro is a fully multilingual model. It can understand and speak in multiple languages out of the box, and can seamlessly switch languages mid-call — no configuration required. If a caller switches from English to Spanish, the agent follows automatically.</p>
                      </div>
                    </div>

                    <h2 className="text-white font-semibold mb-3">Supported Languages</h2>
                    <p className="text-gray-400 text-sm mb-5">Callacy Audio Pro supports real-time conversations in over 90 languages. Language detection is automatic — the agent identifies the caller's language and responds in kind, including mid-call switches. No configuration is needed.</p>

                    <h3 className="text-gray-200 font-medium mb-2">Fully Supported (46 languages)</h3>
                    <p className="text-gray-500 text-xs mb-3">Production-ready with high accuracy across all voice and reasoning capabilities.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
                      {[
                        "English", "Spanish", "French", "German", "Italian", "Portuguese",
                        "Dutch", "Polish", "Hindi", "Urdu", "Japanese", "Korean",
                        "Chinese (Simplified)", "Chinese (Traditional)", "Arabic", "Turkish",
                        "Russian", "Swedish", "Norwegian", "Danish", "Finnish", "Czech",
                        "Romanian", "Hungarian", "Ukrainian", "Greek", "Hebrew", "Indonesian",
                        "Malay", "Thai", "Vietnamese", "Bengali", "Tamil", "Telugu",
                        "Marathi", "Kannada", "Gujarati", "Swahili", "Bulgarian", "Croatian",
                        "Serbian", "Slovak", "Slovenian", "Estonian", "Latvian", "Lithuanian",
                      ].map((lang) => (
                        <div key={lang} className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                          <span className="text-gray-300 text-sm">{lang}</span>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-gray-200 font-medium mb-2">Limited / Early Access (40+ languages)</h3>
                    <p className="text-gray-500 text-xs mb-3">Available in most regions but may have reduced accuracy, slower response, or restricted availability depending on your plan and geography. Contact support if you need guaranteed support for a specific language.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-8">
                      {[
                        "Afrikaans", "Albanian", "Amharic", "Armenian", "Azerbaijani",
                        "Basque", "Belarusian", "Bosnian", "Catalan", "Galician",
                        "Georgian", "Icelandic", "Kazakh", "Macedonian", "Maltese",
                        "Nepali", "Persian (Farsi)", "Punjabi", "Sinhalese", "Somali",
                        "Tagalog", "Welsh", "Yoruba", "Hausa", "Zulu",
                        "Mongolian", "Khmer", "Lao", "Burmese", "Uzbek",
                        "Tajik", "Turkmen", "Kyrgyz", "Pashto", "Sindhi",
                        "Kurdish", "Tibetan", "Malagasy", "Sesotho", "Shona",
                      ].map((lang) => (
                        <div key={lang} className="flex items-center gap-2 px-3 py-2 bg-gray-800/60 rounded-lg border border-gray-700/50">
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0" />
                          <span className="text-gray-400 text-sm">{lang}</span>
                        </div>
                      ))}
                    </div>

                    <h2 className="text-white font-semibold mb-3">Available Voices (30 total)</h2>
                    <p className="text-gray-400 text-sm mb-4">Choose a voice that fits your brand tone and call purpose. Each voice has a distinct personality and delivery style. Preview voices in the agent editor before going live.</p>
                    <div className="space-y-3 mb-6">
                      {[
                        { name: "Puck", gender: "Male", tag: "Upbeat & lively", desc: "An energetic, engaging voice that feels warm and conversational. Well-suited for sales outreach, lead nurturing, and any call where building instant rapport matters. Keeps callers engaged without feeling pushy." },
                        { name: "Charon", gender: "Male", tag: "Steady & authoritative", desc: "A calm, measured delivery that projects confidence and credibility. Ideal for industries where trust is paramount — financial services, legal, insurance, and technical support. Callers feel they're speaking with a knowledgeable professional." },
                        { name: "Kore", gender: "Female", tag: "Firm & composed", desc: "Direct and self-assured without being abrupt. Works well for outbound campaigns, follow-up calls, and structured scripts where clarity and efficiency are priorities. Cuts through uncertainty and keeps calls on track." },
                        { name: "Fenrir", gender: "Male", tag: "Energetic & dynamic", desc: "High-energy with a naturally enthusiastic tone. Best for promotions, event invitations, and outbound campaigns where you need the caller's attention immediately. Adds excitement without sounding forced." },
                        { name: "Aoede", gender: "Female", tag: "Breezy & approachable", desc: "Light, natural, and easy to listen to. A versatile everyday voice for inbound reception, appointment bookings, FAQ handling, and general customer service. Feels like talking to a friendly and capable team member." },
                        { name: "Zephyr", gender: "Female", tag: "Bright & articulate", desc: "Clear, fresh, and easy to understand — even in noisy environments or for callers with varying levels of hearing. A great choice when intelligibility and clarity are more important than personality." },
                        { name: "Leda", gender: "Female", tag: "Warm & gentle", desc: "Soft-spoken and empathetic, with a naturally comforting tone. Particularly well-suited for healthcare, wellness, aged care, and any context where the caller may be stressed, vulnerable, or in need of reassurance." },
                        { name: "Orus", gender: "Male", tag: "Professional & measured", desc: "A composed, businesslike voice that stays consistent across long calls. Well-suited for enterprise support lines, formal communications, and B2B contexts where a polished, professional impression is essential." },
                        { name: "Algieba", gender: "Male", tag: "Smooth & distinguished", desc: "A polished, refined voice with a naturally smooth delivery. Works well for luxury brands, high-end hospitality, and financial advisory services where a premium feel matters." },
                        { name: "Autonoe", gender: "Female", tag: "Expressive & vivid", desc: "Naturally expressive with a lively range. Suited for customer engagement, brand storytelling, and situations where the agent needs to hold attention across a longer conversation." },
                        { name: "Callirrhoe", gender: "Female", tag: "Easy-going & natural", desc: "Relaxed and unhurried with a natural, unforced tone. Ideal for inbound support lines where making the caller feel at ease is the primary goal." },
                        { name: "Despina", gender: "Female", tag: "Smooth & balanced", desc: "A well-balanced, neutral-to-warm voice that adapts across industries. Reliable as a default voice when you want consistency without a strong personality flavour." },
                        { name: "Erinome", gender: "Female", tag: "Clear & focused", desc: "Clean, direct, and easy to follow. Well-suited for reading structured information such as appointment confirmations, reminders, and status updates without sounding robotic." },
                        { name: "Gacrux", gender: "Male", tag: "Mature & rich", desc: "A deeper, richer vocal quality that commands respect. Suited for executive communications, premium B2B services, and any brand that wants to project seniority and gravitas." },
                        { name: "Laomedeia", gender: "Female", tag: "Upbeat & positive", desc: "Naturally cheerful without being over the top. Works well for loyalty programmes, welcome calls, and any outreach designed to leave callers feeling positive about your brand." },
                        { name: "Pulcherrima", gender: "Female", tag: "Forward & confident", desc: "Strong, assured, and forward-moving. Effective for outbound campaigns, appointment-setting, and any scenario where the agent needs to guide the call with clear intent." },
                        { name: "Rasalgethi", gender: "Male", tag: "Informational & grounded", desc: "Steady and reliable with a reassuring quality. Best for knowledge-heavy calls — technical support, product guidance, and FAQs — where the caller needs to trust the information they're receiving." },
                        { name: "Sadachbia", gender: "Male", tag: "Casual & natural", desc: "Conversational and relaxed, with an everyday quality that avoids feeling scripted. Great for industries where sounding human and approachable is more important than formality." },
                        { name: "Sadaltager", gender: "Male", tag: "Knowledgeable & warm", desc: "Combines warmth with the feel of expertise. Suits advisory roles — real estate, insurance, financial planning — where you want the caller to feel they're speaking with someone who genuinely knows their stuff." },
                        { name: "Schedar", gender: "Male", tag: "Calm & even-keeled", desc: "Consistently calm and composed across long or complex calls. A good choice for call centres and high-volume inbound lines where tone consistency matters more than personality." },
                        { name: "Sulafat", gender: "Female", tag: "Warm & natural", desc: "A naturally warm, likeable delivery that doesn't feel forced. Versatile enough for most industries — good for general inbound, onboarding calls, and customer check-ins." },
                        { name: "Umbriel", gender: "Male", tag: "Easy-going & pleasant", desc: "Laid-back and pleasant without losing professionalism. Suits service businesses, trades, and SMBs where a friendly but capable impression is the goal." },
                        { name: "Vindemiatrix", gender: "Female", tag: "Gentle & precise", desc: "Soft delivery with careful articulation. Particularly effective for medical, legal, or any high-attention context where every word needs to land clearly." },
                        { name: "Achird", gender: "Male", tag: "Friendly & inviting", desc: "Warm and approachable with an easy, welcoming quality. A solid pick for first-touch inbound lines, hospitality, and any customer-facing role where the first impression matters." },
                        { name: "Enceladus", gender: "Male", tag: "Breathy & intimate", desc: "Soft, close-mic style delivery that feels personal and unhurried. Useful for premium concierge experiences and any context where a calm, considered tone outperforms volume." },
                        { name: "Iapetus", gender: "Male", tag: "Clear & articulate", desc: "Crisp diction with a businesslike pace. Particularly effective for B2B inbound, account-management calls, and structured information delivery." },
                        { name: "Algenib", gender: "Male", tag: "Gravelly & grounded", desc: "A textured, distinctive vocal quality with character. Stands out for brand identity work and creative industries where a memorable voice is part of the experience." },
                        { name: "Achernar", gender: "Female", tag: "Soft & gentle", desc: "Calm and composed with a naturally soothing quality. Well-suited to healthcare, wellness, and any sensitive context where the caller benefits from a measured, gentle delivery." },
                        { name: "Alnilam", gender: "Male", tag: "Firm & decisive", desc: "Strong, confident, and forward-moving. Effective for sales closings, outbound dial-and-decide campaigns, and any call where decisiveness drives the outcome." },
                        { name: "Zubenelgenubi", gender: "Male", tag: "Casual & friendly", desc: "Easy-going with a relaxed, conversational warmth. Great for community brands, local services, and any context where approachability beats formality." },
                      ].map((v) => (
                        <div key={v.name} className="p-4 bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <h5 className="text-white font-medium">{v.name}</h5>
                            <Badge className="text-[10px] bg-gray-700 text-gray-300 hover:bg-gray-700">{v.gender}</Badge>
                            <Badge className="text-[10px] bg-primary/20 text-primary hover:bg-primary/20">{v.tag}</Badge>
                          </div>
                          <p className="text-gray-400 text-sm">{v.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg mb-4">
                      <p className="text-sm text-indigo-300"><strong>AI Creativity (Temperature):</strong> Found in the AI Settings tab, this slider (0–1) controls how predictable or varied the agent's responses are. Lower values produce consistent, reliable answers. Higher values produce more conversational, spontaneous replies. A setting around 0.3–0.5 works well for most business use cases.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-phone" && (
              <section id="agent-phone" data-testid="section-agent-phone" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Phone Number — Assign a Number to Your AI Agent | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Assign a Callacy-provisioned number or forward your existing business number to your AI agent for full inbound and outbound call control.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Phone className="h-5 w-5 text-primary" />
                      Phone Number Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4 text-gray-400">Assign a phone number to this agent so it can receive inbound calls and place outbound calls. Without a number, the agent can only be used via web call or the Public API.</p>

                    <div className="space-y-4 mb-6">
                      <div className="p-4 bg-green-500/5 border border-green-500/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-500/20 text-green-300">Recommended</Badge>
                          <h2 className="text-white font-semibold">Use a Callacy Number</h2>
                        </div>
                        <p className="text-gray-400 text-sm mb-3">Purchase or assign a Callacy-provisioned number directly inside the editor. Numbers are available in Australia, US, UK, Canada, and other regions. Give this number to your customers as your business line.</p>
                        <ul className="text-sm text-green-300/80 space-y-1">
                          <li>✓ Full inbound + outbound call control</li>
                          <li>✓ Enables AI Receptionist and concurrency management</li>
                          <li>✓ No carrier setup required</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-blue-500/5 border border-blue-500/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-500/20 text-blue-300">Alternative</Badge>
                          <h2 className="text-white font-semibold">Forward Your Existing Number</h2>
                        </div>
                        <p className="text-gray-400 text-sm mb-3">Keep your existing business number and configure <strong>unconditional forwarding</strong> to your Callacy number. Callacy then receives every call and handles routing, AI answering, and human takeover.</p>
                        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg mb-3">
                          <p className="text-sm text-red-300"><strong>Important:</strong> Use unconditional forwarding (forward ALL calls), not "forward on no answer". Callacy must receive the call from the first ring to control the flow.</p>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg text-sm font-mono">
                          <div className="flex justify-between mb-1"><span className="text-gray-400">Enable (most carriers):</span><span className="text-primary">*21*[CALLACY NUMBER]#</span></div>
                          <div className="flex justify-between"><span className="text-gray-400">Disable:</span><span className="text-primary">#21#</span></div>
                        </div>
                      </div>
                    </div>

                    <h2 className="text-white font-semibold mb-3">Carrier Forwarding Instructions</h2>
                    <div className="space-y-3">
                      {[
                        { carrier: "AT&T", steps: ["Open the Phone app", "Dial *21*[CALLACY NUMBER]# and press Call", "Wait for confirmation tone", "To disable: dial #21#"] },
                        { carrier: "Verizon", steps: ["Dial *72[CALLACY NUMBER] and press Call", "Wait for confirmation tone", "To disable: dial *73"] },
                        { carrier: "T-Mobile", steps: ["Dial **21*[CALLACY NUMBER]# and press Call", "Wait for confirmation", "To disable: dial ##21#"] },
                        { carrier: "iPhone (All Carriers)", steps: ["Open Settings → Phone → Call Forwarding", "Toggle ON", "Enter your Callacy number — this forwards ALL calls"] },
                        { carrier: "Android (All Carriers)", steps: ["Open Phone → Settings → Call Settings → Call Forwarding", "Tap Always Forward", "Enter your Callacy number and save"] },
                      ].map((c) => (
                        <Collapsible key={c.carrier}>
                          <CollapsibleTrigger className="w-full flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors">
                            <span className="font-medium text-white">{c.carrier}</span>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="p-4 bg-gray-800/50 rounded-b-lg border-t border-gray-700">
                            <ol className="list-decimal list-inside text-gray-400 space-y-2 text-sm">
                              {c.steps.map((s, i) => <li key={i}>{s}</li>)}
                            </ol>
                          </CollapsibleContent>
                        </Collapsible>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-call-settings" && (
              <section id="agent-call-settings" data-testid="section-agent-call-settings" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Call Settings — Who Speaks First, Silence Timeout &amp; Backchanneling | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Control how your AI agent behaves during live calls: who speaks first, silence end-call timeout, ringing duration, and backchanneling (verbal affirmations).</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Settings2 className="h-5 w-5 text-primary" />
                      Call Behaviour Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">Fine-tune how your agent behaves during live calls — who speaks first, how long to wait in silence, and how natural filler sounds work.</p>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Who Speaks First</h2>
                        <p className="text-gray-400 text-sm mb-2">Controls whether the agent greets the caller immediately or waits for the caller to speak first.</p>
                        <ul className="text-sm text-gray-400 space-y-1 ml-4">
                          <li><span className="text-white">Agent greets first</span> — best for inbound service lines. The agent delivers the greeting message as soon as the call connects.</li>
                          <li><span className="text-white">Wait for customer</span> — best for outbound calls where the recipient needs a moment to realise they've been connected.</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Wait Time (seconds)</h2>
                        <p className="text-gray-400 text-sm">When "Wait for customer" is selected, this sets how many seconds the agent waits in silence before it speaks. Recommended: 1–3 seconds.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">End Call on Silence</h2>
                        <p className="text-gray-400 text-sm">Automatically ends the call if no speech is detected for a configurable duration. Prevents abandoned calls from running indefinitely and consuming minutes. Set the threshold based on your expected pause lengths — typically 10–20 seconds for most use cases.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-1">Ringing Duration</h2>
                        <p className="text-gray-400 text-sm">The maximum time the platform waits for a call to be answered before treating it as unanswered. Affects campaign retry logic and Human-First mode fallback timing.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Backchanneling</h2>
                        <p className="text-gray-400 text-sm mb-3">Enable natural verbal affirmations — short sounds like "yeah", "uh-huh", "I see", "got it" — that the agent inserts while the caller is talking. This makes the conversation feel more human and shows the caller they're being heard.</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex gap-3"><span className="text-gray-300 w-28 shrink-0">Toggle</span><span className="text-gray-400">Turn backchanneling on or off entirely.</span></div>
                          <div className="flex gap-3"><span className="text-gray-300 w-28 shrink-0">Frequency</span><span className="text-gray-400">How often affirmations are inserted. Higher frequency sounds more engaged but can feel intrusive if overdone.</span></div>
                          <div className="flex gap-3"><span className="text-gray-300 w-28 shrink-0">Word List</span><span className="text-gray-400">Customise which affirmations the agent uses. Keep them appropriate for your industry and brand tone.</span></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-receptionist" && (
              <section id="agent-receptionist" data-testid="section-agent-receptionist" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">AI Receptionist — Human-First &amp; AI-First Call Handling | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Configure the AI Receptionist to ring your phone first (Human-First) or answer with AI immediately (AI-First) with seamless live human takeover at any time.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <PhoneForwarded className="h-5 w-5 text-primary" />
                      AI Receptionist Mode
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4 text-gray-400">The AI Receptionist feature transforms any agent into a hybrid human-AI call handler. Callacy receives every inbound call first — giving the platform full control over ring timing, AI handoff, and live takeover. Enable it in the agent editor under the AI Receptionist tab.</p>

                    <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg mb-6">
                      <p className="text-sm text-indigo-300"><strong>Architecture:</strong> Customer → Callacy Platform → Your phone (ring) or AI Agent (answer). Unlike traditional "forward on no answer", Callacy owns the call from the first millisecond, which makes seamless takeover-back possible.</p>
                    </div>

                    <h2 className="text-white font-semibold mb-3">Call Handling Modes</h2>
                    <div className="space-y-3 mb-6">
                      <div className="p-4 bg-blue-500/5 border border-blue-500/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Phone className="h-4 w-4 text-blue-400" />
                          <h3 className="text-blue-400 font-semibold">Human-First <Badge className="ml-1 text-[10px] bg-blue-500/20 text-blue-300 hover:bg-blue-500/20">Recommended</Badge></h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-3">Callacy rings your phone first. If you answer, you're connected to the caller directly. If you don't answer within the Ring Timeout, the AI takes over seamlessly — the caller never hears a transfer tone.</p>
                        <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded p-2">Cost note: Each ring attempt incurs a small telephony charge (~$0.01–0.02) even when AI takes over.</div>
                      </div>
                      <div className="p-4 bg-green-500/5 border border-green-500/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Bot className="h-4 w-4 text-green-400" />
                          <h3 className="text-green-400 font-semibold">AI-First</h3>
                        </div>
                        <p className="text-gray-400 text-sm">The AI answers immediately. You are notified via the dashboard (and optionally SMS) and can take over the live call at any time by clicking "Take Over". Only pay for AI call duration — no ring attempt charge.</p>
                      </div>
                    </div>

                    <h2 className="text-white font-semibold mb-3">Settings Reference</h2>
                    <div className="bg-gray-800 rounded-lg p-4 mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 text-gray-300 font-semibold">Setting</th>
                            <th className="pb-2 text-gray-300 font-semibold">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["Enable AI Receptionist", "Master toggle — turn the receptionist feature on or off for this agent."],
                            ["Call Handling Mode", "Human-First or AI-First (see above)."],
                            ["Your Phone Number", "The mobile or landline Callacy will ring (Human-First) or call when you initiate a takeover (AI-First). Include country code."],
                            ["Ring Timeout", "Human-First only. How long (10–45 seconds) Callacy rings your phone before the AI takes over. 15–20 seconds is typically ideal."],
                            ["Human Takeover", "Allow a human to jump into an AI-handled call mid-conversation at any time via the dashboard."],
                            ["Max AI Duration", "Optionally set a time limit (in minutes) after which the AI automatically prompts for a human. Useful for calls that require a personal touch after initial qualification."],
                            ["Handoff Phrase", "What the AI says to the caller just before bridging you in — e.g. 'Great news, I\u2019ll connect you with someone now.' Keep it natural and brief."],
                          ].map(([s, d]) => (
                            <tr key={s} className="border-b border-gray-700/50 last:border-0">
                              <td className="py-3 text-primary align-top w-48">{s}</td>
                              <td className="py-3 text-gray-400">{d}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <h2 className="text-white font-semibold mb-3">Human Takeover Flow</h2>
                    <div className="space-y-3">
                      {[
                        ["AI is handling the call", "The agent converses with the customer. You see the live call in your dashboard."],
                        ["You click 'Take Over'", "Callacy immediately calls your configured phone number. The AI keeps talking so the caller isn't left in silence."],
                        ["You answer your phone", "The AI delivers your configured handoff phrase to the caller."],
                        ["You're connected", "The call bridges — you're now speaking directly to the customer. The AI steps back."],
                      ].map(([title, desc], i) => (
                        <div key={i} className="p-4 bg-gray-800 rounded-lg flex gap-4">
                          <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</div>
                          <div>
                            <h5 className="text-white font-medium mb-1">{title}</h5>
                            <p className="text-gray-400 text-sm">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-transfer" && (
              <section id="agent-transfer" data-testid="section-agent-transfer" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Agent Transfer — Departments, Fallback Number &amp; Warm Transfer | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Configure call escalation: define named departments the AI routes to, set a catch-all fallback number, enable warm transfer briefing, and toggle hold music.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <ArrowRight className="h-5 w-5 text-primary" />
                      Transfer Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">Configure where calls get transferred when the AI determines a human or specialist department is needed. The agent uses these settings when it decides to escalate mid-call.</p>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Departments</h2>
                        <p className="text-gray-400 text-sm mb-3">Define named transfer destinations the AI can route calls to. Each department has a name and a phone number. For example: Sales (+61 2 XXXX XXXX), Support (+61 2 XXXX XXXX), Billing (+61 2 XXXX XXXX). The AI matches caller intent against department names to decide where to route.</p>
                        <div className="p-3 bg-gray-700 rounded text-sm text-gray-300">
                          <strong>Tip:</strong> Use clear, distinct department names. The AI reads them semantically — "Technical Support" will catch calls about broken products even if the caller doesn't say those exact words.
                        </div>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Default Fallback Number</h2>
                        <p className="text-gray-400 text-sm">A catch-all phone number used when the caller's intent doesn't match any specific department, or when the AI decides a transfer is needed but can't determine the right team. Should be a general reception or operator line.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Warm Transfer</h2>
                        <p className="text-gray-400 text-sm">When enabled, the AI briefly briefs the receiving human agent before connecting the caller — summarising the call reason and any key details captured so far. The caller is put on hold during the briefing. This prevents the customer from having to repeat themselves.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Hold Music</h2>
                        <p className="text-gray-400 text-sm">Toggle music during call transfers and hold periods. When enabled, the caller hears music instead of silence while the transfer is being connected. Reduces perceived wait time and abandoned transfers.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-functions" && (
              <section id="agent-functions" data-testid="section-agent-functions" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Agent Functions — Built-in Actions &amp; Custom API Calls | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Extend your AI agent's capabilities mid-call: hang up, press IVR digits, detect keypad input, or call your own APIs for live CRM, availability, and order data.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Zap className="h-5 w-5 text-primary" />
                      Functions Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">Functions extend what the agent can do during a call — from hanging up gracefully to pressing digits on an IVR menu, or calling your own API to fetch live data.</p>

                    <h2 className="text-white font-semibold mb-3">Built-in Functions</h2>
                    <div className="space-y-3 mb-6">
                      {[
                        { name: "End Call", desc: "Allows the AI to hang up the call cleanly when the conversation is complete. Without this, the AI can only wait for the caller to hang up. Enable for any outbound or structured inbound flow." },
                        { name: "Press Digit (DTMF)", desc: "Enables the agent to navigate automated IVR phone menus by pressing digits — e.g. pressing 1 for sales. Essential for outbound calls that reach company switchboards or automated attendants." },
                        { name: "Keypad Input Detection", desc: "Detects when the caller presses a digit on their keypad during the call and exposes it to the AI as an input. Useful for building simple menu-driven call flows within an AI conversation." },
                        { name: "Silence / Confusion Recovery", desc: "Automatically detects when the conversation stalls (extended silence or repeated misunderstandings) and triggers a recovery prompt — such as asking the caller to rephrase or offering to transfer them to a human." },
                        { name: "Early Call Exit", desc: "Allows the AI to end a call early based on call content — for example if a caller is abusive, the call is clearly a wrong number, or a campaign contact has already been reached. Saves minutes and protects agent quality scores." },
                        { name: "AI Usage Minimiser", desc: "Reduces AI token usage during low-value parts of a call — such as hold moments or scripted confirmations — without degrading the conversation experience. Helps control costs on high-volume deployments." },
                      ].map((f) => (
                        <div key={f.name} className="p-4 bg-gray-800 rounded-lg">
                          <h5 className="text-white font-medium mb-1">{f.name}</h5>
                          <p className="text-gray-400 text-sm">{f.desc}</p>
                        </div>
                      ))}
                    </div>

                    <h2 className="text-white font-semibold mb-3">Custom Functions (API Calls)</h2>
                    <p className="text-gray-400 text-sm mb-4">Connect the agent to your own APIs so it can fetch or submit real-time data mid-call — CRM lookups, availability checks, order status, appointment slots, and more.</p>
                    <div className="space-y-3">
                      {[
                        { field: "Name", desc: "A short identifier for this function — the AI uses it to decide when to call it." },
                        { field: "Description", desc: "Plain-language explanation of what this function does and when to use it. Write it as if explaining to a smart assistant." },
                        { field: "Endpoint URL", desc: "The HTTPS URL of your API endpoint. Must be publicly accessible from Callacy's servers." },
                        { field: "HTTP Method", desc: "GET or POST. Use GET for read-only lookups; POST for submissions or bookings." },
                        { field: "Headers", desc: "Key-value pairs for authentication headers (e.g. Authorization: Bearer <token>). These are sent with every request." },
                        { field: "Parameters", desc: "Define the parameters the AI should extract from the conversation and include in the API call — e.g. caller name, postcode, order number." },
                        { field: "Timeout", desc: "Maximum seconds to wait for your API to respond before the agent moves on. Default is 5 seconds. Keep it short to avoid dead air." },
                      ].map((f) => (
                        <div key={f.field} className="p-3 bg-gray-800 rounded-lg flex gap-3 text-sm">
                          <span className="text-primary font-medium w-32 shrink-0">{f.field}</span>
                          <span className="text-gray-400">{f.desc}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-business-profile" && (
              <section id="agent-business-profile" data-testid="section-agent-business-profile">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Layers className="h-8 w-8 text-primary" />
                    Business Profile
                  </h2>
                  <p className="text-lg text-gray-400">Tell your AI agent everything it needs to know about your business — so it can answer questions confidently on every call.</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Sparkles className="h-5 w-5 text-primary" />
                      What Is a Business Profile?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>A Business Profile is your agent's source of truth about your company. Everything you add here is automatically used by the agent during calls — it can answer questions about your hours, services, payment options, booking process, cancellation policy, and more, without you having to write any of that into the agent's script.</p>
                    <p>You can create one profile and link it to multiple agents. If you update the profile, all linked agents get the new information on their next call — you don't need to update each agent individually.</p>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">How to access:</strong> Open any agent in the AI Agent Editor, go to the <strong className="text-white">Business Profile</strong> tab, then either select an existing profile or create a new one.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <ClipboardList className="h-5 w-5 text-primary" />
                      Profile Fields
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p className="text-gray-400">Fill in as many fields as apply to your business. The more detail you provide, the more capable and confident your agent will be on calls.</p>

                    <div className="space-y-3">
                      {[
                        {
                          field: "Business Name",
                          required: true,
                          desc: "Your company's trading name. The agent uses this in greetings (\"Thank you for calling [Business Name]\") and whenever it refers to the company during a call."
                        },
                        {
                          field: "Industry",
                          required: true,
                          desc: "The sector your business operates in — e.g. Healthcare, Trades, Legal, Real Estate, Hospitality. This shapes the agent's tone, terminology, and assumptions about what callers typically need."
                        },
                        {
                          field: "Business Description",
                          required: false,
                          desc: "A short paragraph describing what your business does, who you serve, and what makes you different. The agent uses this to answer general questions like \"What do you do?\" or \"Can you help me with X?\""
                        },
                        {
                          field: "Services",
                          required: false,
                          desc: "A list of the services or products you offer. Add each one separately. The agent uses this to confirm whether you offer something, suggest alternatives, or explain what's included."
                        },
                        {
                          field: "Target Customers",
                          required: false,
                          desc: "Who you typically serve — e.g. residential homeowners, small businesses, seniors, new parents. Helps the agent frame its language and recognise when a caller is or isn't a good fit."
                        },
                        {
                          field: "Locations",
                          required: false,
                          desc: "Suburbs, cities, or regions you service or operate in. If a caller asks \"Do you service my area?\", the agent checks this list and gives a direct answer."
                        },
                        {
                          field: "Business Hours",
                          required: false,
                          desc: "Your opening and closing times for each day of the week. The agent uses these to answer questions like \"Are you open on Saturday?\" and to manage expectations when booking."
                        },
                        {
                          field: "Languages",
                          required: false,
                          desc: "Languages your team can serve callers in. If a caller speaks a language you support, the agent can confirm this and offer to transfer or arrange a callback with a speaker."
                        },
                        {
                          field: "Booking Process",
                          required: false,
                          desc: "How appointments or jobs are typically booked — e.g. online only, via phone, first-come first-served, or by a quote. The agent explains this to callers who want to book."
                        },
                        {
                          field: "Payment Methods",
                          required: false,
                          desc: "Accepted payment types — e.g. credit card, bank transfer, cash, EFTPOS, Afterpay. The agent can answer payment questions directly without putting callers on hold."
                        },
                        {
                          field: "Refund Policy",
                          required: false,
                          desc: "Your standard refund terms in plain language. The agent can read this to callers who ask about refunds, reducing pressure on your team."
                        },
                        {
                          field: "Cancellation Policy",
                          required: false,
                          desc: "Your notice requirements, fees, or conditions for cancellations. The agent explains this clearly to callers who want to cancel or reschedule."
                        },
                        {
                          field: "Website URL",
                          required: false,
                          desc: "Your main website. Used as a reference point if the agent directs callers to find more information online."
                        },
                      ].map((item) => (
                        <div key={item.field} className="p-4 bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-white font-medium">{item.field}</h4>
                            {item.required && <Badge className="text-[10px] bg-primary/20 text-primary hover:bg-primary/20">Required</Badge>}
                          </div>
                          <p className="text-sm text-gray-400">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Users className="h-5 w-5 text-primary" />
                      Escalation Contacts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Add one or more escalation contacts — real people the agent can refer callers to when a situation is beyond what the AI should handle. For each contact you can specify:</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        { label: "Name", desc: "The person's full name" },
                        { label: "Role", desc: "Their title or department (e.g. Manager, Billing, Technical Support)" },
                        { label: "Phone", desc: "Direct number the agent can provide or transfer to" },
                        { label: "Email", desc: "Address the agent can share if the caller prefers email" },
                      ].map(c => (
                        <div key={c.label} className="p-3 bg-gray-800 rounded-lg">
                          <p className="text-sm font-medium text-white">{c.label}</p>
                          <p className="text-xs text-gray-400">{c.desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Tip:</strong> Add at least one escalation contact. Callers sometimes insist on speaking to a person — having a named contact with a real phone number makes the handoff feel natural rather than like a dead end.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Layers className="h-5 w-5 text-primary" />
                      Managing Multiple Profiles
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>You can create multiple Business Profiles — for example if you run more than one business or brand, or if different agents need different operational contexts. Each agent is linked to one profile at a time, but you can switch it any time.</p>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Agency users:</strong> If you manage agents across multiple clients, each client should have their own Business Profile. Linking the wrong profile to an agent will cause it to give callers incorrect business information.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-faq" && (
              <section id="agent-faq" data-testid="section-agent-faq">
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      FAQ
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">Build a set of question-and-answer pairs that the agent retrieves verbatim when a caller asks a matching question. FAQs give the agent precise, pre-approved answers for your most common queries — no hallucination risk.</p>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">AI Generation from Website</h2>
                        <p className="text-gray-400 text-sm mb-3">Enter your website URL and the platform crawls it to automatically generate up to 25 FAQ pairs. The AI reads your public pages and extracts common questions your visitors are likely to ask — pricing, services, hours, locations, policies, and more.</p>
                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded text-sm text-green-300">Tip: Review generated FAQs before saving. Edit any answers that need more precision or remove questions that are out of scope for a phone call.</div>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Manual Management</h2>
                        <p className="text-gray-400 text-sm">Add, edit, or delete FAQ pairs individually. Each entry has a Question and an Answer. Write questions the way callers would actually phrase them — conversational, not formal. The AI matches caller speech to questions semantically, not by exact keyword match.</p>
                      </div>
                      <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                        <p className="text-sm text-amber-300"><strong>Best practice:</strong> Keep answers under 2–3 sentences for phone delivery. Long answers lose callers. For complex topics, have the agent offer to send details via email or SMS instead.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-knowledge-base" && (
              <section id="agent-knowledge-base" data-testid="section-agent-knowledge-base">
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Book className="h-5 w-5 text-primary" />
                      Knowledge Base
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">The Knowledge Base gives the agent access to a richer, searchable body of information beyond the FAQ. It's ideal for product catalogues, policy documents, service manuals, and detailed reference content that callers might ask about.</p>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Website Sync</h2>
                        <p className="text-gray-400 text-sm mb-3">Enter one or more URLs or domains. The platform crawls and indexes the content, creating a searchable knowledge store the agent queries during calls. Keep URLs pointing to relevant, text-rich pages — product pages, help centre articles, service descriptions.</p>
                        <div className="p-3 bg-gray-700 rounded text-sm text-gray-300">Supported: individual page URLs or full domain crawl (e.g. <code className="bg-gray-600 px-1 rounded">help.yourbusiness.com</code>)</div>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Document Upload</h2>
                        <p className="text-gray-400 text-sm mb-3">Upload files directly into the knowledge base. Supported formats: PDF, Word (.docx), plain text (.txt), and Markdown (.md). Maximum file size: 10 MB per file.</p>
                        <div className="text-sm text-gray-400 space-y-1">
                          <p>Good candidates for upload:</p>
                          <ul className="ml-4 space-y-1">
                            <li>• Product spec sheets</li>
                            <li>• Terms and conditions</li>
                            <li>• Internal service playbooks</li>
                            <li>• Pricing tables</li>
                            <li>• Employee handbooks (for internal HR agents)</li>
                          </ul>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <p className="text-sm text-blue-300"><strong>How retrieval works:</strong> During a call, when the agent needs to answer a question not covered by its prompt or FAQ, it performs a semantic search across the knowledge base and uses the most relevant passages to form its answer. The caller doesn't notice — it feels like the agent simply knows the answer.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-mcp" && (
              <section id="agent-mcp" data-testid="section-agent-mcp">
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Link2 className="h-5 w-5 text-primary" />
                      MCP (Model Context Protocol)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4 text-gray-400">MCP (Model Context Protocol) lets you connect external context servers to the agent. These servers extend what the agent knows and can do by supplying additional tools, data sources, or execution environments at runtime.</p>
                    <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg mb-6">
                      <p className="text-sm text-indigo-300"><strong>Use case:</strong> An MCP server can expose your internal database, a live calendar, a CRM, or custom business logic as callable tools. The agent interacts with them the same way it uses built-in functions — naturally, mid-conversation.</p>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Connection Types</h2>
                        <div className="space-y-2 text-sm">
                          <div className="flex gap-3">
                            <span className="text-primary font-medium w-16 shrink-0">SSE</span>
                            <span className="text-gray-400">Server-Sent Events — a persistent HTTP connection where the server streams events to the agent in real time. Best for servers that push updates or need to maintain session state.</span>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-primary font-medium w-16 shrink-0">Stdio</span>
                            <span className="text-gray-400">Standard input/output — the agent communicates with the MCP server via a local subprocess. Used for tightly integrated, low-latency tool servers running in the same infrastructure.</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h2 className="text-white font-semibold mb-2">Configuration</h2>
                        <p className="text-gray-400 text-sm">Each MCP server entry requires a name, the connection type (SSE or Stdio), and the server address or command. Multiple MCP servers can be added to a single agent. The agent automatically discovers the tools each server exposes and can invoke them during calls.</p>
                      </div>
                      <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                        <p className="text-sm text-amber-300"><strong>Note:</strong> MCP servers must be stable, low-latency, and reachable from Callacy's infrastructure. A slow or unavailable MCP server will cause the agent to pause mid-call. Use timeouts and fallbacks in your server implementation.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "agent-webhooks-vars" && (
              <section id="agent-webhooks-vars" data-testid="section-agent-webhooks-vars">
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Webhook className="h-5 w-5 text-primary" />
                      Webhooks & Dynamic Variables
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6 text-gray-400">Configure real-time event notifications for this agent and define custom variables that can be injected into the agent's prompt dynamically at the start of each call.</p>

                    <h2 className="text-white font-semibold mb-3">Webhook Configuration</h2>
                    <div className="space-y-3 mb-6">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h5 className="text-white font-medium mb-1">Webhook URL</h5>
                        <p className="text-gray-400 text-sm">An HTTPS endpoint on your server that receives POST requests when call events occur — call started, call ended, transfer initiated, function called, and more. Use this to sync call data into your CRM, trigger follow-up automations, or log activity in real time.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h5 className="text-white font-medium mb-1">Webhook Secret</h5>
                        <p className="text-gray-400 text-sm">A shared secret used to verify that webhook requests genuinely come from Callacy. Each request includes an <code className="bg-gray-700 px-1 rounded text-xs">X-Callacy-Signature</code> header computed using HMAC-SHA256 with your secret. Always validate this signature before processing the payload.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h5 className="text-white font-medium mb-1">Events Delivered</h5>
                        <ul className="text-sm text-gray-400 space-y-1 mt-1">
                          <li>• <code className="bg-gray-700 px-1 rounded text-xs">call.started</code> — call connected and agent is active</li>
                          <li>• <code className="bg-gray-700 px-1 rounded text-xs">call.ended</code> — call finished, includes duration and transcript summary</li>
                          <li>• <code className="bg-gray-700 px-1 rounded text-xs">call.transferred</code> — call routed to a department or fallback number</li>
                          <li>• <code className="bg-gray-700 px-1 rounded text-xs">function.called</code> — a custom function was invoked mid-call with its parameters and response</li>
                          <li>• <code className="bg-gray-700 px-1 rounded text-xs">takeover.initiated</code> — a human started a takeover from the dashboard</li>
                        </ul>
                      </div>
                    </div>

                    <h2 className="text-white font-semibold mb-3">Dynamic Variables</h2>
                    <p className="text-gray-400 text-sm mb-4">Define custom variables with a name and a default value. These variables can be referenced inside your agent's Custom Instructions using <code className="bg-gray-700 px-1 rounded text-xs">{"{{variable_name}}"}</code> syntax. At the start of each call, the platform substitutes the variable with a value passed in via the API or the default if none is provided.</p>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h5 className="text-white font-medium mb-2">Example Use Cases</h5>
                        <div className="space-y-2 text-sm text-gray-400">
                          <div className="p-2 bg-gray-700 rounded"><code className="text-primary">{"{{caller_name}}"}</code> — greet the caller by name when passed from your CRM via the API</div>
                          <div className="p-2 bg-gray-700 rounded"><code className="text-primary">{"{{offer_code}}"}</code> — inject a personalised promo code into an outbound campaign call</div>
                          <div className="p-2 bg-gray-700 rounded"><code className="text-primary">{"{{appointment_time}}"}</code> — confirm the caller's specific appointment slot at the start of a reminder call</div>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <p className="text-sm text-blue-300"><strong>How to pass values at call time:</strong> When creating a call via the Public API (<code className="bg-blue-900/40 px-1 rounded text-xs">POST /v2/create-phone-call</code>), include a <code className="bg-blue-900/40 px-1 rounded text-xs">variables</code> object in the request body. Each key maps to a variable name defined here.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "webhooks" && (
              <section id="webhooks" data-testid="section-webhooks" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">Webhooks — Real-Time Call Events | Callacy AI API</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Callacy AI sends HMAC-SHA256 signed POST requests to your server for every call lifecycle event — call started, call ended, function called, and human takeover.</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Webhook className="h-5 w-5 text-primary" />
                      How Callacy Webhooks Work
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      Webhooks are real-time HTTP POST notifications Callacy sends to your server as events occur during calls. Each POST includes a JSON body describing the event and two HMAC-SHA256 signature headers for security verification. Your server must respond with HTTP 200 within 10 seconds or the delivery will be retried (up to 3 attempts with exponential backoff).
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-2">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Event</th>
                            <th className="pb-2 font-semibold text-gray-300">When it fires</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["call.started", "A call session begins (AI answers or dials)"],
                            ["call.ended", "A call ends — includes full transcript, summary, sentiment, cost"],
                            ["function.called", "The AI invokes a custom function mid-call"],
                            ["human.takeover", "A human agent takes over a live AI-handled call"],
                          ].map(([event, when]) => (
                            <tr key={event} className="border-b border-gray-700/50 last:border-0">
                              <td className="py-3 font-mono text-primary">{event}</td>
                              <td className="py-3 text-gray-400">{when}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <h2 className="text-base font-semibold text-white mt-4 mb-2">Configuration</h2>
                    <p className="text-gray-400 text-sm mb-3">Set <code className="bg-gray-800 px-1 rounded text-primary">webhook_url</code> and <code className="bg-gray-800 px-1 rounded text-primary">webhook_secret</code> in agent configuration (API or dashboard):</p>
                    <CodeBlock
                      code={`{
  "agent_name": "My Agent",
  "webhook_url": "https://your-server.com/webhooks/callacy",
  "webhook_secret": "your_signing_secret_min_16_chars"
}`}
                      language="json"
                      section="webhook-config"
                    />
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Webhook Events</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">call.started</Badge>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">Triggered immediately when a call session begins.</p>
                        <CodeBlock
                          code={`{
  "event": "call.started",
  "timestamp": "2026-01-04T12:00:00Z",
  "data": {
    "call_id": "call_leg_abc123",
    "external_id": "ctrl_xyz789",
    "direction": "inbound",
    "status": "in_progress",
    "from_number": "+1234****890",
    "to_number": "+1987****432",
    "started_at": "2026-01-04T12:00:00Z",
    "agent_id": "agent_abc123",
    "agent_name": "Sales Assistant",
    "agency_id": "agency_1"
  }
}`}
                          language="json"
                          section="webhook-call-started"
                        />
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">call.ended</Badge>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">Triggered when a call ends. Includes full transcript and analysis.</p>
                        <CodeBlock
                          code={`{
  "event": "call.ended",
  "timestamp": "2026-01-04T12:05:00Z",
  "data": {
    "call_id": "call_leg_abc123",
    "external_id": "ctrl_xyz789",
    "database_id": 12345,
    "direction": "inbound",
    "status": "completed",
    "from_number": "+1234****890",
    "to_number": "+1987****432",
    "started_at": "2026-01-04T12:00:00Z",
    "ended_at": "2026-01-04T12:05:00Z",
    "duration_seconds": 300,
    "agent_id": "agent_abc123",
    "agent_name": "Sales Assistant",
    "agency_id": "agency_1",
    "summary": "Customer inquired about product pricing...",
    "sentiment": "positive",
    "outcome": "resolved",
    "key_topics": ["pricing", "product features", "delivery"],
    "transcript": "Customer: Hi, I'm interested in...\\nAgent: Hello! I'd be happy to help...",
    "costs": {
      "total_cost": 0.0542,
      "stt_cost": 0.0120,
      "llm_cost": 0.0312,
      "tts_cost": 0.0080,
      "telephony_cost": 0.0030
    }
  }
}`}
                          language="json"
                          section="webhook-call-ended"
                        />
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">function.called</Badge>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">Triggered when the AI invokes a custom function mid-call (e.g. a CRM lookup, availability check, or booking API call). Use this to audit function usage or chain your own logic.</p>
                        <CodeBlock
                          code={`{
  "event": "function.called",
  "timestamp": "2026-01-04T12:02:30Z",
  "data": {
    "call_id": "call_leg_abc123",
    "agent_id": "agent_abc123",
    "function_name": "check_availability",
    "parameters": {
      "date": "2026-01-10",
      "service": "consultation"
    },
    "response_status": 200,
    "duration_ms": 342
  }
}`}
                          language="json"
                          section="webhook-function-called"
                        />
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">human.takeover</Badge>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">Triggered when a human agent clicks "Take Over" and is bridged into a live AI-handled call. The AI steps back and the call continues with the human.</p>
                        <CodeBlock
                          code={`{
  "event": "human.takeover",
  "timestamp": "2026-01-04T12:03:00Z",
  "data": {
    "call_id": "call_leg_abc123",
    "agent_id": "agent_abc123",
    "agency_id": "agency_1",
    "takeover_at": "2026-01-04T12:03:00Z",
    "ai_duration_seconds": 180,
    "reason": "agent_requested"
  }
}`}
                          language="json"
                          section="webhook-human-takeover"
                        />
                      </div>
                    </div>

                    <h2 className="font-semibold text-white mt-6 mb-3">call.ended Status Values</h2>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Status</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-green-400">completed</td>
                            <td className="py-2 text-gray-400">Call ended normally — both sides hung up cleanly</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-yellow-400">max_duration</td>
                            <td className="py-2 text-gray-400">Call reached the configured maximum duration limit</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-orange-400">no_input</td>
                            <td className="py-2 text-gray-400">Call ended due to silence timeout (caller stopped responding)</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-red-400">error</td>
                            <td className="py-2 text-gray-400">Telephony or pipeline error caused the call to terminate</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-purple-400">transferred</td>
                            <td className="py-2 text-gray-400">Call was transferred to a human department or takeover number</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Security: Signature Verification</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="text-gray-400 mb-4">
                      Every webhook request includes HMAC-SHA256 signatures for verification. Always verify 
                      signatures before processing webhook data. A request that fails signature verification must be rejected with HTTP 403.
                    </p>

                    <h2 className="font-semibold text-white mb-3">Signature Request Headers</h2>
                    <div className="bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Header</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">X-Callacy-Signature</td>
                            <td className="py-2 text-gray-400">HMAC-SHA256 signature of the payload</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">X-Callacy-Timestamp</td>
                            <td className="py-2 text-gray-400">Unix timestamp when request was signed</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">Content-Type</td>
                            <td className="py-2 text-gray-400">application/json</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h2 className="font-semibold text-white mb-3">Signature Verification Code</h2>
                    <Tabs defaultValue="javascript" className="w-full">
                      <TabsList className="bg-gray-800">
                        <TabsTrigger value="javascript" className="data-[state=active]:bg-gray-700" data-testid="tab-webhook-javascript">JavaScript</TabsTrigger>
                        <TabsTrigger value="python" className="data-[state=active]:bg-gray-700" data-testid="tab-webhook-python">Python</TabsTrigger>
                      </TabsList>
                      <TabsContent value="javascript" className="mt-3">
                        <CodeBlock
                          code={`const crypto = require('crypto');

function verifyWebhook(req, secret) {
  const signature = req.headers['x-callacy-signature'];
  const timestamp = req.headers['x-callacy-timestamp'];
  const body = JSON.stringify(req.body);
  
  // Prevent replay attacks - reject if older than 5 minutes
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - parseInt(timestamp)) > 300) {
    throw new Error('Webhook timestamp too old');
  }
  
  // Compute expected signature
  const payload = \`\${timestamp}.\${body}\`;
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  
  // Constant-time comparison
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

// Express.js example
app.post('/webhooks/callacy', (req, res) => {
  try {
    if (!verifyWebhook(req, process.env.WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Invalid signature' });
    }
    
    const { event, data } = req.body;
    
    switch (event) {
      case 'call.started':
        console.log('Call started:', data.call_id);
        break;
      case 'call.ended':
        console.log('Call ended:', data.call_id, data.summary);
        break;
    }
    
    res.status(200).json({ received: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});`}
                          language="javascript"
                          section="webhook-verify"
                        />
                      </TabsContent>
                      <TabsContent value="python" className="mt-3">
                        <CodeBlock
                          code={`import hmac
import hashlib
import time
from flask import Flask, request, jsonify

app = Flask(__name__)

def verify_webhook(request, secret: str) -> bool:
    signature = request.headers.get('X-Callacy-Signature', '')
    timestamp = request.headers.get('X-Callacy-Timestamp', '0')
    body = request.get_data(as_text=True)
    
    # Prevent replay attacks
    now = int(time.time())
    if abs(now - int(timestamp)) > 300:
        raise ValueError('Webhook timestamp too old')
    
    # Compute expected signature
    payload = f"{timestamp}.{body}"
    expected_signature = hmac.new(
        secret.encode(),
        payload.encode(),
        hashlib.sha256
    ).hexdigest()
    
    return hmac.compare_digest(signature, expected_signature)

@app.route('/webhooks/callacy', methods=['POST'])
def handle_webhook():
    try:
        if not verify_webhook(request, os.environ['WEBHOOK_SECRET']):
            return jsonify({'error': 'Invalid signature'}), 401
        
        event = request.json.get('event')
        data = request.json.get('data')
        
        if event == 'call.started':
            print(f"Call started: {data['call_id']}")
        elif event == 'call.ended':
            print(f"Call ended: {data['call_id']} - {data['summary']}")
        
        return jsonify({'received': True}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 400`}
                          language="python"
                          section="webhook-verify"
                        />
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Best Practices</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <ul className="list-disc list-inside text-gray-400 space-y-3">
                      <li><strong className="text-white">Always verify signatures</strong> - Never process webhook data without validating the HMAC signature first</li>
                      <li><strong className="text-white">Respond quickly</strong> - Return a 2xx response within 5 seconds; process data asynchronously if needed</li>
                      <li><strong className="text-white">Handle retries</strong> - Webhooks are retried up to 3 times on failure with exponential backoff</li>
                      <li><strong className="text-white">Use idempotency</strong> - Store call_id and check for duplicates before processing</li>
                      <li><strong className="text-white">Check timestamps</strong> - Reject webhooks older than 5 minutes to prevent replay attacks</li>
                      <li><strong className="text-white">Secure your endpoint</strong> - Use HTTPS and consider IP allowlisting</li>
                    </ul>

                    <h2 className="font-semibold text-white mt-6 mb-3">Retry Policy</h2>
                    <p className="text-gray-400 mb-3">
                      Failed webhooks (non-2xx responses or timeouts) are retried with exponential backoff:
                    </p>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Attempt</th>
                            <th className="pb-2 font-semibold text-gray-300">Delay</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-gray-300">1st retry</td>
                            <td className="py-2 text-gray-400">1 minute</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-gray-300">2nd retry</td>
                            <td className="py-2 text-gray-400">5 minutes</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-300">3rd retry</td>
                            <td className="py-2 text-gray-400">30 minutes</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {/* ── CONTACTS SECTION ── */}
            {(activeSection === "contacts" || activeSection === "contacts-overview") && (
              <section id="contacts-overview" data-testid="section-contacts-overview">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Users className="h-8 w-8 text-primary" />
                    Contacts
                  </h2>
                  <p className="text-lg text-gray-400">Your contact database is the foundation for outbound campaigns, NL workflows, and call history tracking. Every person the platform calls or receives a call from can be stored, tagged, and tracked here.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Users className="h-5 w-5 text-primary" />What Are Contacts?</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>Contacts (also called Customers in some parts of the platform) are the people your AI agents interact with. Every contact has a profile — name, phone number, email, tags, call history, and more. The platform uses this data to personalise calls, avoid calling people who have opted out, track outcomes, and feed NL workflows with accurate call targets.</p>
                    <p>Contacts are shared across all agents in your account. A contact added manually, imported from a CSV, or created automatically when someone calls in will appear in your contact list and can be used in any campaign or workflow.</p>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">Where to find it:</strong> Navigate to <strong className="text-white">Contacts</strong> from the main dashboard sidebar. You'll see a searchable, filterable table of all your contacts.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-types" && (
              <section id="contacts-types" data-testid="section-contacts-types">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Contact Types</h2>
                  <p className="text-lg text-gray-400">Every contact has a type that tells the platform — and your agents — who this person is and how to treat them.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardContent className="text-gray-300 pt-6 space-y-4">
                    {[
                      { type: "Customer", color: "blue", desc: "The default type. A customer is anyone who has purchased from you, inquired, or been acquired through inbound calls or campaigns. Most contacts will be this type." },
                      { type: "Staff", color: "green", desc: "Internal team members. Staff contacts can be referenced in NL workflows (e.g. \"notify Sarah\") and used as escalation targets. They won't be called in outbound campaigns unless specifically included." },
                      { type: "Contractor", color: "yellow", desc: "External workers or sub-contractors. Useful for trades businesses or agencies that need to dispatch field workers. Can be called or notified via workflows." },
                    ].map(({ type, color, desc }) => (
                      <div key={type} className={`p-4 bg-gray-800 rounded-lg border-l-4 border-${color}-500`}>
                        <h4 className="text-white font-semibold mb-1">{type}</h4>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Tip:</strong> Setting the correct type matters for NL workflows. When you write "call all staff who haven't checked in today", the compiler uses the contact type to narrow the list accurately.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-fields" && (
              <section id="contacts-fields" data-testid="section-contacts-fields">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Contact Fields</h2>
                  <p className="text-lg text-gray-400">Each contact stores a rich set of fields. Fill in as many as possible — the more data you have, the smarter your campaigns and workflows become.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><ClipboardList className="h-5 w-5 text-primary" />Core Fields</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    {[
                      { field: "Full Name", required: true, desc: "The contact's full name. Used by the agent when addressing the caller by name during a call." },
                      { field: "Email", required: true, desc: "Primary email address. Used for follow-up emails, quote delivery, and invoice notifications." },
                      { field: "Phone", required: false, desc: "The number the platform calls for outbound campaigns and workflows. Without a phone number, the contact cannot be called." },
                      { field: "Company Name", required: false, desc: "The business or organisation the contact is associated with." },
                      { field: "Address / City / State / Postcode / Country", required: false, desc: "Physical address details. Used by agents to confirm service areas and by quoting for location-based pricing." },
                      { field: "Contact Type", required: false, desc: "Customer, Staff, or Contractor (see Contact Types)." },
                      { field: "Contact Role", required: false, desc: "A free-text role label — e.g. Manager, Electrician, Office Admin. Used by NL workflows to target specific roles." },
                      { field: "Lead Score", required: false, desc: "A 0–100 score indicating lead quality. You can set this manually or let the platform update it after call interactions. Used to prioritise who gets called first in a campaign." },
                      { field: "Preferred Call Time", required: false, desc: "Morning, afternoon, or evening. Campaigns respect this preference when scheduling call attempts if timezone data is also set." },
                      { field: "Time Zone", required: false, desc: "The contact's local timezone. Essential for compliance — the platform will not call a contact outside their local calling hours if this is set." },
                      { field: "Language", required: false, desc: "The contact's preferred language. The AI agent will switch to this language at the start of the call if it is supported." },
                      { field: "Source", required: false, desc: "How the contact was acquired — e.g. agent_call, web_form, csv_import. Filled automatically when a contact is created from a call or import." },
                      { field: "Notes", required: false, desc: "Free-text notes visible to your team in the contact profile. Not read by the agent during calls." },
                    ].map(item => (
                      <div key={item.field} className="p-3 bg-gray-800 rounded-lg flex gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-white font-medium text-sm">{item.field}</span>
                            {item.required && <Badge className="text-[10px] bg-primary/20 text-primary hover:bg-primary/20">Required</Badge>}
                          </div>
                          <p className="text-xs text-gray-400">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-status" && (
              <section id="contacts-status" data-testid="section-contacts-status">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Statuses & Tags</h2>
                  <p className="text-lg text-gray-400">Statuses control whether a contact can be called. Tags let you group, filter, and target contacts precisely.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Activity className="h-5 w-5 text-primary" />Contact Status</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p className="text-gray-400 text-sm">The contact status determines whether the platform will attempt to reach this person. There are two separate status dimensions:</p>
                    <div className="space-y-3">
                      <div>
                        <h5 className="text-white font-medium mb-2 text-sm">Overall Status</h5>
                        {[
                          { s: "Prospect", c: "blue", d: "A new lead who hasn't been fully engaged yet." },
                          { s: "Active", c: "green", d: "An engaged customer or ongoing contact." },
                          { s: "Inactive", c: "gray", d: "A contact who is no longer engaged. Still callable unless also marked Do Not Call." },
                        ].map(({ s, c, d }) => (
                          <div key={s} className={`p-3 bg-gray-800 rounded-lg mb-2 flex items-start gap-3`}>
                            <Badge className={`text-[10px] shrink-0 bg-${c}-500/20 text-${c}-400 border-${c}-500/30`}>{s}</Badge>
                            <p className="text-xs text-gray-400">{d}</p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <h5 className="text-white font-medium mb-2 text-sm">Contact Status (Calling Permission)</h5>
                        {[
                          { s: "Active", c: "green", d: "Normal — the contact can be called." },
                          { s: "Do Not Call", c: "red", d: "The contact has opted out or you have flagged them as DNC. The platform will never include them in a campaign or workflow call. This is enforced automatically." },
                          { s: "Invalid", c: "yellow", d: "The phone number is unreachable or disconnected. The platform skips invalid contacts in campaigns." },
                        ].map(({ s, c, d }) => (
                          <div key={s} className={`p-3 bg-gray-800 rounded-lg mb-2 flex items-start gap-3`}>
                            <Badge className={`text-[10px] shrink-0 bg-${c}-500/20 text-${c}-400 border-${c}-500/30`}>{s}</Badge>
                            <p className="text-xs text-gray-400">{d}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-sm text-red-300"><strong>Important:</strong> Do Not Call status is permanent until you manually change it. Campaigns and NL workflows will never override it. This protects you from compliance breaches.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Tag className="h-5 w-5 text-primary" />Tags</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Tags are free-text labels you apply to contacts to group and filter them. A contact can have multiple tags. You add them as pill-style labels in the contact editor.</p>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Common tag examples</h4>
                      <div className="flex flex-wrap gap-2">
                        {["hot-lead", "quote-sent", "follow-up", "vip", "no-voicemail", "trial", "Q1-campaign", "plumbing", "sydney"].map(t => (
                          <span key={t} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">{t}</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-400">When creating a campaign or NL workflow, you can target contacts by tag — for example, "call everyone tagged <span className="text-white font-mono">hot-lead</span> who hasn't been contacted in the last 7 days".</p>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Best practice:</strong> Use consistent tag naming. Avoid spaces — use hyphens instead. Tags are case-sensitive in filters.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-import" && (
              <section id="contacts-import" data-testid="section-contacts-import">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Importing Contacts</h2>
                  <p className="text-lg text-gray-400">Bulk-load your existing leads, customers, or lists into the platform from a CSV file.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Upload className="h-5 w-5 text-primary" />CSV Import</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Go to <strong className="text-white">Contacts → Import</strong> and upload a CSV file. The platform will map the columns in your file to contact fields and import them in bulk.</p>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Required CSV columns</h4>
                      <div className="font-mono text-sm bg-gray-950 rounded p-3 text-gray-300">full_name, email</div>
                      <p className="text-xs text-gray-500 mt-2">Only these two columns are required. All other fields are optional but recommended.</p>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Recommended columns</h4>
                      <div className="font-mono text-xs bg-gray-950 rounded p-3 text-gray-300 leading-relaxed">full_name, email, phone, company_name, address, city, state, zip_code, country, tags, contact_type, notes, time_zone, language, lead_score</div>
                      <p className="text-xs text-gray-500 mt-2">Tags should be comma-separated within quotes: <span className="font-mono">"hot-lead,follow-up"</span></p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Import behaviour</h4>
                      {[
                        { label: "Duplicate handling", desc: "If a contact with the same email already exists, the import will skip that row by default. You can choose to update existing contacts instead." },
                        { label: "Do Not Call", desc: "Any contact imported with contact_status = do_not_call will immediately be flagged DNC and excluded from all calling." },
                        { label: "Phone formatting", desc: "Include the country code — e.g. +61412345678 for Australia, +12125551234 for the US. Numbers without a country code may fail to dial." },
                        { label: "Row limit", desc: "Up to 10,000 contacts per CSV file. For larger lists, split them into batches." },
                      ].map(item => (
                        <div key={item.label} className="p-3 bg-gray-800 rounded-lg">
                          <p className="text-sm font-medium text-white mb-0.5">{item.label}</p>
                          <p className="text-xs text-gray-400">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Before importing:</strong> Download the CSV template from the Import page to make sure your column names match exactly.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Users className="h-5 w-5 text-primary" />
                      CSV Templates by Contact Type
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p className="text-gray-400">Use the templates below as a starting point. Copy the header row and add your data underneath. The <code className="bg-gray-800 px-1 rounded text-xs">contact_type</code> column tells the platform how to classify each contact — it must be exactly <code className="bg-gray-800 px-1 rounded text-xs">customer</code>, <code className="bg-gray-800 px-1 rounded text-xs">staff</code>, or <code className="bg-gray-800 px-1 rounded text-xs">contractor</code>.</p>

                    {/* Customer Template */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                        <h3 className="text-white font-semibold">Customer Template</h3>
                        <span className="text-xs text-gray-500">contact_type = customer</span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">Use this for leads, prospects, and existing clients. The <code className="bg-gray-800 px-1 rounded">lead_score</code> column (0–100) helps you prioritise calling order in campaigns.</p>
                      <div className="p-3 bg-gray-950 rounded-lg overflow-x-auto">
                        <pre className="text-xs text-green-400 font-mono whitespace-pre">{"full_name,email,phone,company_name,address,city,state,zip_code,country,tags,contact_type,notes,time_zone,language,lead_score\nJane Doe,jane@example.com,+61412345678,Acme Corp,42 George St,Sydney,NSW,2000,AU,\"hot-lead,follow-up\",customer,Interested in premium plan,Australia/Sydney,en,85\nMark Lee,mark@example.com,+12125550100,Lee Holdings,500 5th Ave,New York,NY,10036,US,new-lead,customer,,America/New_York,en,40"}</pre>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {[
                          { col: "full_name", note: "Required. First + last name." },
                          { col: "email", note: "Required. Used for deduplication." },
                          { col: "phone", note: "E.164 format (e.g. +61412345678)." },
                          { col: "company_name", note: "Business or organisation name." },
                          { col: "tags", note: "Comma-separated in quotes." },
                          { col: "lead_score", note: "Integer 0–100. Higher = higher priority." },
                          { col: "time_zone", note: "IANA format (e.g. Australia/Sydney)." },
                          { col: "contact_type", note: 'Must be exactly "customer".' },
                        ].map(({ col, note }) => (
                          <div key={col} className="flex gap-2 text-xs">
                            <code className="text-primary shrink-0 w-28">{col}</code>
                            <span className="text-gray-500">{note}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-gray-800" />

                    {/* Staff Template */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                        <h3 className="text-white font-semibold">Staff Template</h3>
                        <span className="text-xs text-gray-500">contact_type = staff</span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">Use this for employees and internal team members. Staff contacts can be used as escalation targets, appointment providers, or internal notification recipients in workflows.</p>
                      <div className="p-3 bg-gray-950 rounded-lg overflow-x-auto">
                        <pre className="text-xs text-green-400 font-mono whitespace-pre">{"full_name,email,phone,company_name,city,state,country,tags,contact_type,notes,time_zone,language\nSarah Chen,sarah@mycompany.com,+61298765432,My Company,Sydney,NSW,AU,\"manager,appointments\",staff,Available Mon-Fri 9am-5pm,Australia/Sydney,en\nDavid Kim,david@mycompany.com,+61298765433,My Company,Melbourne,VIC,AU,support,staff,,Australia/Melbourne,en"}</pre>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {[
                          { col: "full_name", note: "Required. Employee's full name." },
                          { col: "email", note: "Required. Work email address." },
                          { col: "phone", note: "Direct line or mobile number." },
                          { col: "company_name", note: "Your business name or department." },
                          { col: "tags", note: "Use tags like 'manager', 'support', 'appointments'." },
                          { col: "notes", note: "Availability, role notes, or skills." },
                          { col: "time_zone", note: "Used for scheduling and workflow routing." },
                          { col: "contact_type", note: 'Must be exactly "staff".' },
                        ].map(({ col, note }) => (
                          <div key={col} className="flex gap-2 text-xs">
                            <code className="text-primary shrink-0 w-28">{col}</code>
                            <span className="text-gray-500">{note}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-gray-800" />

                    {/* Contractor Template */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                        <h3 className="text-white font-semibold">Contractor Template</h3>
                        <span className="text-xs text-gray-500">contact_type = contractor</span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">Use this for freelancers, subcontractors, and external service providers. Contractor contacts can be used in job dispatch workflows, notification tasks, and as appointment providers with specific skill tags.</p>
                      <div className="p-3 bg-gray-950 rounded-lg overflow-x-auto">
                        <pre className="text-xs text-green-400 font-mono whitespace-pre">{"full_name,email,phone,company_name,address,city,state,zip_code,country,tags,contact_type,notes,time_zone,language\nTom Rivera,tom@tileking.com.au,+61423456789,Tile King,8 Industrial Rd,Brisbane,QLD,4000,AU,\"tiling,bathrooms\",contractor,Operates Tue-Sat only,Australia/Brisbane,en\nAmira Hassan,amira@cleanpro.com.au,+61498765432,Clean Pro,,,,,AU,\"cleaning,commercial\",contractor,Commercial sites only,Australia/Sydney,en"}</pre>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {[
                          { col: "full_name", note: "Required. Contractor's full name." },
                          { col: "email", note: "Required. Business or personal email." },
                          { col: "phone", note: "Mobile or business number." },
                          { col: "company_name", note: "Contractor's trading name." },
                          { col: "tags", note: "Trade/skill tags for workflow routing (e.g. 'plumbing', 'electrical')." },
                          { col: "notes", note: "Working hours, service area, or special conditions." },
                          { col: "time_zone", note: "Important for accurate job scheduling." },
                          { col: "contact_type", note: 'Must be exactly "contractor".' },
                        ].map(({ col, note }) => (
                          <div key={col} className="flex gap-2 text-xs">
                            <code className="text-primary shrink-0 w-28">{col}</code>
                            <span className="text-gray-500">{note}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Tip:</strong> You can mix all three contact types in a single CSV file — just make sure each row has the correct <code className="bg-blue-900/40 px-1 rounded">contact_type</code> value. The platform will sort them automatically on import.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-interactions" && (
              <section id="contacts-interactions" data-testid="section-contacts-interactions">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Call History & Interactions</h2>
                  <p className="text-lg text-gray-400">Every call involving a contact is automatically recorded in their interaction history.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><History className="h-5 w-5 text-primary" />What Gets Recorded</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>Open any contact and switch to the <strong className="text-white">Interactions</strong> tab. Every call is logged automatically — you don't need to do anything.</p>
                    {[
                      { label: "Direction", desc: "Whether the call was inbound (the contact called you) or outbound (the platform called them)." },
                      { label: "Outcome", desc: "What happened — answered, voicemail, no answer, busy, or failed." },
                      { label: "Duration", desc: "How long the call lasted in seconds." },
                      { label: "Transcript", desc: "A full text transcript of the conversation, available for answered calls." },
                      { label: "Summary", desc: "A short AI-generated summary of the call — key points, decisions made, and any follow-up required." },
                      { label: "Sentiment", desc: "Whether the overall tone of the call was positive, neutral, or negative." },
                      { label: "Recording", desc: "A link to the call recording audio file (if recording is enabled for the agent)." },
                      { label: "Follow-up flag", desc: "If the agent or automation marked the contact for follow-up, a flag and optional date will show here." },
                    ].map(item => (
                      <div key={item.label} className="p-3 bg-gray-800 rounded-lg">
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300">The <strong>Last Contacted</strong> field on the contact profile is updated automatically after every call. Campaign schedulers use this to respect retry windows and avoid over-calling the same person.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-campaigns" && (
              <section id="contacts-campaigns" data-testid="section-contacts-campaigns">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Using Contacts in Campaigns</h2>
                  <p className="text-lg text-gray-400">Contacts are the calling list for outbound campaigns. You control exactly who gets called and in what order.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardContent className="text-gray-300 pt-6 space-y-4">
                    <p>When creating a campaign, you select contacts using one of three methods:</p>
                    {[
                      { method: "All Contacts", desc: "Call everyone in your contact database (excluding Do Not Call and Invalid contacts). Use with caution on large lists — set a budget or max call limit to avoid overspending." },
                      { method: "Filter by Tags / Status", desc: "Narrow the list using contact tags, status, type, or other fields. For example: all contacts tagged 'hot-lead' who are Active and have a phone number." },
                      { method: "Saved Segment", desc: "Select a pre-built contact segment (see Segments). Segments are reusable filter sets that update dynamically — ideal for recurring campaigns." },
                    ].map(({ method, desc }) => (
                      <div key={method} className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">{method}</h4>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <p className="text-sm text-gray-400">The platform automatically skips contacts that have no phone number, are marked Do Not Call, or are marked Invalid — regardless of which selection method you use.</p>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "contacts-workflows" && (
              <section id="contacts-workflows" data-testid="section-contacts-workflows">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Contacts in NL Workflows</h2>
                  <p className="text-lg text-gray-400">NL Workflows can reference contacts by name, tag, type, or any other field — and the platform resolves them automatically.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardContent className="text-gray-300 pt-6 space-y-4">
                    <p>When you write a workflow instruction like <span className="font-mono text-sm bg-gray-800 px-2 py-0.5 rounded text-gray-300">"Call all leads tagged 'follow-up' from this week"</span>, the compiler searches your contact database and resolves matching contacts before building the plan. This is called <strong className="text-white">Contact Resolution</strong>.</p>
                    <div className="space-y-3">
                      {[
                        { title: "Name matching", desc: "If you mention a name like 'Call John Smith', the compiler looks for an exact or fuzzy match in your contacts. If multiple matches are found, it will ask you which one you meant before proceeding." },
                        { title: "Tag targeting", desc: "Reference tags directly in your instructions: 'all contacts tagged hot-lead', 'anyone tagged VIP who hasn't been called in 48 hours'." },
                        { title: "Type targeting", desc: "'All staff', 'all contractors in Sydney', 'all customers with an active status' — the compiler uses the contact type and other fields to narrow the list." },
                        { title: "Unresolvable contacts", desc: "If no contacts match the description in your instructions, the compiler raises a clarification question rather than building a plan with an empty list." },
                      ].map(({ title, desc }) => (
                        <div key={title} className="p-4 bg-gray-800 rounded-lg">
                          <h4 className="text-white font-medium mb-1 text-sm">{title}</h4>
                          <p className="text-sm text-gray-400">{desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Best practice:</strong> Make sure contacts are in your database before writing a workflow that references them. The resolution step runs against live contact data at compile time.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {/* ── CAMPAIGNS SECTION ── */}
            {(activeSection === "campaigns" || activeSection === "campaigns-overview") && (
              <section id="campaigns-overview" data-testid="section-campaigns-overview">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <PhoneCall className="h-8 w-8 text-primary" />
                    Campaigns
                  </h2>
                  <p className="text-lg text-gray-400">Run outbound calling campaigns at scale — your AI agent calls a list of contacts automatically, handles every conversation, and reports back with outcomes.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Sparkles className="h-5 w-5 text-primary" />What Is a Campaign?</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>A campaign is an automated outbound calling run. You define who to call, which agent makes the calls, what time window to operate in, how many attempts to make, and what goal you're trying to achieve. The platform handles everything else — dialling, AMD (answering machine detection), retry logic, real-time transcription, and results tracking.</p>
                    <div className="grid md:grid-cols-3 gap-3">
                      {[
                        { icon: "📋", title: "Sales", desc: "Reach out to leads, qualify interest, and book appointments." },
                        { icon: "🔁", title: "Follow-Up", desc: "Re-engage contacts who haven't responded to a previous touchpoint." },
                        { icon: "🔔", title: "Reminders", desc: "Appointment reminders, payment due reminders, service renewals." },
                        { icon: "💳", title: "Collections", desc: "Politely contact overdue accounts and arrange payment." },
                        { icon: "🎯", title: "Qualification", desc: "Pre-screen leads before routing them to your sales team." },
                        { icon: "⚙️", title: "Custom", desc: "Any other calling use case with a fully custom agent script." },
                      ].map(({ icon, title, desc }) => (
                        <div key={title} className="p-3 bg-gray-800 rounded-lg">
                          <div className="text-xl mb-1">{icon}</div>
                          <p className="text-white font-medium text-sm">{title}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><CheckCircle2 className="h-5 w-5 text-primary" />Before You Create a Campaign</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p className="text-gray-400">Make sure you have the following ready:</p>
                    {[
                      { item: "An AI agent", desc: "The agent that will make the calls. It should have a clear script, the right voice, and a goal aligned to your campaign objective." },
                      { item: "A phone number", desc: "An outbound-capable number assigned to your account. This is the caller ID your contacts will see." },
                      { item: "Contacts with phone numbers", desc: "Your calling list. Contacts without a phone number will be skipped automatically." },
                    ].map(({ item, desc }) => (
                      <div key={item} className="flex gap-3 p-3 bg-gray-800 rounded-lg">
                        <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-white">{item}</p>
                          <p className="text-xs text-gray-400">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-create" && (
              <section id="campaigns-create" data-testid="section-campaigns-create">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Creating a Campaign</h2>
                  <p className="text-lg text-gray-400">A step-by-step walkthrough of the campaign creation flow.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><ListChecks className="h-5 w-5 text-primary" />Step-by-Step</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    {[
                      { step: "1", title: "Name & Description", desc: "Give the campaign a clear name (e.g. \"Q2 Follow-Up — Sydney Leads\") and an optional description. The name appears in reports and logs — make it identifiable." },
                      { step: "2", title: "Campaign Type", desc: "Select a type: Sales, Follow-Up, Reminders, Collections, Qualification, or Custom. This is used for reporting and analytics categorisation — it does not change how calls are made." },
                      { step: "3", title: "Agent & Phone Number", desc: "Select which AI agent will make the calls and which phone number will show as the caller ID. For multi-agent campaigns, you can assign multiple agents with a distribution mode." },
                      { step: "4", title: "Select Contacts", desc: "Choose your calling list — all contacts, a filtered subset by tags/status, or a saved segment. The platform shows a preview count of how many contacts qualify." },
                      { step: "5", title: "Schedule", desc: "Choose when the campaign runs — immediately, at a specific date and time, on a recurring schedule, or triggered by an event." },
                      { step: "6", title: "Calling Window", desc: "Set the hours and days the platform is allowed to make calls. Outside this window, the campaign pauses automatically and resumes when the window opens." },
                      { step: "7", title: "Dial Settings", desc: "Configure how many calls per minute, max concurrent calls, retry attempts, and retry delay. These control the speed and persistence of the campaign." },
                      { step: "8", title: "Goal & Budget (optional)", desc: "Set a goal type and target, and optionally a budget cap (by minutes, calls, or spend). The campaign stops automatically when the budget is reached." },
                      { step: "9", title: "Test Call (optional)", desc: "Enter a phone number to receive a test call from the campaign agent before launching. This lets you verify the agent's greeting, voice, and script are correct." },
                      { step: "10", title: "Launch", desc: "Save the campaign as a draft, schedule it, or start it immediately. Once running, you can pause or stop it at any time from the campaign dashboard." },
                    ].map(({ step, title, desc }) => (
                      <div key={step} className="flex gap-4 p-4 bg-gray-800 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm flex items-center justify-center shrink-0">{step}</div>
                        <div>
                          <p className="text-white font-medium mb-0.5">{title}</p>
                          <p className="text-sm text-gray-400">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-agent" && (
              <section id="campaigns-agent" data-testid="section-campaigns-agent">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Agent & Phone Setup</h2>
                  <p className="text-lg text-gray-400">Configure which agent makes the calls and how multiple agents can be distributed across a large list.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Bot className="h-5 w-5 text-primary" />Single Agent</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>Select one AI agent and one phone number. Every call in the campaign is made by this agent from this number. This is the most common setup for focused campaigns where you want a consistent caller identity and script.</p>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <p className="text-sm text-gray-400">The agent's script, voice, knowledge base, FAQ, and business profile all apply to every call in the campaign. Make sure the agent is configured for outbound calling before launching.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Users className="h-5 w-5 text-primary" />Multi-Agent Campaigns</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Assign multiple agents to the same campaign and control how contacts are distributed between them using a <strong className="text-white">Distribution Mode</strong>:</p>
                    {[
                      { mode: "Round Robin", desc: "Contacts are assigned to agents in rotation — Agent A gets contact 1, Agent B gets contact 2, Agent A gets contact 3, and so on. Evenly distributes the load." },
                      { mode: "Percentage Split", desc: "You define what percentage of contacts each agent handles — e.g. Agent A 60%, Agent B 40%. Useful when one agent is better suited to a segment of the list." },
                      { mode: "Conditional", desc: "Assign contacts to agents based on rules — e.g. contacts tagged 'enterprise' go to Agent A, all others go to Agent B. Requires setting up routing rules." },
                    ].map(({ mode, desc }) => (
                      <div key={mode} className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">{mode}</h4>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Note:</strong> Each agent in a multi-agent campaign should have its own phone number assigned. The caller ID will vary per agent.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-contacts" && (
              <section id="campaigns-contacts" data-testid="section-campaigns-contacts">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Selecting Contacts</h2>
                  <p className="text-lg text-gray-400">Define exactly who the campaign will call — the platform enforces compliance rules automatically on every selection.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Filter className="h-5 w-5 text-primary" />Selection Methods</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    {[
                      {
                        method: "All Eligible Contacts",
                        desc: "Call every contact in your database who has a phone number and is not marked Do Not Call or Invalid. Best for broad awareness or re-engagement runs. Combine with a budget cap to control scale."
                      },
                      {
                        method: "Tag Filter",
                        desc: "Select contacts who have one or more specific tags. You can require all tags (AND logic) or any tag (OR logic). For example: all contacts with both 'hot-lead' AND 'sydney' tags."
                      },
                      {
                        method: "Status Filter",
                        desc: "Filter by overall status (Prospect, Active, Inactive), contact type (Customer, Staff, Contractor), or last call outcome (no_answer, voicemail, etc.). Combine multiple filters to get precise targeting."
                      },
                      {
                        method: "Saved Segment",
                        desc: "Pick a pre-built segment. Segments are reusable filter sets that can include complex multi-condition rules. The contact count in the segment updates dynamically — what you see at campaign creation is what gets called at launch."
                      },
                    ].map(({ method, desc }) => (
                      <div key={method} className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">{method}</h4>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Shield className="h-5 w-5 text-primary" />Automatic Exclusions</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p className="text-gray-400">The platform automatically excludes the following from any campaign, regardless of your selection:</p>
                    {[
                      "Contacts marked <strong>Do Not Call</strong>",
                      "Contacts with <strong>Invalid</strong> contact status",
                      "Contacts with <strong>no phone number</strong> on file",
                      "Contacts who are currently <strong>being called</strong> in another active campaign",
                    ].map((item, i) => (
                      <div key={i} className="flex gap-3 items-start p-3 bg-gray-800 rounded-lg">
                        <AlertTriangle className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-300" dangerouslySetInnerHTML={{ __html: item }} />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-schedule" && (
              <section id="campaigns-schedule" data-testid="section-campaigns-schedule">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Scheduling & Time Windows</h2>
                  <p className="text-lg text-gray-400">Control exactly when the campaign runs and which hours your agent is allowed to dial.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Calendar className="h-5 w-5 text-primary" />Schedule Types</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    {[
                      { type: "Run Now", desc: "The campaign starts immediately after you click Launch. Calls begin within seconds, subject to the calling window rules you've set." },
                      { type: "Scheduled (One-Time)", desc: "Set a specific date and time for the campaign to start. The platform queues it and begins dialling at that exact moment, as long as the calling window is open." },
                      { type: "Recurring — Daily", desc: "The campaign repeats every day. Useful for daily follow-up runs or regular check-in calls. You can set the start date and an optional end date." },
                      { type: "Recurring — Weekdays", desc: "Runs Monday through Friday only. The campaign skips Saturday and Sunday automatically — no configuration needed." },
                      { type: "Recurring — Weekly", desc: "Runs once per week on a specified day. Set the day of the week and the campaign fires on that day in each recurring period." },
                      { type: "Recurring — Monthly", desc: "Runs once per month on a specified date. If the date doesn't exist in a given month (e.g. the 31st), it runs on the last day of that month instead." },
                    ].map(({ type, desc }) => (
                      <div key={type} className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">{type}</h4>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Clock className="h-5 w-5 text-primary" />Calling Window</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>The calling window defines the daily hours during which the campaign is allowed to dial. Outside this window the campaign automatically pauses and resumes when the window opens again.</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-2">Calling Hours Start / End</h4>
                        <p className="text-sm text-gray-400">Set the earliest and latest time the platform can dial — e.g. <span className="font-mono text-gray-200">09:00</span> to <span className="font-mono text-gray-200">17:00</span>. Format is 24-hour time. This window applies in the platform's account timezone unless you enable per-contact timezone.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-2">Allowed Days</h4>
                        <p className="text-sm text-gray-400">Select which days of the week the campaign can dial — e.g. Monday to Friday only. The campaign won't place calls on days not in this list, even if it's still within hours.</p>
                      </div>
                    </div>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Respect Contact Timezone</h4>
                      <p className="text-sm text-gray-300">When enabled, the calling window is evaluated in <em>each contact's local timezone</em> rather than your account timezone. A campaign set to call 9am–5pm will call a contact in Perth at 9am Perth time and a contact in Sydney at 9am Sydney time — they won't be called at the same clock time from your perspective.</p>
                      <p className="text-sm text-gray-400 mt-2">This setting requires contacts to have their <strong className="text-white">Time Zone</strong> field filled in. Contacts without a timezone are called using the account timezone.</p>
                    </div>
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-sm text-red-300"><strong>Compliance note:</strong> Many jurisdictions have legal restrictions on when you can make outbound marketing calls. Always set calling hours that comply with local regulations. The platform enforces your configured window but does not automatically apply regulatory rules — this is your responsibility.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-dial-settings" && (
              <section id="campaigns-dial-settings" data-testid="section-campaigns-dial-settings">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Dial Settings & Retries</h2>
                  <p className="text-lg text-gray-400">Fine-tune how fast the campaign dials and how persistently it chases unanswered contacts.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Settings2 className="h-5 w-5 text-primary" />Dial Speed</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    {[
                      { setting: "Calls Per Minute", default: "5", desc: "How many outbound calls the campaign initiates per minute. Higher values burn through the list faster but require more concurrent call capacity on your plan. Default: 5." },
                      { setting: "Max Concurrent Calls", default: "3", desc: "The maximum number of calls that can be active at the same time within this campaign. This is also bounded by your plan's overall concurrency limit — the lower of the two applies." },
                      { setting: "Max Calls Per Hour", default: "Unlimited", desc: "An optional hourly cap on total call attempts. Useful for pacing a large campaign over several days without burning through the list too quickly in one session." },
                    ].map(({ setting, default: def, desc }) => (
                      <div key={setting} className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white font-medium">{setting}</h4>
                          <span className="text-xs text-gray-500 font-mono">default: {def}</span>
                        </div>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><RefreshCw className="h-5 w-5 text-primary" />Retry Logic</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>When a contact doesn't answer or goes to voicemail, the platform can automatically retry. Configure how many times it tries and how long to wait between attempts.</p>
                    {[
                      { setting: "Retry Attempts", default: "2", desc: "How many additional call attempts to make after the first failure. A value of 2 means the platform will try up to 3 times total (1 initial + 2 retries)." },
                      { setting: "Retry Delay (minutes)", default: "30", desc: "How many minutes to wait before placing the next retry call to an unanswered contact. A 30-minute delay avoids calling back immediately and coming across as aggressive." },
                      { setting: "Retry on No Answer", default: "On", desc: "When enabled, contacts who didn't answer (not just voicemail) are retried. Turn this off if you only want to retry voicemail drops." },
                    ].map(({ setting, default: def, desc }) => (
                      <div key={setting} className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white font-medium">{setting}</h4>
                          <span className="text-xs text-gray-500 font-mono">default: {def}</span>
                        </div>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>AMD (Answering Machine Detection):</strong> The platform automatically detects voicemail and answering machines. When AMD fires, the call is logged as a voicemail outcome and counted against retry attempts if retries are enabled.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-goals" && (
              <section id="campaigns-goals" data-testid="section-campaigns-goals">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Goals & Budget</h2>
                  <p className="text-lg text-gray-400">Set a measurable objective for the campaign and cap your spend so it never goes over budget.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Target className="h-5 w-5 text-primary" />Campaign Goals</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>A goal defines what "success" looks like for each contact in this campaign. The platform tracks how many contacts achieve the goal and reports a <strong className="text-white">Goal Completion Rate</strong>.</p>
                    {[
                      { goal: "Book Appointment", desc: "Success = an appointment is booked during or after the call. The agent attempts to book directly if the Appointments module is enabled." },
                      { goal: "Collect Info", desc: "Success = the agent gathers specified information (e.g. a quote request, survey response, or update). Defined by what the agent's script collects." },
                      { goal: "Reminder Delivered", desc: "Success = the call was answered and the reminder message was delivered. Voicemails count as partial success." },
                      { goal: "Follow-Up", desc: "Success = the contact confirms they will act on the follow-up, or the agent books the next touchpoint." },
                      { goal: "Custom", desc: "You write a plain-language goal description. The AI agent marks goal completion based on call content and outcome." },
                    ].map(({ goal, desc }) => (
                      <div key={goal} className="p-3 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium text-sm mb-0.5">{goal}</h4>
                        <p className="text-xs text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <div className="p-3 bg-gray-800 rounded-lg">
                      <h4 className="text-white font-medium text-sm mb-1">Goal Target</h4>
                      <p className="text-xs text-gray-400">Set a numeric target — e.g. "book 25 appointments". The campaign dashboard shows progress towards this target in real time. The campaign does <strong className="text-gray-200">not</strong> stop automatically when the target is reached unless you also set a budget cap configured to stop on completion.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><DollarSign className="h-5 w-5 text-primary" />Budget Cap</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>A budget cap stops the campaign automatically when a limit is reached. Choose one of three budget types:</p>
                    {[
                      { type: "Monetary", desc: "Stop when the campaign has consumed a specific dollar amount in call minutes. Requires minute-rate billing to be configured." },
                      { type: "Minutes", desc: "Stop after a set number of total call minutes have been used across all contacts in the campaign." },
                      { type: "Calls", desc: "Stop after a set number of call attempts have been made, regardless of whether they were answered." },
                    ].map(({ type, desc }) => (
                      <div key={type} className="p-3 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium text-sm mb-0.5">{type}</h4>
                        <p className="text-xs text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300">Enable <strong>Stop on Budget Reached</strong> to automatically pause the campaign when the cap is hit. Leaving it off means the budget is tracked but the campaign continues — useful for monitoring without hard stopping.</p>
                    </div>
                    <p className="text-sm text-gray-400">You can also set a <strong className="text-white">Max Calls</strong> limit — a hard cap on total call attempts independent of budget type. When reached, the campaign stops regardless of other settings.</p>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-status" && (
              <section id="campaigns-status" data-testid="section-campaigns-status">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Campaign Statuses</h2>
                  <p className="text-lg text-gray-400">A campaign moves through several statuses during its lifecycle. Here's what each one means.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardContent className="text-gray-300 pt-6 space-y-3">
                    {[
                      { status: "Draft", color: "gray", desc: "The campaign has been created but not launched. You can edit all settings freely. No calls are made." },
                      { status: "Scheduled", color: "blue", desc: "The campaign is queued to start at a future date and time. No calls are made yet. You can still edit it before the start time." },
                      { status: "Running", color: "green", desc: "The campaign is actively dialling. Calls are being placed according to your dial settings and calling window. You can pause it at any time." },
                      { status: "Paused", color: "yellow", desc: "Dialling has been stopped temporarily — either manually by you, or automatically because the calling window closed. Resume it to continue." },
                      { status: "Completed", color: "teal", desc: "All contacts have been called (with their full retry attempts exhausted or skipped) and there are no more pending contacts. The campaign is finished." },
                      { status: "Stopped", color: "orange", desc: "The campaign was manually stopped by a user before completion. Contacts that weren't reached remain uncalled." },
                      { status: "Failed", color: "red", desc: "A critical error prevented the campaign from running — for example, no valid phone number configured, or the assigned agent was deleted. Check the campaign details for the error message." },
                    ].map(({ status, color, desc }) => (
                      <div key={status} className={`p-4 bg-gray-800 rounded-lg flex items-start gap-3`}>
                        <Badge className={`text-[11px] shrink-0 bg-${color}-500/20 text-${color}-400 border-${color}-500/30 mt-0.5`}>{status}</Badge>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "campaigns-results" && (
              <section id="campaigns-results" data-testid="section-campaigns-results">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Results & Analytics</h2>
                  <p className="text-lg text-gray-400">Track campaign performance in real time and review individual contact outcomes after the run completes.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><BarChart3 className="h-5 w-5 text-primary" />Campaign Dashboard Metrics</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p className="text-gray-400">Open a campaign and click <strong className="text-white">Results</strong> to see the live performance dashboard.</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        { metric: "Total Contacts", desc: "How many contacts are in the campaign list." },
                        { metric: "Total Calls", desc: "Total call attempts made so far (includes retries)." },
                        { metric: "Answered", desc: "Calls where a human picked up." },
                        { metric: "Voicemail", desc: "Calls where AMD detected an answering machine." },
                        { metric: "No Answer", desc: "Calls that rang out without being answered." },
                        { metric: "Failed", desc: "Calls that couldn't connect due to a network or number error." },
                        { metric: "Answer Rate", desc: "Percentage of total attempts that were answered by a human." },
                        { metric: "Goal Completion Rate", desc: "Percentage of answered calls where the campaign goal was achieved." },
                        { metric: "Completed Calls", desc: "Contacts who have exhausted all attempts (answered or not)." },
                        { metric: "Budget Spent", desc: "How much of the configured budget has been consumed." },
                      ].map(({ metric, desc }) => (
                        <div key={metric} className="p-3 bg-gray-800 rounded-lg">
                          <p className="text-white font-medium text-sm">{metric}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><History className="h-5 w-5 text-primary" />Per-Contact Outcomes</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>The campaign contact list shows each contact's individual outcome. For every contact you can see:</p>
                    {[
                      "Call status — pending, calling, completed, failed, or skipped",
                      "Number of attempts made",
                      "Last attempt timestamp",
                      "Call outcome — answered, voicemail, no answer, busy, failed",
                      "Call duration",
                      "Whether the goal was achieved",
                      "Notes added by the agent or automation",
                    ].map((item, i) => (
                      <div key={i} className="flex gap-2 items-start">
                        <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-400">{item}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300">Click on any contact in the results list to open their full profile and read the call transcript, listen to the recording, and see the AI-generated call summary.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Download className="h-5 w-5 text-primary" />Exporting Results</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>Export campaign results to a CSV file from the Results tab. The export includes all per-contact outcome data — outcome, duration, goal achieved, timestamps, and notes. Use this for external reporting, CRM sync, or invoicing.</p>
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300">Results exports are available while a campaign is running and after it completes. Exports do not include call recordings or transcripts — those are accessed per-contact in the platform.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {/* ── APPOINTMENTS SECTION ── */}
            {(activeSection === "appointments" || activeSection === "appointments-overview") && (
              <section id="appointments-overview" data-testid="section-appointments-overview">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Calendar className="h-8 w-8 text-primary" />
                    Appointments
                  </h2>
                  <p className="text-lg text-gray-400">Let your AI agent book appointments during live calls — with real-time availability checking, provider selection, and automatic calendar sync.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Sparkles className="h-5 w-5 text-primary" />How It Works</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>When appointment booking is enabled on an agent, the agent can book appointments <strong className="text-white">live, mid-conversation</strong>. The caller says they want to book, the agent checks availability in real time, offers available slots, confirms the caller's details, and creates the booking — all without human involvement.</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        { icon: "🗓️", title: "Real-time availability", desc: "The agent checks available slots as it talks, based on your configured schedule, providers, and existing bookings." },
                        { icon: "👤", title: "Provider selection", desc: "If you have multiple providers, the agent can ask the caller who they'd like to see, or auto-assign." },
                        { icon: "📋", title: "Custom intake", desc: "The agent collects whatever information you need before confirming — insurance details, address, service type, and more." },
                        { icon: "📆", title: "Calendar sync", desc: "Confirmed bookings sync to Google Calendar or Outlook automatically." },
                      ].map(({ icon, title, desc }) => (
                        <div key={title} className="p-3 bg-gray-800 rounded-lg">
                          <div className="text-xl mb-1">{icon}</div>
                          <p className="text-white font-medium text-sm">{title}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Settings2 className="h-5 w-5 text-primary" />Enabling Appointments on an Agent</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>Open the AI Agent Editor and go to <strong className="text-white">Functions → Book Appointment</strong>. Toggle it on. This unlocks the full appointments configuration panel within the agent.</p>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300">Appointment booking is configured <strong className="text-white">per agent</strong>. Each agent can have its own schedule, providers, appointment types, and booking fields. One agent could handle consultation bookings while another handles service call bookings — completely independently.</p>
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Availability Templates:</strong> If you manage multiple agents, you can create a reusable Availability Template (from the Settings menu) and import it into any agent. This saves you from setting up the same schedule and providers from scratch each time.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-agent-booking" && (
              <section id="appointments-agent-booking" data-testid="section-appointments-agent-booking">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Agent Booking Flow</h2>
                  <p className="text-lg text-gray-400">A step-by-step look at what happens when your agent books an appointment during a live call.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><ListChecks className="h-5 w-5 text-primary" />What the Agent Does</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    {[
                      { step: "1", title: "Caller expresses intent", desc: "The caller says something like \"I'd like to make an appointment\" or \"Can I book in for Thursday?\". The agent recognises the intent and moves into booking mode." },
                      { step: "2", title: "Agent asks for appointment type (if configured)", desc: "If you have multiple appointment types set up (e.g. Initial Consultation, Follow-Up, Annual Review), the agent asks which one the caller needs and confirms the duration." },
                      { step: "3", title: "Provider selection (if enabled)", desc: "If providers are configured, the agent either asks the caller who they'd like to see, or auto-assigns based on your configured Provider Selection Mode." },
                      { step: "4", title: "Agent offers available slots", desc: "The agent checks your live availability — accounting for business hours, existing bookings, buffer time, and any blocked dates — and offers the next available slots to the caller. Typically 2–3 options are presented." },
                      { step: "5", title: "Caller picks a time", desc: "The caller confirms a slot verbally. The agent handles natural phrasing like 'the one on Wednesday afternoon' or 'yes, that works'." },
                      { step: "6", title: "Agent collects booking fields", desc: "The agent asks for any required information defined in your Custom Booking Fields — name, phone, email, insurance details, address, or anything else you've configured. Required fields must be collected before the booking is confirmed." },
                      { step: "7", title: "Booking confirmed", desc: "The agent reads back the booking summary — date, time, provider, location — and confirms it with the caller. The appointment is then created in the platform, the contact record is updated, and a calendar event is created if sync is enabled." },
                    ].map(({ step, title, desc }) => (
                      <div key={step} className="flex gap-4 p-4 bg-gray-800 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm flex items-center justify-center shrink-0">{step}</div>
                        <div>
                          <p className="text-white font-medium mb-0.5">{title}</p>
                          <p className="text-sm text-gray-400">{desc}</p>
                        </div>
                      </div>
                    ))}
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Slot conflicts:</strong> If a slot is taken between the time the agent offered it and the time the caller confirms, the agent automatically detects the conflict and offers alternative times — the caller never gets a double-booked confirmation.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-types" && (
              <section id="appointments-types" data-testid="section-appointments-types">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Appointment Types</h2>
                  <p className="text-lg text-gray-400">Define the types of appointments your business offers, each with its own name and duration.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><ClipboardList className="h-5 w-5 text-primary" />Configuring Types</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Go to the agent's appointment settings and open the <strong className="text-white">Appointment Types</strong> section. Add one or more types — each one has:</p>
                    <div className="space-y-3">
                      {[
                        { field: "Name", desc: "The name of the appointment as the agent will refer to it — e.g. Initial Consultation, Service Call, Follow-Up Visit, Demo, Annual Review." },
                        { field: "Duration (minutes)", desc: "How long this appointment type takes. Minimum 15 minutes, maximum 480 minutes (8 hours). The platform uses this to determine which slots are available — if a 60-minute appointment starts at 2pm, the 2:30pm slot won't be offered for the same provider." },
                        { field: "Description", desc: "A short description to help the agent explain the appointment to callers if asked. Not mandatory but recommended for clarity." },
                        { field: "Enabled", desc: "Toggle an appointment type off without deleting it. Disabled types won't be offered to callers." },
                      ].map(({ field, desc }) => (
                        <div key={field} className="p-4 bg-gray-800 rounded-lg">
                          <h4 className="text-white font-medium mb-1">{field}</h4>
                          <p className="text-sm text-gray-400">{desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Single type:</strong> If you only have one appointment type, the agent skips the selection step and goes straight to availability. You still benefit from defining it — the name and duration shape how the agent describes the booking and calculates available slots.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Layers className="h-5 w-5 text-primary" />Industry Templates</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>When setting up appointments for the first time, you can select an <strong className="text-white">Industry Template</strong> to pre-populate sensible defaults for your business type:</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {["Medical", "Trades", "Salon & Beauty", "Legal", "Real Estate", "Consulting", "Fitness", "Custom"].map(t => (
                        <div key={t} className="p-3 bg-gray-800 rounded-lg text-sm text-gray-300 font-medium">{t}</div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-400">Templates pre-fill appointment types, booking fields, and provider settings with industry-appropriate defaults. You can modify everything after applying a template.</p>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-providers" && (
              <section id="appointments-providers" data-testid="section-appointments-providers">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Providers</h2>
                  <p className="text-lg text-gray-400">Providers are the people (or resources) that appointments are booked with — doctors, stylists, consultants, rooms, vehicles, and more.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Users className="h-5 w-5 text-primary" />Enabling Providers</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Providers are optional. If your business has only one person or doesn't need provider-level tracking, you don't need to enable them — all appointments simply go into the shared calendar.</p>
                    <p>To enable providers, go to the appointment settings and toggle on <strong className="text-white">Enable Providers</strong>. You can then add as many providers as needed.</p>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">When to use providers:</strong> Use providers when different people or resources have different schedules, when callers need to choose who they see, or when you want separate calendar sync per provider. Examples: a clinic with three doctors, a salon with four stylists, a service company with two vans.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><UserPlus className="h-5 w-5 text-primary" />Provider Settings</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p>For each provider you add, you can configure:</p>
                    {[
                      { field: "Name", desc: "The provider's name as the agent will use it — e.g. Dr. Sarah Chen, James (Senior Technician), Room 2." },
                      { field: "Title / Role", desc: "Optional title used by the agent to describe the provider to callers — e.g. 'our senior consultant', 'our stylist'." },
                      { field: "Email", desc: "Booking confirmation emails can be sent to this address when an appointment is created for this provider." },
                      { field: "Phone", desc: "Contact number for the provider. Not used in booking but useful for internal reference." },
                      { field: "Schedule", desc: "Each provider can have their own availability schedule, independent of the global business hours. Set their working days and hours here." },
                      { field: "Services / Categories", desc: "If you use appointment types (services), you can limit which types each provider offers. A provider who only does certain services won't appear as an option for appointment types they don't cover." },
                      { field: "Calendar Integration", desc: "Connect this specific provider's Google Calendar or Outlook. Their calendar is checked for conflicts, and new bookings create events on their calendar specifically." },
                      { field: "Enabled", desc: "Toggle a provider inactive without deleting them. Inactive providers won't be offered to callers or counted in availability." },
                    ].map(({ field, desc }) => (
                      <div key={field} className="p-3 bg-gray-800 rounded-lg">
                        <p className="text-sm font-medium text-white">{field}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Settings2 className="h-5 w-5 text-primary" />Provider Selection Mode</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Choose how the agent handles provider assignment during booking:</p>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">AI Asks <span className="text-xs text-gray-500 font-normal">(default)</span></h4>
                        <p className="text-sm text-gray-400">The agent asks the caller which provider they prefer before checking availability. Ideal for medical practices, salons, and any business where the caller has a preference or existing relationship with a specific person. If the caller has no preference, the agent finds the first available provider.</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">Manual Assignment</h4>
                        <p className="text-sm text-gray-400">The agent books without asking — it finds the next available slot across all providers and confirms the booking. The specific provider is assigned later by your team in the dashboard. Best for service businesses where the caller doesn't care which technician or team member handles their job.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-availability" && (
              <section id="appointments-availability" data-testid="section-appointments-availability">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Availability & Hours</h2>
                  <p className="text-lg text-gray-400">Control exactly when your business is available for bookings — globally, and optionally per provider.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Clock className="h-5 w-5 text-primary" />Weekly Schedule</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>The weekly schedule defines your regular business hours — when the agent is allowed to offer appointment slots. Set each day of the week independently:</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="py-2 text-left text-gray-400 font-medium">Day</th>
                            <th className="py-2 text-left text-gray-400 font-medium">Enabled</th>
                            <th className="py-2 text-left text-gray-400 font-medium">Start</th>
                            <th className="py-2 text-left text-gray-400 font-medium">End</th>
                          </tr>
                        </thead>
                        <tbody className="text-gray-300">
                          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d, i) => (
                            <tr key={d} className="border-b border-gray-800">
                              <td className="py-2">{d}</td>
                              <td className="py-2"><span className={i < 5 ? "text-green-400" : "text-gray-500"}>{i < 5 ? "Yes" : "Off"}</span></td>
                              <td className="py-2 text-gray-400">{i < 5 ? "09:00" : "—"}</td>
                              <td className="py-2 text-gray-400">{i < 5 ? "17:00" : "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs text-gray-500">Example schedule (Mon–Fri 9am–5pm). Adjust to match your actual hours. Disabled days will never have slots offered.</p>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Settings2 className="h-5 w-5 text-primary" />Slot & Booking Settings</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    {[
                      { setting: "Slot Duration (minutes)", default: "30", desc: "The minimum time increment for appointment slots — e.g. a 30-minute slot duration means available times are 9:00, 9:30, 10:00, and so on. For businesses with variable appointment lengths, set this to your shortest appointment type's duration." },
                      { setting: "Max Bookings Per Slot", default: "1", desc: "How many appointments can be booked at the same time. Set to 1 for single-provider businesses. Increase it if multiple providers work simultaneously and you want the agent to offer shared slots." },
                      { setting: "Buffer Between Appointments (minutes)", default: "0", desc: "Time to block out after each appointment — useful for cleanup, travel time between jobs, or prep. If set to 15 minutes, a 30-minute appointment at 9:00am blocks the calendar until 9:45am." },
                      { setting: "Advance Booking (days)", default: "30", desc: "How far in advance callers can book. The agent will not offer slots beyond this window. Set it lower for high-demand businesses or higher for those who plan months ahead." },
                      { setting: "Minimum Notice (hours)", default: "1", desc: "The minimum amount of notice required before a booking. If set to 2 hours, callers cannot book an appointment starting within the next 2 hours. Prevents same-hour bookings from catching your team off-guard." },
                    ].map(({ setting, default: def, desc }) => (
                      <div key={setting} className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-white font-medium">{setting}</h4>
                          <span className="text-xs text-gray-500 font-mono">default: {def}</span>
                        </div>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-exceptions" && (
              <section id="appointments-exceptions" data-testid="section-appointments-exceptions">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Unavailability & Exceptions</h2>
                  <p className="text-lg text-gray-400">Block out dates, holidays, and one-off schedule changes without modifying your weekly schedule.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><AlertTriangle className="h-5 w-5 text-yellow-400" />What Are Exceptions?</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Exceptions let you override the regular weekly schedule for specific dates or date ranges — either to block availability entirely or to set custom hours for that period. They don't change your permanent schedule; they're one-off or annual overrides layered on top.</p>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-red-500">
                        <h4 className="text-white font-medium mb-1">Blocked — No Availability</h4>
                        <p className="text-sm text-gray-400">The agent will not offer any slots during this date or date range. Use this for public holidays, staff leave, office closures, or any day you cannot take appointments. The caller is told no availability exists for that period and the agent offers the next available slot after the block.</p>
                        <p className="text-xs text-gray-500 mt-2">Examples: Christmas holidays (25–26 Dec), annual conference (3–5 Sep), staff training day (next Tuesday).</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-blue-500">
                        <h4 className="text-white font-medium mb-1">Custom Hours — Different Schedule</h4>
                        <p className="text-sm text-gray-400">Override the hours for a specific date or range. The agent uses these hours instead of the regular weekly schedule for that period. Use this for early closes, late opens, or reduced-hours periods.</p>
                        <p className="text-xs text-gray-500 mt-2">Examples: Early close on Friday 24 Dec (close at 1pm), reduced hours during school holidays (open 10am–3pm), late open on Monday after a long weekend.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><ClipboardList className="h-5 w-5 text-primary" />Adding an Exception</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Go to the agent's appointment settings and open the <strong className="text-white">Unavailability</strong> tab. Click <strong className="text-white">Add Exception</strong> and fill in:</p>
                    <div className="space-y-3">
                      {[
                        { field: "Title", desc: "A label for this exception — e.g. 'Christmas Break', 'Public Holiday', 'Staff Training'. Shows in the calendar view for easy identification." },
                        { field: "Exception Type", desc: "Choose 'Blocked' (no availability) or 'Custom Hours' (different hours for this period)." },
                        { field: "Start Date", desc: "The first date the exception applies to. Required." },
                        { field: "End Date", desc: "The last date the exception applies to. Leave blank for a single-day exception." },
                        { field: "Custom Hours", desc: "If you chose Custom Hours, set the start and end time for the exception period — e.g. 10:00–14:00." },
                        { field: "Scope", desc: "Apply the exception to the entire agent, a specific provider, or a specific service category. A provider-level exception only blocks that provider's availability — other providers remain bookable." },
                        { field: "Recurring", desc: "Mark an exception as recurring annually — useful for fixed annual holidays like Christmas or Easter. The platform will automatically apply it in future years." },
                        { field: "Colour", desc: "Choose a colour for the exception in the calendar view to distinguish it at a glance — red for full blocks, orange for partial, blue for custom hours." },
                      ].map(({ field, desc }) => (
                        <div key={field} className="p-3 bg-gray-800 rounded-lg">
                          <p className="text-sm font-medium text-white">{field}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Calendar sync:</strong> If you have Google Calendar or Outlook connected, existing events from those calendars are also treated as blocks — the agent won't offer a slot that already has a calendar event in the provider's connected calendar.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-booking-fields" && (
              <section id="appointments-booking-fields" data-testid="section-appointments-booking-fields">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Custom Booking Fields</h2>
                  <p className="text-lg text-gray-400">Define exactly what information the agent collects from a caller before confirming their booking.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><ClipboardList className="h-5 w-5 text-primary" />What Are Booking Fields?</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Booking fields are pieces of information the agent asks the caller for during the booking process — after a slot is selected and before the booking is confirmed. The data is stored in the appointment record and visible in the booking dashboard.</p>
                    <p className="text-gray-400">Standard fields (name, phone, email) are always collected. Custom booking fields let you add anything else your business needs: insurance details, property address, vehicle make and model, health concerns, referral source, and so on.</p>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">How the agent handles them:</strong> The agent asks for each required field naturally in conversation — it doesn't read out a clinical list. The caller's answers are captured, and the agent moves to the next field until all required fields are collected.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Settings2 className="h-5 w-5 text-primary" />Field Types</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    <p className="text-sm text-gray-400">When adding a booking field, choose the field type to tell the agent what format to expect and how to validate the answer:</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        { type: "Text", desc: "Short free-text answer — e.g. 'What is your full name?'" },
                        { type: "Phone", desc: "Phone number — the agent validates format and asks the caller to repeat if unclear." },
                        { type: "Email", desc: "Email address — the agent spells it back letter by letter to confirm accuracy." },
                        { type: "Address", desc: "Full street address — the agent collects number, street, suburb, state, and postcode." },
                        { type: "Select", desc: "One answer from a list of options you define — e.g. 'Are you a new or existing patient?'" },
                        { type: "Multi-select", desc: "Multiple choices from a defined list — e.g. 'Which services are you interested in?'" },
                        { type: "Boolean (Yes/No)", desc: "A yes/no question — e.g. 'Do you have private health insurance?'" },
                        { type: "Date", desc: "A specific date — e.g. 'What is your date of birth?'" },
                        { type: "Text Area", desc: "Longer free-text response — e.g. 'Please briefly describe your issue or concern.'" },
                      ].map(({ type, desc }) => (
                        <div key={type} className="p-3 bg-gray-800 rounded-lg">
                          <p className="text-white font-medium text-sm">{type}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Sparkles className="h-5 w-5 text-primary" />Field Configuration</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-3">
                    {[
                      { f: "Field Name / Label", desc: "What the field represents — e.g. 'Health Fund Name', 'Property Address', 'Vehicle Registration'. This is what the agent uses as a prompt when asking the caller." },
                      { f: "Required", desc: "If on, the agent will not confirm the booking until this field is collected. If off, the field is collected if the caller mentions it but not specifically asked for." },
                      { f: "Placeholder / Hint", desc: "A description of the expected answer, used as an internal hint for the agent — e.g. 'Name of their private health insurance provider'. Helps the agent phrase the question appropriately." },
                      { f: "Category / Grouping", desc: "Group related fields together — e.g. 'insurance', 'property', 'contact'. This organises the fields in the booking dashboard and helps the agent pace the intake logically." },
                    ].map(({ f, desc }) => (
                      <div key={f} className="p-3 bg-gray-800 rounded-lg">
                        <p className="text-sm font-medium text-white">{f}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Keep it lean:</strong> Every required field adds time to the call. Limit required fields to what you truly need before the appointment. Anything that can wait until the appointment itself should be collected in person.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-calendar-sync" && (
              <section id="appointments-calendar-sync" data-testid="section-appointments-calendar-sync">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Calendar Sync</h2>
                  <p className="text-lg text-gray-400">Connect Google Calendar or Outlook so bookings appear automatically and existing events block availability.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Globe className="h-5 w-5 text-primary" />How Sync Works</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>When calendar sync is enabled, the platform does two things:</p>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800 rounded-lg flex gap-3">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-medium text-sm">Reads the calendar for conflicts</p>
                          <p className="text-xs text-gray-400">Existing events on the connected calendar are treated as blocked slots. The agent won't offer a time that has an event, even if it's within your business hours.</p>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg flex gap-3">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-medium text-sm">Creates events when bookings are confirmed</p>
                          <p className="text-xs text-gray-400">When an appointment is booked through the agent, a calendar event is created automatically — with the appointment details, caller's name, contact info, and any notes from the call.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <p className="text-sm text-blue-300"><strong>Per-provider sync:</strong> If you use providers, each provider can have their own calendar connected. The agent checks and writes to the specific provider's calendar for appointments assigned to them.</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-white"><Link2 className="h-5 w-5 text-primary" />Connecting a Calendar</CardTitle></CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Go to the agent's appointment settings and open the <strong className="text-white">Calendar Sync</strong> section. You'll see options for:</p>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">Google Calendar</h4>
                        <p className="text-sm text-gray-400">Click <strong className="text-white">Connect Google Calendar</strong> and sign in with the Google account that owns the calendar. You'll be asked to grant read and write access. Once connected, choose which specific calendar to use (if the account has multiple calendars).</p>
                      </div>
                      <div className="p-4 bg-gray-800 rounded-lg">
                        <h4 className="text-white font-medium mb-1">Outlook / Microsoft 365</h4>
                        <p className="text-sm text-gray-400">Click <strong className="text-white">Connect Outlook</strong> and sign in with the Microsoft account. Once authorised, select the calendar. Works with personal Outlook accounts and Microsoft 365 business accounts.</p>
                      </div>
                    </div>
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <p className="text-sm text-amber-300"><strong>Sync delay:</strong> Calendar reads happen in real time during the booking flow. Calendar writes (creating events) happen within seconds of a booking being confirmed.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "appointments-statuses" && (
              <section id="appointments-statuses" data-testid="section-appointments-statuses">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Appointment Statuses</h2>
                  <p className="text-lg text-gray-400">Every appointment moves through a lifecycle from initial booking to final outcome.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardContent className="text-gray-300 pt-6 space-y-3">
                    {[
                      { status: "Scheduled", color: "blue", desc: "The appointment has been booked but not yet confirmed by your team. This is the initial state for all new bookings made via the agent." },
                      { status: "Pending Payment", color: "yellow", desc: "A deposit or payment is required before the booking is confirmed. The platform sends a payment link to the caller. The appointment is held but not confirmed until payment is received." },
                      { status: "Confirmed", color: "green", desc: "The appointment is confirmed and locked in. The slot is blocked for that provider. A reminder is sent to the caller before the appointment time." },
                      { status: "Completed", color: "teal", desc: "The appointment has taken place. You or your team mark it complete after the service is delivered. Completed appointments can be linked to invoices." },
                      { status: "Cancelled", color: "red", desc: "The appointment was cancelled by the caller or your team. The slot is freed up for new bookings. Cancelled appointments are kept in history for reporting." },
                      { status: "No Show", color: "orange", desc: "The caller didn't attend and didn't cancel. Mark as No Show to track and follow up. The slot is freed for future bookings." },
                    ].map(({ status, color, desc }) => (
                      <div key={status} className="p-4 bg-gray-800 rounded-lg flex items-start gap-3">
                        <Badge className={`text-[11px] shrink-0 bg-${color}-500/20 text-${color}-400 border-${color}-500/30 mt-0.5`}>{status}</Badge>
                        <p className="text-sm text-gray-400">{desc}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mt-4">
                      <p className="text-sm text-blue-300"><strong>Managing appointments:</strong> Go to <strong className="text-white">Appointments</strong> in the main dashboard to see all bookings in a calendar and list view. You can change status, reassign providers, add notes, and send reminders from here. Appointments linked to quotes or invoices show their financial status alongside the booking status.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {(activeSection === "quotes" || activeSection === "quote-overview") && (
              <section id="quote-overview" data-testid="section-quote-overview">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Quotes System
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      The Callacy Quotes System is designed specifically for trade and service businesses. 
                      It handles the complete quote-to-booking workflow, from initial customer inquiry through 
                      quote acceptance, deposit collection, and job confirmation.
                    </p>

                    <h2 className="font-semibold text-white mt-6 mb-3">Key Features</h2>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li>AI-powered quote generation during phone calls</li>
                      <li>Multiple quote types for different pricing scenarios</li>
                      <li>Flexible payment policies (pay after, deposit, pay before)</li>
                      <li>Public quote links for customer review and acceptance</li>
                      <li>Automatic expiration tracking without database pollution</li>
                      <li>Seamless integration with appointments and invoicing</li>
                    </ul>

                    <h2 className="font-semibold text-white mt-6 mb-3">How It Works</h2>
                    <div className="space-y-4">
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <div>
                          <h3 className="font-semibold text-white">Customer Inquiry</h3>
                          <p className="text-gray-400">Customer calls and describes their job requirements to the AI agent.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <div>
                          <h3 className="font-semibold text-white">Quote Generation</h3>
                          <p className="text-gray-400">AI uses your pricing rules to generate an accurate quote with appropriate type and payment terms.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <div>
                          <h4 className="font-semibold text-white">Customer Review</h4>
                          <p className="text-gray-400">Quote is sent to customer via email/SMS with a secure link to view and accept.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                        <div>
                          <h4 className="font-semibold text-white">Acceptance & Booking</h4>
                          <p className="text-gray-400">Customer accepts, pays deposit if required, and appointment is confirmed.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "quote-lifecycle" && (
              <section id="quote-lifecycle" data-testid="section-quote-lifecycle">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Quote Lifecycle
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Status Flow</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Every quote progresses through defined statuses that track its journey from creation to completion.
                    </p>

                    <div className="flex items-center justify-center gap-2 flex-wrap py-6 bg-gray-800 rounded-lg mb-6">
                      <div className="bg-gray-700 px-3 py-2 rounded">Draft</div>
                      <span className="text-primary">→</span>
                      <div className="bg-blue-500/20 text-blue-400 px-3 py-2 rounded border border-blue-500/30">Sent</div>
                      <span className="text-primary">→</span>
                      <div className="bg-purple-500/20 text-purple-400 px-3 py-2 rounded border border-purple-500/30">Viewed</div>
                      <span className="text-primary">→</span>
                      <div className="bg-green-500/20 text-green-400 px-3 py-2 rounded border border-green-500/30">Accepted</div>
                      <span className="text-primary">→</span>
                      <div className="bg-emerald-500/20 text-emerald-400 px-3 py-2 rounded border border-emerald-500/30">Converted</div>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Status Definitions</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Status</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                            <th className="pb-2 font-semibold text-gray-300">Customer Can Accept?</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-gray-400">draft</td>
                            <td className="py-2 text-gray-400">Quote created but not yet sent to customer</td>
                            <td className="py-2 text-red-400">No</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-blue-400">sent</td>
                            <td className="py-2 text-gray-400">Quote delivered to customer via email/SMS</td>
                            <td className="py-2 text-green-400">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-purple-400">viewed</td>
                            <td className="py-2 text-gray-400">Customer has opened the quote link</td>
                            <td className="py-2 text-green-400">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-yellow-400">pending_review</td>
                            <td className="py-2 text-gray-400">Requires manual review before proceeding</td>
                            <td className="py-2 text-yellow-400">Request Only</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-green-400">accepted</td>
                            <td className="py-2 text-gray-400">Customer has accepted the quote</td>
                            <td className="py-2 text-gray-400">N/A</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-red-400">declined</td>
                            <td className="py-2 text-gray-400">Customer has declined the quote</td>
                            <td className="py-2 text-gray-400">N/A</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-emerald-400">converted</td>
                            <td className="py-2 text-gray-400">Quote converted to completed job with final invoice</td>
                            <td className="py-2 text-gray-400">N/A</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <h4 className="font-semibold text-blue-400 mb-2">Important: Expiration Handling</h4>
                      <p className="text-sm text-blue-300/80">
                        Quote expiration is <strong>computed</strong> from the <code className="bg-gray-800 px-1 rounded">validUntil</code> date, 
                        not stored as a status. This preserves the last valid status for audit trails. When a quote expires, 
                        accept/decline actions are blocked, but the status remains unchanged (e.g., "sent" or "viewed").
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "quote-types" && (
              <section id="quote-types" data-testid="section-quote-types">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Quote Types
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Pricing Certainty Levels</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Different jobs require different levels of pricing commitment. The quote type determines 
                      what the customer is agreeing to when they accept.
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Type</th>
                            <th className="pb-2 font-semibold text-gray-300">Use Case</th>
                            <th className="pb-2 font-semibold text-gray-300">Customer Agreement</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">fixed</span>
                            </td>
                            <td className="py-3 text-gray-400">Standard services with known scope (e.g., "Unblock kitchen sink")</td>
                            <td className="py-3 text-gray-400">Customer accepts the exact quoted price</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">estimate</span>
                            </td>
                            <td className="py-3 text-gray-400">Jobs where final price may vary (e.g., "Repair water damage")</td>
                            <td className="py-3 text-gray-400">Customer accepts that final price may differ from estimate</td>
                          </tr>
                          <tr>
                            <td className="py-3">
                              <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs font-semibold">pending_review</span>
                            </td>
                            <td className="py-3 text-gray-400">Complex jobs requiring site visit or assessment first</td>
                            <td className="py-3 text-gray-400">Customer requests to proceed with assessment (no price commitment)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">When to Use Each Type</h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <h5 className="font-semibold text-green-400 mb-2">Fixed Quote</h5>
                        <p className="text-sm text-green-300/80">
                          Use when you can confidently price the job from the phone description. Examples: 
                          "Install new power point", "Replace tap washer", "Standard pest treatment".
                        </p>
                      </div>
                      <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <h5 className="font-semibold text-yellow-400 mb-2">Estimate Quote</h5>
                        <p className="text-sm text-yellow-300/80">
                          Use when the scope is generally understood but details may vary on-site. Examples: 
                          "Blocked drain" (might need jetting), "Electrical fault finding", "Repair vs replace decisions".
                        </p>
                      </div>
                      <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                        <h5 className="font-semibold text-orange-400 mb-2">Pending Review Quote</h5>
                        <p className="text-sm text-orange-300/80">
                          Use when pricing cannot be determined without site inspection. Examples: 
                          "Quote for bathroom renovation", "CCTV installation assessment", "Major structural work".
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "structure-types" && (
              <section id="structure-types" data-testid="section-structure-types">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Structure Types (S1-S8)
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Service Structure Types</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Every service is assigned a structure type (S1-S8) that determines how pricing works, 
                      whether quotes require manual review, and how the automation pipeline handles them.
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Structure</th>
                            <th className="pb-2 font-semibold text-gray-300">Name</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                            <th className="pb-2 font-semibold text-gray-300">Auto-Sendable?</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S1</span></td>
                            <td className="py-3 text-white font-medium">Callout + Labour</td>
                            <td className="py-3 text-gray-400">Time & materials jobs: callout fee + hourly rate. Example: Emergency plumber</td>
                            <td className="py-3"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">Yes</span></td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S2</span></td>
                            <td className="py-3 text-white font-medium">Fixed Menu</td>
                            <td className="py-3 text-gray-400">Fixed price from a service menu. Example: Standard pest treatment</td>
                            <td className="py-3"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">Yes</span></td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S3</span></td>
                            <td className="py-3 text-white font-medium">Package + Deposit</td>
                            <td className="py-3 text-gray-400">Package pricing requiring deposit. Example: Landscaping package</td>
                            <td className="py-3"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">Yes</span></td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs font-semibold">S4</span></td>
                            <td className="py-3 text-white font-medium">Measure First</td>
                            <td className="py-3 text-gray-400">Requires on-site measurement before pricing. Always pending_review. Example: Custom blinds</td>
                            <td className="py-3"><span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-semibold">No (always pending_review)</span></td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S5</span></td>
                            <td className="py-3 text-white font-medium">Compliance Asset</td>
                            <td className="py-3 text-gray-400">Compliance certificates/inspections with asset tracking. Example: Fire safety inspection</td>
                            <td className="py-3"><span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">Conditional</span></td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs font-semibold">S6</span></td>
                            <td className="py-3 text-white font-medium">Project Milestone</td>
                            <td className="py-3 text-gray-400">Multi-milestone projects. Always pending_review. Example: Bathroom renovation</td>
                            <td className="py-3"><span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-semibold">No (always pending_review)</span></td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S7</span></td>
                            <td className="py-3 text-white font-medium">Recurring</td>
                            <td className="py-3 text-gray-400">Trade maintenance contracts (NOT appointment memberships). Example: Monthly HVAC maintenance</td>
                            <td className="py-3"><span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">Conditional</span></td>
                          </tr>
                          <tr>
                            <td className="py-3"><span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-semibold">S8</span></td>
                            <td className="py-3 text-white font-medium">Fixed Appointment</td>
                            <td className="py-3 text-gray-400">Fixed price, fast booking. Bypasses quote pipeline entirely. Pay-before only.</td>
                            <td className="py-3"><span className="bg-gray-500/20 text-gray-400 px-2 py-1 rounded text-xs font-semibold">N/A (bypasses quotes)</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg mb-6">
                      <h4 className="font-semibold text-orange-400 mb-2">Important: Structure-Specific Behavior</h4>
                      <p className="text-sm text-orange-300/80">
                        S4 (Measure First) and S6 (Project Milestone) always require manual review. 
                        S8 (Fixed Appointment) bypasses the quote system entirely — it goes directly to 
                        appointment + invoice with pay-before enforcement.
                      </p>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Predictability Score (Confidence Impact)</h4>
                    <p className="text-gray-400 mb-4">
                      Each structure type contributes a predictability score to the confidence scoring system. 
                      Higher scores indicate more predictable pricing.
                    </p>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Structure</th>
                            <th className="pb-2 font-semibold text-gray-300">Points</th>
                            <th className="pb-2 font-semibold text-gray-300">Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">S2 / S8</span></td>
                            <td className="py-2 text-white font-semibold">15 points</td>
                            <td className="py-2 text-gray-400">Highest — fixed price, fully predictable</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S1</span></td>
                            <td className="py-2 text-white font-semibold">12 points</td>
                            <td className="py-2 text-gray-400">Callout + labour rates are well-defined</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">S3</span></td>
                            <td className="py-2 text-white font-semibold">10 points</td>
                            <td className="py-2 text-gray-400">Package pricing with some variability</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2"><span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">S7</span></td>
                            <td className="py-2 text-white font-semibold">8 points</td>
                            <td className="py-2 text-gray-400">Recurring contracts with moderate predictability</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2"><span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">S5</span></td>
                            <td className="py-2 text-white font-semibold">5 points</td>
                            <td className="py-2 text-gray-400">Compliance work varies by asset condition</td>
                          </tr>
                          <tr>
                            <td className="py-2"><span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-semibold">S4 / S6</span></td>
                            <td className="py-2 text-white font-semibold">0 points</td>
                            <td className="py-2 text-gray-400">Blocks auto-send — requires manual review</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "ai-quote-generation" && (
              <section id="ai-quote-generation" data-testid="section-ai-quote-generation">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Bot className="h-6 w-6 text-primary" />
                  AI Quote Generation
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">How AI Agents Create Quotes</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      During phone calls, AI agents can automatically generate quotes based on your 
                      configured pricing rules. The AI collects customer requirements and uses the 
                      pricing engine to calculate accurate quotes in real-time.
                    </p>

                    <h4 className="font-semibold text-white mt-6 mb-3">Quote Generation Flow</h4>
                    <div className="space-y-4 mb-6">
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <div>
                          <h5 className="font-semibold text-white">Information Collection</h5>
                          <p className="text-gray-400">AI asks qualifying questions based on your configured intake questions for each service.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <div>
                          <h5 className="font-semibold text-white">Pricing Calculation</h5>
                          <p className="text-gray-400">The AI calls the pricing API with collected answers to calculate the quote using your pricing rules.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <div>
                          <h5 className="font-semibold text-white">Quote Creation</h5>
                          <p className="text-gray-400">A quote is created with <code className="bg-gray-800 px-1 rounded">source: ai_generated</code> and linked to the customer.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                        <div>
                          <h5 className="font-semibold text-white">Customer Notification</h5>
                          <p className="text-gray-400">The quote is sent to the customer via email/SMS with a secure link to view and accept.</p>
                        </div>
                      </div>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Pricing API Integration</h4>
                    <p className="text-gray-400 mb-4">
                      AI agents use the <code className="bg-gray-800 px-1 rounded">/api/quotes/calculate</code> endpoint 
                      to generate quotes. This endpoint:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2 mb-6">
                      <li>Applies your configured pricing rules based on service and answers</li>
                      <li>Determines appropriate quote type (fixed, estimate, pending_review)</li>
                      <li>Sets payment policy from your service configuration</li>
                      <li>Optionally creates the quote record with customer linkage</li>
                      <li>Supports idempotency keys to prevent duplicate quote creation</li>
                    </ul>

                    <h4 className="font-semibold text-white mb-3">Quote Source Tracking</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Source</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2">
                              <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-semibold">ai_generated</span>
                            </td>
                            <td className="py-2 text-gray-400">Created by AI agent during a phone call</td>
                          </tr>
                          <tr>
                            <td className="py-2">
                              <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">manual</span>
                            </td>
                            <td className="py-2 text-gray-400">Created manually by staff in the dashboard</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg mb-6">
                      <h4 className="font-semibold text-purple-400 mb-2">Manual Review Flag</h4>
                      <p className="text-sm text-purple-300/80">
                        When pricing rules indicate complexity that can't be priced over the phone, 
                        the AI creates a <code className="bg-gray-800 px-1 rounded">pending_review</code> quote. 
                        This requires manual conversion to a fixed or estimate quote before customers can accept.
                      </p>
                    </div>

                    <h4 className="font-semibold text-white mt-6 mb-3">Automation Modes</h4>
                    <p className="text-gray-400 mb-4">
                      AI quote generation supports two automation modes that control what happens after a quote is created:
                    </p>
                    <div className="space-y-4 mb-6">
                      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <h5 className="font-semibold text-blue-400 mb-2">Assisted Mode</h5>
                        <p className="text-sm text-blue-300/80">
                          AI creates the quote, human reviews and approves with one-click send. 
                          The quote is saved as a draft and the team is notified for review.
                        </p>
                      </div>
                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <h5 className="font-semibold text-green-400 mb-2">Full Auto Mode</h5>
                        <p className="text-sm text-green-300/80">
                          AI creates and auto-sends the quote when confidence score is at or above the threshold 
                          AND the amount is within the maximum auto-send amount. No human intervention required.
                        </p>
                      </div>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Agency Automation Settings</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Setting</th>
                            <th className="pb-2 font-semibold text-gray-300">Type</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">autoQuoteEnabled</td>
                            <td className="py-2 text-gray-400">boolean</td>
                            <td className="py-2 text-gray-400">Master toggle for quote automation</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">autoQuoteMode</td>
                            <td className="py-2 text-gray-400">assisted | full</td>
                            <td className="py-2 text-gray-400">Automation level</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">autoSendMinScore</td>
                            <td className="py-2 text-gray-400">number</td>
                            <td className="py-2 text-gray-400">Threshold for auto-send (default: 85)</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">maxAutoSendAmountCents</td>
                            <td className="py-2 text-gray-400">number</td>
                            <td className="py-2 text-gray-400">Maximum amount for auto-send (in cents)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mt-6 mb-3">Generate Quotes Ability</h4>
                    <p className="text-gray-400 mb-4">
                      AI agents must have the "Generate Quotes" ability enabled in the agent editor. 
                      When enabled, the <code className="bg-gray-800 px-1 rounded">calculate_quote</code> tool 
                      is injected into the voice AI session.
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2 mb-6">
                      <li>The AI prompt generator auto-detects quoting capability from keywords like quote, pricing, estimate, invoice, trade services</li>
                      <li>During calls, the AI collects job details then calls the <code className="bg-gray-800 px-1 rounded">calculate_quote</code> tool</li>
                    </ul>

                    <h4 className="font-semibold text-white mb-3">calculate_quote Tool Parameters</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Parameter</th>
                            <th className="pb-2 font-semibold text-gray-300">Required</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">service_type</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">The service being quoted</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">job_description</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">Description of the job from the customer</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">customer_name</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">Customer full name</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">customer_phone</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">Customer phone number</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">customer_email</td>
                            <td className="py-2 text-yellow-400">Optional</td>
                            <td className="py-2 text-gray-400">Customer email address</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">customer_address</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">Job site address</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">urgency</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">routine | soon | urgent | emergency</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">intake_answers</td>
                            <td className="py-2 text-green-400">Yes</td>
                            <td className="py-2 text-gray-400">Structured answers to service intake questions</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "confidence-scoring" && (
              <section id="confidence-scoring" data-testid="section-confidence-scoring">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Gauge className="h-6 w-6 text-primary" />
                  Confidence Scoring
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">6-Factor Weighted Scoring Model</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Every AI-generated quote receives a confidence score from 0 to 100, calculated from six 
                      weighted factors. This score determines whether the quote can be auto-sent, needs human review, 
                      or requires manual intervention.
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Factor</th>
                            <th className="pb-2 font-semibold text-gray-300">Weight</th>
                            <th className="pb-2 font-semibold text-gray-300">Range</th>
                            <th className="pb-2 font-semibold text-gray-300">What It Measures</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3 text-white font-medium">Intake Completeness</td>
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">25%</span></td>
                            <td className="py-3 text-gray-400">0-25</td>
                            <td className="py-3 text-gray-400">How completely the customer answered required intake questions</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3 text-white font-medium">Pricing Rule Coverage</td>
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">20%</span></td>
                            <td className="py-3 text-gray-400">0-20</td>
                            <td className="py-3 text-gray-400">Whether applicable pricing rules fired correctly</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3 text-white font-medium">Structure Predictability</td>
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">15%</span></td>
                            <td className="py-3 text-gray-400">0-15</td>
                            <td className="py-3 text-gray-400">How predictable the pricing is based on structure type (S1-S8)</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3 text-white font-medium">Variance</td>
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">15%</span></td>
                            <td className="py-3 text-gray-400">0-15</td>
                            <td className="py-3 text-gray-400">Price uncertainty — penalizes inferred labour, unknown parts, range pricing, fallback pricing</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3 text-white font-medium">History</td>
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">15%</span></td>
                            <td className="py-3 text-gray-400">0-15</td>
                            <td className="py-3 text-gray-400">Past quote accuracy for same structure type over last 90 days</td>
                          </tr>
                          <tr>
                            <td className="py-3 text-white font-medium">Clarity</td>
                            <td className="py-3"><span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">10%</span></td>
                            <td className="py-3 text-gray-400">0-10</td>
                            <td className="py-3 text-gray-400">Customer transcript clarity — penalizes vague descriptions, contradictions, uncertainty phrases</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-4">
                      <h4 className="font-semibold text-blue-400 mb-2">Total: 100 Points Maximum</h4>
                      <p className="text-sm text-blue-300/80">
                        The sum of all six factors produces a score from 0 to 100 that feeds into the Auto-Decision Gate.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <h4 className="font-semibold text-yellow-400 mb-2">Variance ≠ Clarity</h4>
                        <p className="text-sm text-yellow-300/80">
                          Variance measures PRICE UNCERTAINTY, not transcript clarity. These are separate factors. 
                          Variance penalizes inferred labour hours, unknown parts, range pricing, and fallback pricing. 
                          Clarity evaluates how well the customer described the job.
                        </p>
                      </div>

                      <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                        <h4 className="font-semibold text-purple-400 mb-2">History Cold-Start Protection</h4>
                        <p className="text-sm text-purple-300/80">
                          If fewer than 10 samples exist for the agency's structure type in the last 90 days, 
                          a conservative default of 7/15 is used. This prevents overfitting to limited data 
                          and handles new services gracefully.
                        </p>
                      </div>

                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <h4 className="font-semibold text-green-400 mb-2">AI-Powered Clarity Analysis</h4>
                        <p className="text-sm text-green-300/80">
                          Clarity is analyzed by AI from the call transcript, evaluating problem description quality, 
                          specific details provided, contradictions detected, and uncertainty phrases used by the customer.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "auto-decision" && (
              <section id="auto-decision" data-testid="section-auto-decision">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Auto-Decision Gate
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Decision Tiers</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-6">
                      The Auto-Decision Gate maps the confidence score to one of four tiers, determining 
                      how the quote is handled after AI generation.
                    </p>

                    <div className="space-y-4 mb-6">
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center font-bold text-sm shrink-0">A</div>
                        <div className="flex-1 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-green-400">Auto</span>
                            <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs font-semibold">Score ≥ 85</span>
                            <span className="text-xs text-gray-400">(full auto mode only)</span>
                          </div>
                          <p className="text-sm text-green-300/80">Quote created and sent automatically to the customer. No human intervention.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">B</div>
                        <div className="flex-1 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-blue-400">Assisted</span>
                            <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-xs font-semibold">Score 70-84</span>
                          </div>
                          <p className="text-sm text-blue-300/80">Quote created, human reviews and approves with one-click send.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold text-sm shrink-0">C</div>
                        <div className="flex-1 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-yellow-400">Draft + Notify</span>
                            <span className="bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded text-xs font-semibold">Score 50-69</span>
                          </div>
                          <p className="text-sm text-yellow-300/80">Quote saved as draft, team notified for review before sending.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-sm shrink-0">D</div>
                        <div className="flex-1 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-red-400">Pending Review</span>
                            <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded text-xs font-semibold">Score &lt; 50</span>
                          </div>
                          <p className="text-sm text-red-300/80">Quote flagged for manual review. Cannot be sent until reviewed and approved.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Hard Overrides</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      These conditions override the confidence score and force the decision to a lower tier, 
                      regardless of how high the score is.
                    </p>

                    <div className="space-y-3">
                      <div className="p-3 bg-gray-800 rounded-lg border-l-4 border-red-500">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-red-400">S4 / S6 Structure →</span> Always <code className="bg-gray-700 px-1 rounded">pending_review</code>. 
                          Measure First and Project Milestone structures cannot be auto-sent.
                        </p>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg border-l-4 border-purple-500">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-purple-400">S8 Fixed Appointment →</span> Bypasses the quote pipeline entirely (early exit). 
                          Goes directly to appointment + invoice.
                        </p>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg border-l-4 border-orange-500">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-orange-400">manualReviewRequired flag →</span> Set by the pricing engine. 
                          Forces <code className="bg-gray-700 px-1 rounded">pending_review</code>.
                        </p>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg border-l-4 border-yellow-500">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-yellow-400">Amount exceeds maxAutoSendAmountCents →</span> Decision capped at <code className="bg-gray-700 px-1 rounded">assisted</code>. 
                          Cannot auto-send high-value quotes.
                        </p>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg border-l-4 border-blue-500">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-blue-400">Missing customer address or service type →</span> Score capped to 40 (results in <code className="bg-gray-700 px-1 rounded">pending_review</code>).
                        </p>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg border-l-4 border-red-500">
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold text-red-400">quoteType === 'pending_review' →</span> Forces <code className="bg-gray-700 px-1 rounded">pending_review</code>. 
                          This type always requires human review.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Agency Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      These settings control the auto-decision behavior at the agency level:
                    </p>
                    <CodeBlock
                      code={`autoQuoteEnabled: boolean     // Master toggle for quote automation
autoQuoteMode: 'assisted' | 'full'  // Automation level
autoSendMinScore: number    // Threshold for auto-send (default: 85)
maxAutoSendAmountCents: number // Maximum amount for auto-send`}
                      language="typescript"
                      section="auto-decision-settings"
                    />
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "payment-policies" && (
              <section id="payment-policies" data-testid="section-payment-policies">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Payment Modes
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">How Payment Mode Works</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Payment mode determines when customers pay and how appointments get confirmed. 
                      The system determines the payment mode <strong className="text-white">automatically</strong> based on your Deposit Rules Matrix — 
                      there is no manual dropdown to set it per-quote.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg mb-6">
                      <h4 className="font-semibold text-primary mb-2">Single Source of Truth</h4>
                      <p className="text-sm text-gray-300">
                        Go to <strong className="text-white">Dashboard → Automation Engine → Deposit Rules</strong> to configure when deposits apply. 
                        The system reads those rules when a quote is accepted and automatically assigns the correct payment mode.
                      </p>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Payment Modes Reference</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Mode</th>
                            <th className="pb-2 font-semibold text-gray-300">When It Applies</th>
                            <th className="pb-2 font-semibold text-gray-300">Booking Confirmation</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">standard</span>
                            </td>
                            <td className="py-3 text-gray-400">No Deposit Rules match — payment after job completion</td>
                            <td className="py-3 text-green-400">Immediate on quote acceptance</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-semibold">deposit</span>
                            </td>
                            <td className="py-3 text-gray-400">A Deposit Rules bracket matches — partial payment required upfront</td>
                            <td className="py-3 text-yellow-400">After deposit payment received</td>
                          </tr>
                          <tr>
                            <td className="py-3">
                              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">pay_before</span>
                            </td>
                            <td className="py-3 text-gray-400">100% deposit bracket matches — full payment required upfront</td>
                            <td className="py-3 text-yellow-400">After full payment received</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">How Deposit Rules Determine Mode</h4>
                    <p className="text-gray-400 mb-4">
                      When a customer accepts a quote, the system checks your Deposit Rules from top to bottom. 
                      The first bracket that matches the job type, customer type, and quote value sets the deposit percentage. 
                      If no bracket matches, the quote uses the standard (pay-after) mode.
                    </p>

                    <div className="flex items-center justify-center gap-2 flex-wrap py-6 bg-gray-800 rounded-lg mb-6">
                      <div className="bg-gray-700 px-3 py-2 rounded text-sm">Quote Accepted</div>
                      <span className="text-primary">→</span>
                      <div className="bg-gray-700 px-3 py-2 rounded text-sm">Check Deposit Rules</div>
                      <span className="text-primary">→</span>
                      <div className="bg-purple-500/20 text-purple-400 px-3 py-2 rounded border border-purple-500/30 text-sm">Match found → deposit %</div>
                      <span className="text-primary">→</span>
                      <div className="bg-green-500/20 text-green-400 px-3 py-2 rounded border border-green-500/30 text-sm">Deposit Invoice Issued</div>
                    </div>

                    <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                      <h4 className="font-semibold text-purple-400 mb-2">Business Tip</h4>
                      <p className="text-sm text-purple-300/80">
                        Deposits reduce no-shows and protect your business from last-minute cancellations. 
                        A 25% deposit bracket for jobs over $500 is a common starting point for trade businesses. 
                        Configure your brackets in <strong>Automation Engine → Deposit Rules</strong>.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "public-quote-access" && (
              <section id="public-quote-access" data-testid="section-public-quote-access">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary" />
                  Public Quote Access
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Customer Quote Links</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Customers receive a unique, secure link to view and accept their quotes. 
                      These links use token-based authentication and don't require customer login.
                    </p>

                    <h4 className="font-semibold text-white mb-3">Link Format</h4>
                    <CodeBlock
                      code={`https://yourdomain.com/q/{quoteId}?token=qt_abc123xyz789...`}
                      language="text"
                      section="quote-link"
                    />

                    <h4 className="font-semibold text-white mt-6 mb-3">Security Features</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Feature</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">Unique Token</td>
                            <td className="py-2 text-gray-400">Each quote has a cryptographically secure, unique token</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">Rate Limiting</td>
                            <td className="py-2 text-gray-400">50 requests/minute per IP, 20 actions/day per token</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">PII Protection</td>
                            <td className="py-2 text-gray-400">Customer email/phone/address excluded from public responses</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">Expiration Check</td>
                            <td className="py-2 text-gray-400">Expired quotes cannot be accepted (400 error returned)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Customer Actions</h4>
                    <p className="text-gray-400 mb-4">From the public quote page, customers can:</p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2 mb-6">
                      <li>View quote details including line items, totals, and payment terms</li>
                      <li>See the expiration date and time remaining</li>
                      <li>Accept the quote (triggers deposit invoice if applicable)</li>
                      <li>Decline the quote with optional reason</li>
                      <li>Contact you with questions</li>
                    </ul>

                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <h4 className="font-semibold text-yellow-400 mb-2">Expiration Behavior</h4>
                        <p className="text-sm text-yellow-300/80">
                          When a quote expires, the customer can still view it but cannot accept or decline. 
                          The page will show "This quote has expired" with instructions to contact you for a new quote.
                        </p>
                      </div>

                      <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                        <h4 className="font-semibold text-orange-400 mb-2">Pending Review Quotes</h4>
                        <p className="text-sm text-orange-300/80">
                          Quotes with <code className="bg-gray-800 px-1 rounded">pending_review</code> status or type 
                          cannot be accepted directly. Customers will see a message explaining that the quote 
                          requires manual review. You must convert these to <code className="bg-gray-800 px-1 rounded">fixed</code> or 
                          <code className="bg-gray-800 px-1 rounded">estimate</code> before customers can accept.
                        </p>
                      </div>

                      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <h4 className="font-semibold text-red-400 mb-2">Invalid or Missing Token</h4>
                        <p className="text-sm text-red-300/80">
                          If a customer accesses the quote link without a valid token, they'll see an 
                          "Invalid Link" message. The token must be provided in the URL query parameter 
                          and match the quote's stored token for access.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {(activeSection === "invoices" || activeSection === "invoice-overview") && (
              <section id="invoice-overview" data-testid="section-invoice-overview">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Invoice System
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      The Callacy Invoice System supports the complete billing lifecycle for trade businesses. 
                      It distinguishes between deposit invoices (pre-job) and final invoices (post-job), 
                      with automatic deposit credit handling.
                    </p>

                    <h4 className="font-semibold text-white mt-6 mb-3">Invoice Types</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Type</th>
                            <th className="pb-2 font-semibold text-gray-300">When Created</th>
                            <th className="pb-2 font-semibold text-gray-300">Purpose</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-semibold">deposit</span>
                            </td>
                            <td className="py-3 text-gray-400">Automatically on quote acceptance (if deposit policy)</td>
                            <td className="py-3 text-gray-400">Collect deposit to confirm booking</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">final</span>
                            </td>
                            <td className="py-3 text-gray-400">Manually after job completion</td>
                            <td className="py-3 text-gray-400">Bill for remaining balance</td>
                          </tr>
                          <tr>
                            <td className="py-3">
                              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">standard</span>
                            </td>
                            <td className="py-3 text-gray-400">For appointments mode (S8)</td>
                            <td className="py-3 text-gray-400">Direct billing for fixed-price appointments</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Invoice Numbering</h4>
                    <p className="text-gray-400 mb-4">
                      All invoices use a consistent, agency-scoped numbering format:
                    </p>
                    <CodeBlock
                      code={`CINV-2026-00001  (Year-Sequence, zero-padded to 5 digits)`}
                      language="text"
                      section="invoice-number"
                    />

                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <h4 className="font-semibold text-blue-400 mb-2">Important: Quote Acceptance ≠ Final Price</h4>
                      <p className="text-sm text-blue-300/80">
                        When a customer accepts a quote, they are accepting the <strong>estimate</strong>, 
                        not committing to the exact final price. Final invoices are always created manually 
                        after the job is complete, reflecting the actual work performed.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "invoice-types" && (
              <section id="invoice-types" data-testid="section-invoice-types">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Invoice Types & Numbering
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Invoice Types</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      The system supports three invoice types, each serving a different purpose in the payment lifecycle.
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Type</th>
                            <th className="pb-2 font-semibold text-gray-300">Created</th>
                            <th className="pb-2 font-semibold text-gray-300">Purpose</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-semibold">deposit</span>
                            </td>
                            <td className="py-3 text-gray-400">Automatically on quote acceptance (if deposit policy)</td>
                            <td className="py-3 text-gray-400">Collect deposit to confirm booking</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">final</span>
                            </td>
                            <td className="py-3 text-gray-400">Manually after job completion</td>
                            <td className="py-3 text-gray-400">Bill for remaining balance</td>
                          </tr>
                          <tr>
                            <td className="py-3">
                              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">standard</span>
                            </td>
                            <td className="py-3 text-gray-400">For appointments mode (S8)</td>
                            <td className="py-3 text-gray-400">Direct billing for fixed-price appointments</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Invoice Numbering</h4>
                    <p className="text-gray-400 mb-4">
                      All invoices use a consistent, agency-scoped numbering format with an auto-incrementing 
                      counter per agency. The format ensures unique, sequential numbering across all invoice types.
                    </p>

                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <h4 className="font-semibold text-blue-400 mb-2">Numbering Format</h4>
                      <p className="text-sm text-blue-300/80">
                        Invoice numbers are scoped per agency with a sequential counter. Each agency maintains 
                        its own counter, ensuring clean, predictable numbering for their customers.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "deposit-invoices" && (
              <section id="deposit-invoices" data-testid="section-deposit-invoices">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Deposit Invoices
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Pre-Job Payment Collection</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Deposit invoices are automatically created when a customer accepts a quote 
                      and your <strong className="text-white">Deposit Rules Matrix</strong> has a matching bracket for that job type, customer, and quote value.
                    </p>

                    <h4 className="font-semibold text-white mt-6 mb-3">Automatic Creation Trigger</h4>
                    <div className="flex items-center justify-center gap-2 flex-wrap py-6 bg-gray-800 rounded-lg mb-6">
                      <div className="bg-gray-700 px-3 py-2 rounded text-sm">Quote Accepted</div>
                      <span className="text-primary">→</span>
                      <div className="bg-purple-500/20 text-purple-400 px-3 py-2 rounded border border-purple-500/30 text-sm">Deposit Rules Match</div>
                      <span className="text-primary">→</span>
                      <div className="bg-green-500/20 text-green-400 px-3 py-2 rounded border border-green-500/30 text-sm">Deposit Invoice Created</div>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">
                      The deposit percentage comes from the <strong className="text-white">Deposit Rules Matrix</strong> (Automation Engine → Deposit Rules). 
                      If no rules match, a standard invoice is issued instead.
                    </p>

                    <h4 className="font-semibold text-white mb-3">Deposit Invoice Contents</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Field</th>
                            <th className="pb-2 font-semibold text-gray-300">Value</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">invoiceType</td>
                            <td className="py-2 text-gray-400">"deposit"</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">quoteId</td>
                            <td className="py-2 text-gray-400">Links back to the accepted quote</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">totalAmount</td>
                            <td className="py-2 text-gray-400">Calculated from quote total × deposit percentage</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">taxAmount</td>
                            <td className="py-2 text-gray-400">$0 (deposits are prepayments, not revenue)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-6">
                      <h4 className="font-semibold text-yellow-400 mb-2">Tax Handling for Deposits</h4>
                      <p className="text-sm text-yellow-300/80">
                        Deposit invoices have <code className="bg-gray-800 px-1 rounded">taxAmount = 0</code> because 
                        deposits are prepayments, not revenue. Tax is calculated only on the final invoice 
                        when services are actually delivered. This follows standard accounting practices.
                      </p>
                    </div>

                    <h4 className="font-semibold text-white mt-6 mb-3">Automatic Delivery</h4>
                    <p className="text-gray-400 mb-4">
                      When a deposit invoice is created with <code className="bg-gray-800 px-1 rounded">status='sent'</code>, 
                      the system automatically delivers it to the customer via SMS. The message includes 
                      the invoice number, amount due, and a secure payment link.
                    </p>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Mode</th>
                            <th className="pb-2 font-semibold text-gray-300">Behavior</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">auto (default)</span></td>
                            <td className="py-2 text-gray-400">Invoice automatically sent to customer via SMS</td>
                          </tr>
                          <tr>
                            <td className="py-2"><span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs font-semibold">manual</span></td>
                            <td className="py-2 text-gray-400">Invoice created but not auto-delivered, allowing manual review first</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-6">
                      <h4 className="font-semibold text-blue-400 mb-2">Delivery Failure Handling</h4>
                      <p className="text-sm text-blue-300/80">
                        Delivery failure does NOT block invoice creation — the invoice is still created even if 
                        SMS delivery fails. The agency setting <code className="bg-gray-800 px-1 rounded">depositInvoiceDeliveryMode</code> controls this behavior.
                      </p>
                    </div>

                    <h4 className="font-semibold text-white mt-6 mb-3">Pay-Before (Trades) Flow</h4>
                    <p className="text-gray-400 mb-4">
                      For trade businesses using pay-before policies, the flow differs from deposit-based quotes:
                    </p>
                    <div className="space-y-4 mb-6">
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <div>
                          <h5 className="font-semibold text-white">Appointment Created</h5>
                          <p className="text-gray-400">Appointment created with <code className="bg-gray-800 px-1 rounded">pending_payment</code> status.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <div>
                          <h5 className="font-semibold text-white">PREPAYMENT Invoice Created</h5>
                          <p className="text-gray-400">Business creates a PREPAYMENT invoice manually (not auto-generated like deposits).</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <div>
                          <h5 className="font-semibold text-white">Customer Pays</h5>
                          <p className="text-gray-400">Customer pays to confirm booking. Appointment status updates to confirmed.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                        <div>
                          <h5 className="font-semibold text-white">Final Invoice Post-Job</h5>
                          <p className="text-gray-400">Final invoice created manually post-job, credits any prepayments already received.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "final-invoices" && (
              <section id="final-invoices" data-testid="section-final-invoices">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Final Invoices
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Post-Job Billing</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Final invoices are created manually after a job is completed. They reflect the actual 
                      work performed and automatically credit any deposits already paid.
                    </p>

                    <h4 className="font-semibold text-white mt-6 mb-3">Deposit Credit Application</h4>
                    <p className="text-gray-400 mb-4">
                      When creating a final invoice for a quote with a paid deposit, the deposit is automatically 
                      applied as a negative line item:
                    </p>
                    <CodeBlock
                      code={`Line Items:
  Kitchen tap replacement         $180.00
  Parts and materials              $45.00
  GST (10%)                        $22.50
  ─────────────────────────────────────────
  Subtotal                        $247.50
  
  Deposit Applied (CINV-2026-00045)   -$60.00
  ─────────────────────────────────────────
  Amount Due                      $187.50`}
                      language="text"
                      section="deposit-credit"
                    />

                    <h4 className="font-semibold text-white mt-6 mb-3">Final Invoice Fields</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Field</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">invoiceType</td>
                            <td className="py-2 text-gray-400">"final"</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">totalAmount</td>
                            <td className="py-2 text-gray-400">Full job cost including tax</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">depositCreditApplied</td>
                            <td className="py-2 text-gray-400">Total deposit credits applied (in cents)</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">amountDue</td>
                            <td className="py-2 text-gray-400">totalAmount - depositCreditApplied</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Deposit Credit Line Items</h4>
                      <p className="text-sm text-green-300/80">
                        Deposit credits are added as non-taxable line items with <code className="bg-gray-800 px-1 rounded">taxRate = 0</code>. 
                        This ensures tax calculations remain accurate—you don't pay tax on money already collected.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "public-invoice-access" && (
              <section id="public-invoice-access" data-testid="section-public-invoice-access">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Public Invoice Access & Payments
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Customer Invoice Links</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      Customers can view and pay invoices through secure public links. These links 
                      use the same token-based authentication as quote links and integrate with 
                      Stripe for secure payment processing.
                    </p>

                    <h4 className="font-semibold text-white mb-3">Link Format</h4>
                    <CodeBlock
                      code={`https://yourdomain.com/i/{invoiceId}?token=qt_abc123xyz789...`}
                      language="text"
                      section="invoice-link"
                    />

                    <h4 className="font-semibold text-white mt-6 mb-3">Payment Flow</h4>
                    <div className="space-y-4 mb-6">
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <div>
                          <h5 className="font-semibold text-white">Customer Opens Link</h5>
                          <p className="text-gray-400">Customer receives invoice link via email/SMS and clicks to view.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <div>
                          <h5 className="font-semibold text-white">View Invoice Details</h5>
                          <p className="text-gray-400">Customer sees line items, totals, due date, and payment history.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <div>
                          <h5 className="font-semibold text-white">Pay via Stripe Checkout</h5>
                          <p className="text-gray-400">Customer clicks "Pay Now" and is redirected to Stripe's hosted checkout page.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                        <div>
                          <h5 className="font-semibold text-white">Payment Confirmation</h5>
                          <p className="text-gray-400">After payment, customer is redirected back and sees payment confirmation.</p>
                        </div>
                      </div>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Invoice States</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Status</th>
                            <th className="pb-2 font-semibold text-gray-300">Customer View</th>
                            <th className="pb-2 font-semibold text-gray-300">Can Pay?</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-blue-400">sent</td>
                            <td className="py-2 text-gray-400">Invoice details with Pay Now button</td>
                            <td className="py-2 text-green-400">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-purple-400">viewed</td>
                            <td className="py-2 text-gray-400">Same as sent</td>
                            <td className="py-2 text-green-400">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-yellow-400">overdue</td>
                            <td className="py-2 text-gray-400">Shows overdue warning with Pay Now button</td>
                            <td className="py-2 text-green-400">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-green-400">paid</td>
                            <td className="py-2 text-gray-400">Payment confirmation with receipt details</td>
                            <td className="py-2 text-gray-400">No (completed)</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-red-400">void</td>
                            <td className="py-2 text-gray-400">Shows invoice has been cancelled</td>
                            <td className="py-2 text-gray-400">No</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Security Features</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Feature</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">Token Validation</td>
                            <td className="py-2 text-gray-400">Uses parent quote's viewToken for authentication</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">Rate Limiting</td>
                            <td className="py-2 text-gray-400">10 requests/minute per IP for payment actions</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">Stripe Checkout</td>
                            <td className="py-2 text-gray-400">Payments processed on Stripe's secure hosted page</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">Webhook Idempotency</td>
                            <td className="py-2 text-gray-400">Duplicate payment webhooks are safely ignored</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <h4 className="font-semibold text-blue-400 mb-2">Automatic Confirmation</h4>
                        <p className="text-sm text-blue-300/80">
                          When a deposit invoice is paid, the associated appointment is automatically 
                          confirmed. This happens via Stripe webhook processing, ensuring reliable 
                          status updates even if the customer closes their browser.
                        </p>
                      </div>

                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <h4 className="font-semibold text-green-400 mb-2">Payment Success Handling</h4>
                        <p className="text-sm text-green-300/80">
                          After successful Stripe Checkout, customers are redirected back to the invoice 
                          page with <code className="bg-gray-800 px-1 rounded">?payment=success</code>. The page 
                          displays a confirmation message while the webhook updates payment status.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "booking-guard" && (
              <section id="booking-guard" data-testid="section-booking-guard">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Booking Guard
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Automatic Booking Confirmation</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      The Booking Guard automatically manages appointment status based on payment mode 
                      and payment receipt. Payment mode is determined by your Deposit Rules Matrix — there is no manual setting per quote.
                    </p>

                    <h4 className="font-semibold text-white mt-6 mb-3">Confirmation Rules by Payment Mode</h4>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Payment Mode</th>
                            <th className="pb-2 font-semibold text-gray-300">Initial Status</th>
                            <th className="pb-2 font-semibold text-gray-300">Confirmation Trigger</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">standard</span>
                              <span className="text-gray-500 text-xs ml-1">(no deposit rule matched)</span>
                            </td>
                            <td className="py-3 text-green-400">confirmed</td>
                            <td className="py-3 text-gray-400">Immediate on quote acceptance</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-3">
                              <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-semibold">deposit</span>
                              <span className="text-gray-500 text-xs ml-1">(deposit rule matched)</span>
                            </td>
                            <td className="py-3 text-yellow-400">pending_payment</td>
                            <td className="py-3 text-gray-400">When total paid deposits ≥ required threshold</td>
                          </tr>
                          <tr>
                            <td className="py-3">
                              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">pay_before</span>
                              <span className="text-gray-500 text-xs ml-1">(100% deposit rule)</span>
                            </td>
                            <td className="py-3 text-yellow-400">pending_payment</td>
                            <td className="py-3 text-gray-400">When full payment received</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h4 className="font-semibold text-white mb-3">Deposit Threshold Calculation</h4>
                    <p className="text-gray-400 mb-4">
                      For the <code className="bg-gray-800 px-1 rounded">deposit</code> mode, the booking guard triggers when:
                    </p>
                    <CodeBlock
                      code={`sum(paid deposits) >= quote.totalAmount × (quote.depositPercentage / 100)`}
                      language="text"
                      section="deposit-threshold"
                    />

                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <h4 className="font-semibold text-blue-400 mb-2">Multiple Deposits Supported</h4>
                      <p className="text-sm text-blue-300/80">
                        The system supports partial and multiple deposits. The threshold check uses the <strong>sum of all paid deposits</strong>, 
                        not just a single payment. This allows flexibility for customers paying in installments.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "locked-rules" && (
              <section id="locked-rules" data-testid="section-locked-rules">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Receipt className="h-6 w-6 text-primary" />
                  Locked Business Rules
                </h2>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Production-Safe Rules Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4">
                      The following business rules are locked to ensure consistent, reliable operation. 
                      These cannot be overridden and are designed to protect data integrity.
                    </p>

                    <div className="space-y-4">
                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-blue-500">
                        <h5 className="font-semibold text-white mb-2">Quote Expiration</h5>
                        <p className="text-sm text-gray-400">
                          Expiration is computed from <code className="bg-gray-700 px-1 rounded">validUntil</code>, never stored as status. 
                          This preserves audit trail and prevents race conditions.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-green-500">
                        <h5 className="font-semibold text-white mb-2">Deposit Tax Handling</h5>
                        <p className="text-sm text-gray-400">
                          Deposits have <code className="bg-gray-700 px-1 rounded">taxAmount = 0</code>. Tax is only calculated on final invoices. 
                          Deposit credits are non-taxable line items.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-purple-500">
                        <h5 className="font-semibold text-white mb-2">Quote → Appointment Linkage</h5>
                        <p className="text-sm text-gray-400">
                          Appointments are created/updated only at quote acceptance. 
                          Both records are bidirectionally linked via <code className="bg-gray-700 px-1 rounded">quoteId</code> and <code className="bg-gray-700 px-1 rounded">appointmentId</code>.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-yellow-500">
                        <h5 className="font-semibold text-white mb-2">Invoice Numbering</h5>
                        <p className="text-sm text-gray-400">
                          Format: <code className="bg-gray-700 px-1 rounded">CINV-YEAR-SEQUENCE</code>. Agency-scoped with annual reset. 
                          Zero-padded to 5 digits (supports 99,999 invoices/year/agency).
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-orange-500">
                        <h5 className="font-semibold text-white mb-2">Booking Guard Threshold</h5>
                        <p className="text-sm text-gray-400">
                          Triggers on <code className="bg-gray-700 px-1 rounded">sum(paid deposits) ≥ required threshold</code>, 
                          not on any single payment. Supports partial/multiple deposits.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-red-500">
                        <h5 className="font-semibold text-white mb-2">Final Invoice Creation</h5>
                        <p className="text-sm text-gray-400">
                          Final invoices are <strong>never</strong> auto-created. Must be manually created after job completion 
                          to reflect actual work performed.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-cyan-500">
                        <h5 className="font-semibold text-white mb-2">Payment Idempotency</h5>
                        <p className="text-sm text-gray-400">
                          Public payment endpoints reuse existing pending Stripe checkout sessions to prevent duplicate charges when customers click 'Pay Now' multiple times.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-purple-500">
                        <h5 className="font-semibold text-white mb-2">S8 Atomic Booking</h5>
                        <p className="text-sm text-gray-400">
                          For fixed appointments (S8), slot reservation and invoice creation are handled atomically. The system holds the slot while payment is pending, and releases it if payment is not completed within the hold window.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-green-500">
                        <h5 className="font-semibold text-white mb-2">History Factor Cold-Start</h5>
                        <p className="text-sm text-gray-400">
                          When fewer than 10 AI-generated quote samples exist for an agency's structure type in the last 90 
                          days, the history confidence factor defaults to 7/15 (conservative protection against overfitting).
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-yellow-500">
                        <h5 className="font-semibold text-white mb-2">Deposit Auto-Delivery</h5>
                        <p className="text-sm text-gray-400">
                          Deposit invoices created with <code className="bg-gray-700 px-1 rounded">status='sent'</code> are automatically 
                          delivered via SMS unless the agency setting <code className="bg-gray-700 px-1 rounded">depositInvoiceDeliveryMode</code> is set to 'manual'.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-orange-500">
                        <h5 className="font-semibold text-white mb-2">Business Model Lock</h5>
                        <p className="text-sm text-gray-400">
                          Once an agency creates their first service, the business model is locked (trades OR appointments). 
                          The <code className="bg-gray-700 px-1 rounded">businessModelLockedAt</code> timestamp prevents cross-model service creation.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border-l-4 border-blue-500">
                        <h5 className="font-semibold text-white mb-2">AI Disclosure Policy</h5>
                        <p className="text-sm text-gray-400">
                          AI agents do not volunteer that they are AI. If asked directly, they answer honestly. 
                          Agents use natural conversational tone without robotic phrases.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "rate-limits" && (
              <section id="rate-limits" data-testid="section-rate-limits" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">API Rate Limits — Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">Callacy API enforces per-key rate limits. Default: 1,000 requests/hour. Rate limit headers are included in every API response.</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Gauge className="h-5 w-5 text-primary" />
                      Rate Limit Tiers
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300">
                    <p className="mb-4 text-gray-400">
                      Rate limits apply per API key and are reset on a rolling hourly window. Limits scale with your plan. All plans share the same endpoint coverage — only the request ceiling differs.
                    </p>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Plan</th>
                            <th className="pb-2 font-semibold text-gray-300">Requests / hour</th>
                            <th className="pb-2 font-semibold text-gray-300">Concurrent calls</th>
                            <th className="pb-2 font-semibold text-gray-300">Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["Starter", "1,000", "2", "Default for new accounts"],
                            ["Professional", "5,000", "5", "Suitable for most production deployments"],
                            ["Enterprise", "Custom", "Custom", "Contact support for dedicated limits"],
                          ].map(([plan, reqs, calls, notes]) => (
                            <tr key={plan} className="border-b border-gray-700/50 last:border-0">
                              <td className="py-3 text-primary font-medium">{plan}</td>
                              <td className="py-3 text-white font-mono">{reqs}</td>
                              <td className="py-3 text-white font-mono">{calls}</td>
                              <td className="py-3 text-gray-400">{notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <h2 className="font-semibold text-white mb-3">Rate Limit Headers</h2>
                    <div className="bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left border-b border-gray-700">
                            <th className="pb-2 font-semibold text-gray-300">Header</th>
                            <th className="pb-2 font-semibold text-gray-300">Description</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">X-RateLimit-Limit</td>
                            <td className="py-2 text-gray-400">Maximum requests allowed per hour</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-primary">X-RateLimit-Remaining</td>
                            <td className="py-2 text-gray-400">Requests remaining in current window</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-primary">X-RateLimit-Reset</td>
                            <td className="py-2 text-gray-400">Seconds until the rate limit resets</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h2 className="font-semibold text-white mb-3">Handling 429 Responses</h2>
                    <p className="text-gray-400 text-sm mb-3">When you exceed your rate limit, the API returns HTTP 429 with the following body:</p>
                    <CodeBlock
                      code={`{
  "error": {
    "code": "rate_limit_exceeded",
    "message": "Rate limit exceeded. Try again in 3600 seconds"
  }
}`}
                      language="json"
                      section="rate-limit-error"
                    />

                    <h2 className="font-semibold text-white mt-6 mb-3">Best Practices</h2>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li>Implement exponential backoff when receiving 429 responses — start at 1 second, double each retry, cap at 30 seconds</li>
                      <li>Cache GET responses (agents list, call list) for at least 5 seconds to reduce unnecessary API calls</li>
                      <li>Use webhooks instead of polling for real-time call updates — webhooks are push-based and do not consume your rate limit quota</li>
                      <li>Monitor <code className="bg-gray-800 px-1 rounded text-primary font-mono text-xs">X-RateLimit-Remaining</code> on every response and slow down when it drops below 10% of your limit</li>
                      <li>Contact support to request higher rate limits for production deployments — Enterprise plans have custom ceilings</li>
                    </ul>

                    <h2 className="font-semibold text-white mt-6 mb-3">Retry Handler Example</h2>
                    <Tabs defaultValue="javascript" className="w-full">
                      <TabsList className="bg-gray-800">
                        <TabsTrigger value="javascript" className="data-[state=active]:bg-gray-700" data-testid="tab-rate-limit-javascript">JavaScript</TabsTrigger>
                        <TabsTrigger value="python" className="data-[state=active]:bg-gray-700" data-testid="tab-rate-limit-python">Python</TabsTrigger>
                      </TabsList>
                      <TabsContent value="javascript" className="mt-3">
                        <CodeBlock
                          code={`async function apiRequest(url, options, retries = 3) {
  for (let i = 0; i < retries; i++) {
    const response = await fetch(url, options);
    
    if (response.status === 429) {
      const resetTime = parseInt(response.headers.get('X-RateLimit-Reset') || '60');
      console.log(\`Rate limited. Retrying in \${resetTime}s...\`);
      await new Promise(resolve => setTimeout(resolve, resetTime * 1000));
      continue;
    }
    
    return response;
  }
  throw new Error('Max retries exceeded');
}`}
                          language="javascript"
                          section="rate-limit-handler"
                        />
                      </TabsContent>
                      <TabsContent value="python" className="mt-3">
                        <CodeBlock
                          code={`import time
import requests

def api_request(url, headers, retries=3):
    for i in range(retries):
        response = requests.get(url, headers=headers)
        
        if response.status_code == 429:
            reset_time = int(response.headers.get('X-RateLimit-Reset', 60))
            print(f'Rate limited. Retrying in {reset_time}s...')
            time.sleep(reset_time)
            continue
        
        return response
    
    raise Exception('Max retries exceeded')`}
                          language="python"
                          section="rate-limit-handler"
                        />
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "runtime-instructions" && (
              <section id="runtime-instructions" data-testid="section-runtime-instructions" itemScope itemType="https://schema.org/TechArticle">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" itemProp="headline">AI Agent Runtime Instructions — System Prompt Architecture | Callacy AI</h2>
                  <p className="text-lg text-gray-400" itemProp="description">How Callacy assembles the AI agent's system prompt at call-time: 9-layer priority sequence from base persona through knowledge base, booking verification, tool enforcement, and business context.</p>
                </div>
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Brain className="h-5 w-5 text-primary" />
                      AI Agent Runtime Instructions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-8">

                    <div id="runtime-overview">
                      <h3 className="text-lg font-semibold text-white mb-3">Overview</h3>
                      <p className="mb-4">
                        When a phone call connects, the platform assembles a complete set of runtime instructions that govern the AI agent's behavior during the live conversation. These instructions are constructed dynamically from multiple sources and delivered to the voice AI pipeline as a single system prompt with accompanying tool definitions.
                      </p>
                      <p className="mb-4">
                        The instruction assembly happens in <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded text-sm">CallOrchestrator.startSession()</code> and produces two outputs:
                      </p>
                      <ul className="list-disc list-inside text-gray-400 space-y-2 mb-4">
                        <li><strong className="text-white">System Prompt</strong> &mdash; A concatenated text string containing the agent's persona, behavioral rules, ability instructions, verification rules, knowledge base context, and more</li>
                        <li><strong className="text-white">Tool Definitions</strong> &mdash; A structured array of function schemas the AI can call during the conversation (e.g., book_appointment, check_availability, calculate_quote)</li>
                      </ul>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                        <h4 className="font-semibold text-white mb-2">Assembly Order (Priority Sequence)</h4>
                        <p className="text-sm text-gray-400 mb-3">Instructions placed earlier in the prompt have higher priority. The system deliberately places tool verification rules immediately after the base prompt to prevent hallucinated tool claims.</p>
                        <ol className="list-decimal list-inside text-gray-400 space-y-1 text-sm">
                          <li><strong className="text-gray-200">Base System Prompt</strong> &mdash; Agent persona, role, and custom instructions</li>
                          <li><strong className="text-gray-200">Ability Instructions</strong> &mdash; Booking, quoting, FAQ, lead qualification, support, transfer, emergency</li>
                          <li><strong className="text-gray-200">Booking Verification Rules</strong> &mdash; Mandatory tool-call enforcement for appointments</li>
                          <li><strong className="text-gray-200">Quoting Verification Rules</strong> &mdash; Mandatory tool-call enforcement for quotes and addresses</li>
                          <li><strong className="text-gray-200">Tool Enforcement Protocol</strong> &mdash; Pre-speech execution, tool decision table, and self-check (active when booking or quoting enabled)</li>
                          <li><strong className="text-gray-200">Timezone Safety Protocol</strong> &mdash; Timezone discovery, conversion, and confirmation rules (active when booking enabled)</li>
                          <li><strong className="text-gray-200">Category Schedule Instructions</strong> &mdash; Service/appointment type names (no schedule data)</li>
                          <li><strong className="text-gray-200">Booking Fields Instructions</strong> &mdash; Industry-specific data collection fields</li>
                          <li><strong className="text-gray-200">Current Date/Time Context</strong> &mdash; Real-time date injection for relative date calculation</li>
                          <li><strong className="text-gray-200">Natural Speaking Guidance</strong> &mdash; Voice-optimized behavioral rules</li>
                          <li><strong className="text-gray-200">Business Profile Context</strong> &mdash; Company info, hours, services, contacts</li>
                          <li><strong className="text-gray-200">Receptionist Context</strong> &mdash; AI receptionist mode rules (forwarded calls only)</li>
                          <li><strong className="text-gray-200">Backchannel Instructions</strong> &mdash; Active listening words configuration</li>
                          <li><strong className="text-gray-200">Data Collection Instructions</strong> &mdash; Required fields and email verification protocol</li>
                          <li><strong className="text-gray-200">Function Instructions</strong> &mdash; End call, press digit, silence recovery, early exit, usage minimiser</li>
                          <li><strong className="text-gray-200">Custom Function Instructions</strong> &mdash; User-defined webhook functions</li>
                          <li><strong className="text-gray-200">Knowledge Base Context</strong> &mdash; Retrieved knowledge chunks</li>
                          <li><strong className="text-gray-200">Structured KB Rules</strong> &mdash; KB usage guidance for high-risk topics</li>
                          <li><strong className="text-gray-200">Synced Website Pages</strong> &mdash; Crawled website content as fallback</li>
                          <li><strong className="text-gray-200">Uploaded Documents</strong> &mdash; PDF/file content snippets</li>
                        </ol>
                      </div>
                    </div>

                    <div id="prompt-assembly">
                      <h3 className="text-lg font-semibold text-white mb-3">Prompt Assembly Pipeline</h3>
                      <p className="mb-4">
                        The system prompt is assembled through a pipeline of builder functions, each responsible for a specific domain of instructions. Variable placeholders using <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded text-sm">{"{{variableName}}"}</code> syntax are resolved before assembly, with values sourced from defaults or a dynamic variables webhook.
                      </p>

                      <h4 className="font-semibold text-white mb-3">Dynamic Variable Resolution</h4>
                      <p className="text-gray-400 mb-3 text-sm">
                        Before prompt assembly, the system resolves template variables. Variables are initialized with configured defaults, then optionally overridden by a webhook call at session start:
                      </p>
                      <CodeBlock
                        code={`// Webhook request sent at call start
POST {dynamicVariablesWebhookUrl}
Content-Type: application/json
X-Signature: sha256={hmac_signature}  // Optional HMAC-SHA256

{
  "event": "call.variables",
  "agentId": "agent_123",
  "direction": "inbound",
  "from": "+1234567890",
  "to": "+0987654321",
  "timestamp": "2026-02-13T10:00:00.000Z"
}

// Response merges into variables (webhook values override defaults)
{ "customerName": "John", "accountBalance": "1500.00" }

// Variables replace {{placeholders}} in system prompt and greeting
"Hello {{customerName}}, your balance is {{accountBalance}}"`}
                        language="json"
                        section="dynamic-variables"
                      />

                      <h4 className="font-semibold text-white mt-6 mb-3">Runtime Prompt Patching</h4>
                      <p className="text-gray-400 mb-3 text-sm">
                        When an agent has quoting ability enabled, the system performs runtime patching on stored prompts to fix conflicting instructions. Any prompt text that tells the AI to "create a callback request" or "send a quote" without mentioning the <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded text-sm">calculate_quote</code> tool is automatically replaced with correct tool-usage instructions.
                      </p>
                    </div>

                    <div id="instruction-builders">
                      <h3 className="text-lg font-semibold text-white mb-3">Instruction Builders</h3>
                      <p className="mb-4">
                        Seven builder functions construct domain-specific instruction blocks. Each returns a formatted string that is concatenated into the final system prompt.
                      </p>

                      <div className="space-y-6">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">1. buildAbilityInstructions()</h4>
                          <p className="text-sm text-gray-400 mb-3">Generates instructions based on which abilities are enabled for the agent. Each ability maps to specific behavioral rules and tool usage patterns.</p>
                          <div className="bg-gray-950 rounded-lg p-3 overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="text-left border-b border-gray-700">
                                  <th className="pb-2 font-semibold text-gray-300">Ability</th>
                                  <th className="pb-2 font-semibold text-gray-300">Key Rules</th>
                                </tr>
                              </thead>
                              <tbody className="text-gray-400">
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">bookAppointments</td>
                                  <td className="py-2">Zero schedule knowledge. Must call check_availability before any availability claims. Must call book_appointment to create bookings. Uses exact dates/times requested. Supports reschedule and cancel.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">qualifyLeads</td>
                                  <td className="py-2">Assess fit via needs, timeline, budget, decision-maker status. Collect info naturally before transferring.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">answerFaqs</td>
                                  <td className="py-2">Use knowledge base for common questions. Offer to find out or connect with someone for unknowns.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">provideSupport</td>
                                  <td className="py-2">Troubleshoot patiently, walk through solutions step by step, escalate complex issues.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">transferToHuman</td>
                                  <td className="py-2">Transfer when requested, issue too complex, or customer frustrated. Explain transfer before doing it.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">detectEmergencies</td>
                                  <td className="py-2">Medical emergencies advise calling emergency services. Urgent business matters get immediate human transfer.</td>
                                </tr>
                                <tr>
                                  <td className="py-2 text-primary font-mono">generateQuotes</td>
                                  <td className="py-2">Must call search_address then calculate_quote. Words alone create nothing. System monitors for hallucinated claims.</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">2. buildDataCollectionInstructions()</h4>
                          <p className="text-sm text-gray-400 mb-3">Generates conversational data collection rules for enabled fields (Name, Phone, Email, Address, Job Type, Company). Includes a critical email verification protocol.</p>
                          <CodeBlock
                            code={`EMAIL ADDRESS PROTOCOL (CRITICAL - speech recognition mangles emails):
- Spell back LETTER BY LETTER, including ALL numbers and symbols
- Example: "R-I-Z-W-A dot K-H-A-N zero-zero-one at gmail dot com"
- NEVER drop numbers: "zero zero one" = 001
- NEVER substitute names: heard "rizwa" → do NOT say "Riley"
- If unclear: "Could you spell that out letter by letter?"
- If wrong: ask for COMPLETE email again from scratch
- Common errors: Numbers dropped, B/D confused, M/N confused,
  "dot" ignored, names replaced with similar-sounding ones
- Phonetic alphabet support: "A as in Alpha" → use correct letter`}
                            language="text"
                            section="email-protocol"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">3. buildBookingFieldsInstructions()</h4>
                          <p className="text-sm text-gray-400 mb-3">When appointment booking is enabled with custom booking fields, generates instructions for collecting industry-specific data. Fields are categorized as required or optional, with types and dropdown options specified.</p>
                          <CodeBlock
                            code={`// Booking fields are passed in the custom_data parameter
book_appointment({
  customer_name: "Jane Smith",
  customer_phone: "+1234567890",
  appointment_date: "2026-03-15",
  appointment_time: "14:00",
  custom_data: {
    insurance_type: "Medicare",
    date_of_birth: "1985-03-15",
    reason_for_visit: "Annual checkup"
  }
})`}
                            language="javascript"
                            section="booking-fields"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">4. buildCategoryScheduleInstructions()</h4>
                          <p className="text-sm text-gray-400 mb-3">Lists service/appointment category names only &mdash; deliberately excludes schedule information. This forces the AI to call <code className="text-primary">check_availability</code> rather than "knowing" when services are available.</p>
                          <CodeBlock
                            code={`SERVICES OFFERED:
- General Consultation
- Dental Cleaning
- Emergency Visit

YOU HAVE NO KNOWLEDGE OF WHEN THESE ARE AVAILABLE.
You must call check_availability to find out.`}
                            language="text"
                            section="category-schedule"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">5. buildFunctionInstructions()</h4>
                          <p className="text-sm text-gray-400 mb-3">Generates behavioral rules for predefined agent functions. These are action-oriented instructions that tell the AI when and how to use specific capabilities.</p>
                          <div className="bg-gray-950 rounded-lg p-3 overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="text-left border-b border-gray-700">
                                  <th className="pb-2 font-semibold text-gray-300">Function</th>
                                  <th className="pb-2 font-semibold text-gray-300">Trigger Conditions</th>
                                </tr>
                              </thead>
                              <tbody className="text-gray-400">
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">endCall</td>
                                  <td className="py-2">Farewell phrases, caller says they must go, conversation complete. Must say warm goodbye first.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">pressDigit</td>
                                  <td className="py-2">Navigating IVR menus, caller requests specific number, entering PIN/extension.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">silenceRecovery</td>
                                  <td className="py-2">2+ seconds silence, hesitation ("umm", "uh"), confusion. Restate in simpler language, slow pace, offer examples.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">earlyExit</td>
                                  <td className="py-2">Wrong number, spam/telemarketing, no legitimate need. Acknowledge within 5-10 seconds, end promptly.</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">usageMinimiser</td>
                                  <td className="py-2">Keep responses concise (1-2 sentences for simple questions). During booking, quoting, or verification flows, prioritize clarity over brevity. Avoid repeating info.</td>
                                </tr>
                                <tr>
                                  <td className="py-2 text-primary font-mono">transferCall</td>
                                  <td className="py-2">Customer asks for human, specialized assistance needed, emergency. Explain transfer before doing it.</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">6. buildCustomFunctionInstructions()</h4>
                          <p className="text-sm text-gray-400 mb-3">Generates usage instructions for user-defined webhook functions. Custom functions are API endpoints that the AI can call during the conversation. Each has a name, description, URL, timeout, and parameter schema.</p>
                          <CodeBlock
                            code={`CUSTOM FUNCTIONS (call these when appropriate):
- lookup_order: Check order status by order number
- create_ticket: Create a support ticket

When using custom functions:
- Call the function when the situation matches its description
- Wait for the function result before confirming to the caller
- If a function fails, apologize and offer an alternative`}
                            language="text"
                            section="custom-functions"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">7. buildReceptionistContext()</h4>
                          <p className="text-sm text-gray-400 mb-3">Injected only for forwarded calls. Establishes the AI as a receptionist/virtual assistant rather than the business owner. Includes handoff behavior for when a human joins.</p>
                          <CodeBlock
                            code={`AI RECEPTIONIST CONTEXT:
- Acting as receptionist, NOT business owner
- Call was forwarded because human did not answer
- DO NOT say "the owner missed your call"
- Greeting: "Hi, thanks for calling [Business]. I'm the virtual 
  assistant. How can I help you today?"
- CAN: Ask qualifying questions, book appointments, take messages,
  answer FAQs, capture customer intent
- When human joins: "Good news - someone is available now. 
  I'll connect you."
- Keep a mental summary for smooth handoff`}
                            language="text"
                            section="receptionist-context"
                          />
                        </div>
                      </div>
                    </div>

                    <div id="anti-hallucination-protocols">
                      <h3 className="text-lg font-semibold text-white mb-3">Anti-Hallucination Protocols</h3>
                      <p className="mb-4">
                        The following protocol blocks are injected immediately after verification rules to prevent the AI from generating spoken output that is not grounded in actual tool responses. These apply when booking or quoting abilities are enabled.
                      </p>

                      <div className="space-y-6">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Pre-Speech Tool Execution Protocol</h4>
                          <p className="text-sm text-gray-400 mb-3">Prevents the AI from generating any text before a required tool call completes. Eliminates the pattern where the AI says "let me check" and then fabricates an answer without actually calling the tool.</p>
                          <CodeBlock
                            code={`Before generating ANY spoken output related to availability,
scheduling, rescheduling, cancelling, quoting, or address confirmation:

1. Pause.
2. Decide if a tool call is required.
3. If required → call the tool. Next output MUST be a tool call, not text.
4. Wait for the tool response.
5. THEN speak using only the tool response data.

DO NOT generate any text before the tool responds.
No filler. No acknowledgement. No speculation.

If a tool is required and you speak first, that is a violation.`}
                            language="text"
                            section="pre-speech-protocol"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Tool Decision Table</h4>
                          <p className="text-sm text-gray-400 mb-3">Provides explicit if-then branching logic so the AI does not need to infer when tools are required. Removes ambiguity about tool usage.</p>
                          <CodeBlock
                            code={`If user intent contains:
- A specific date or time → MUST call check_availability
- A relative time ("next week", "tomorrow", "ASAP") → resolve to
  absolute date → MUST call check_availability
- An address-like string → MUST call search_address immediately
- A pricing or quote request → collect details → MUST call
  search_address → MUST call calculate_quote
- A reschedule request → MUST call check_availability for new slot
  → MUST call reschedule_appointment
- A cancellation request → MUST call cancel_appointment

If uncertain whether a tool is needed: ASSUME TOOL IS REQUIRED.`}
                            language="text"
                            section="tool-decision-table"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Self-Check Trigger</h4>
                          <p className="text-sm text-gray-400 mb-3">Forces internal validation before the AI confirms any action to the caller. Acts as a final gate against hallucinated confirmations.</p>
                          <CodeBlock
                            code={`Before confirming any booking, quote, address, or availability:

Ask internally: "Did I call the required tool in this turn
and receive a response?"

If NO → do not speak. Call the tool first.
If YES → use only the data from the tool response.`}
                            language="text"
                            section="self-check-trigger"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Timezone Safety Protocol</h4>
                          <p className="text-sm text-gray-400 mb-3">Prevents timezone-related errors during booking flows. Applied only when booking ability is enabled. Requires explicit timezone discovery for remote/online services.</p>
                          <CodeBlock
                            code={`Before checking availability for remote or online services:
1. Ask: "What timezone are you calling from?"
2. Wait for their answer.
3. Convert the requested time into the service timezone.
4. Call check_availability using the service timezone.
5. Convert returned slots back into caller's timezone before speaking.

When confirming a booking:
- State the time in the caller's timezone.
- Store the time in the service timezone.
- Explicitly state which timezone when there is ambiguity.
- NEVER mix timezones silently.

For in-person appointments: use the service timezone. No need to ask.`}
                            language="text"
                            section="timezone-safety"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">KB Suppression During Tool Flows</h4>
                          <p className="text-sm text-gray-400 mb-3">Prevents Knowledge Base content from interfering with active transactional flows. Tool responses take priority over KB during booking, quoting, cancellation, and address verification.</p>
                          <CodeBlock
                            code={`During active booking, quoting, cancellation, or address verification
flows, ignore Knowledge Base content unless the caller explicitly asks
about service details. Tool responses override KB during transactional
flows.`}
                            language="text"
                            section="kb-suppression"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Dynamic Date Resolution</h4>
                          <p className="text-sm text-gray-400 mb-3">Replaces brittle relative-date heuristics with a confirmation-first approach. The AI resolves relative dates using the injected current date context and explicitly confirms with the caller before making tool calls.</p>
                          <CodeBlock
                            code={`RELATIVE DATES: Resolve ALL relative dates using the injected current
date context. Confirm the computed date explicitly with the caller
before calling tools.

Example: "Just to confirm, you mean this coming Friday the 14th?"

This prevents errors from ambiguous phrases like "next Friday"
where the AI might pick the wrong week.`}
                            language="text"
                            section="dynamic-date-resolution"
                          />
                        </div>
                      </div>
                    </div>

                    <div id="tool-definitions">
                      <h3 className="text-lg font-semibold text-white mb-3">Tool Definitions</h3>
                      <p className="mb-4">
                        Tools are registered as callable functions that the AI can invoke during conversation. Each tool has a name, description, and JSON Schema parameter definition. Tools are conditionally registered based on agent abilities.
                      </p>

                      <div className="space-y-4">
                        <h4 className="font-semibold text-white">Standard Tools (Always Available)</h4>
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">update_customer_info</h5>
                          <p className="text-sm text-gray-400 mb-2">Save customer information learned during the call. Always registered for every agent.</p>
                          <CodeBlock
                            code={`{
  "name": "update_customer_info",
  "description": "Save customer information learned during the call.",
  "parameters": {
    "type": "object",
    "properties": {
      "customer_name": { "type": "string" },
      "customer_email": { "type": "string" },
      "company_name": { "type": "string" },
      "notes": { "type": "string" }
    },
    "required": []
  }
}`}
                            language="json"
                            section="tool-update-customer"
                          />
                        </div>

                        <h4 className="font-semibold text-white mt-6">Appointment Booking Tools</h4>
                        <p className="text-sm text-gray-400 mb-3">Registered when <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded">bookAppointments</code> ability is enabled.</p>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">check_availability</h5>
                          <p className="text-sm text-gray-400 mb-2">Check calendar availability. Must be called BEFORE any availability claims. Can be called with no parameters for this week's availability.</p>
                          <CodeBlock
                            code={`{
  "name": "check_availability",
  "parameters": {
    "type": "object",
    "properties": {
      "date": {
        "type": "string",
        "description": "Start date YYYY-MM-DD. Defaults to today."
      },
      "time": {
        "type": "string",
        "description": "Specific time (e.g., '9am', '14:00')"
      },
      "provider": {
        "type": "string",
        "description": "Staff member or resource name"
      },
      "category": {
        "type": "string",
        "description": "Service/appointment type"
      },
      "days_to_check": {
        "type": "number",
        "description": "Days ahead (default: 7). 14=two weeks, 30=month"
      }
    },
    "required": []
  }
}`}
                            language="json"
                            section="tool-check-availability"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">book_appointment</h5>
                          <p className="text-sm text-gray-400 mb-2">Create a real booking. Saying "booked" without calling this tool is flagged as hallucination.</p>
                          <CodeBlock
                            code={`{
  "name": "book_appointment",
  "parameters": {
    "type": "object",
    "properties": {
      "customer_name": { "type": "string" },
      "customer_phone": { "type": "string" },
      "customer_email": { "type": "string" },
      "appointment_date": { "type": "string", "description": "YYYY-MM-DD" },
      "appointment_time": { "type": "string", "description": "HH:MM (24-hour)" },
      "provider": { "type": "string" },
      "category": { "type": "string" },
      "notes": { "type": "string" },
      "custom_data": { "type": "object", "description": "Industry-specific data" }
    },
    "required": ["customer_name", "customer_phone", "appointment_date", "appointment_time"]
  }
}`}
                            language="json"
                            section="tool-book-appointment"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">reschedule_appointment</h5>
                          <p className="text-sm text-gray-400 mb-2">Reschedule an existing appointment. Finds appointment by customer phone. Should call check_availability first for the new slot.</p>
                          <CodeBlock
                            code={`{
  "name": "reschedule_appointment",
  "parameters": {
    "type": "object",
    "properties": {
      "customer_phone": { "type": "string" },
      "new_date": { "type": "string", "description": "YYYY-MM-DD" },
      "new_time": { "type": "string", "description": "HH:MM (24-hour)" }
    },
    "required": ["customer_phone", "new_date", "new_time"]
  }
}`}
                            language="json"
                            section="tool-reschedule"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">cancel_appointment</h5>
                          <p className="text-sm text-gray-400 mb-2">Cancel an existing appointment. Finds appointment by customer phone.</p>
                          <CodeBlock
                            code={`{
  "name": "cancel_appointment",
  "parameters": {
    "type": "object",
    "properties": {
      "customer_phone": { "type": "string" },
      "reason": { "type": "string" }
    },
    "required": ["customer_phone"]
  }
}`}
                            language="json"
                            section="tool-cancel"
                          />
                        </div>

                        <h4 className="font-semibold text-white mt-6">Quoting Tools</h4>
                        <p className="text-sm text-gray-400 mb-3">Registered when <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded">generateQuotes</code> ability is enabled.</p>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">calculate_quote</h5>
                          <p className="text-sm text-gray-400 mb-2">Calculate pricing and create a quote. Mandatory when customer asks for pricing. The AI must never skip this or promise to follow up later.</p>
                          <CodeBlock
                            code={`{
  "name": "calculate_quote",
  "parameters": {
    "type": "object",
    "properties": {
      "service_type": { "type": "string" },
      "job_description": { "type": "string" },
      "customer_name": { "type": "string" },
      "customer_phone": { "type": "string" },
      "customer_email": { "type": "string" },
      "customer_address": { "type": "string" },
      "urgency": { "type": "string", "description": "routine|soon|urgent|emergency" },
      "answers": { "type": "object", "description": "Structured intake answers" }
    },
    "required": ["service_type", "job_description", "customer_name", "customer_phone"]
  }
}`}
                            language="json"
                            section="tool-calculate-quote"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h5 className="font-mono text-primary mb-2">search_address</h5>
                          <p className="text-sm text-gray-400 mb-2">Look up and verify a customer address. Must be called when a customer provides an address, because speech-to-text is unreliable for place names. Returns formatted address suggestions.</p>
                          <CodeBlock
                            code={`{
  "name": "search_address",
  "parameters": {
    "type": "object",
    "properties": {
      "address": { "type": "string", "description": "Street, suburb, city, or full address" },
      "region": { "type": "string", "description": "Two-letter country code (AU, US, GB)" }
    },
    "required": ["address"]
  }
}`}
                            language="json"
                            section="tool-search-address"
                          />
                        </div>

                        <h4 className="font-semibold text-white mt-6">Custom Functions</h4>
                        <p className="text-sm text-gray-400 mb-3">User-defined webhook functions are converted to tool definitions dynamically. Function names are sanitized to lowercase alphanumeric with underscores. Descriptions are truncated to 512 characters. Parameter schemas are parsed from JSON configuration.</p>
                      </div>
                    </div>

                    <div id="behavioral-rules">
                      <h3 className="text-lg font-semibold text-white mb-3">Behavioral Rules</h3>
                      <p className="mb-4">
                        The Natural Speaking Guidance block is injected into every agent's system prompt. These rules govern how the AI speaks, handles interruptions, manages conversation context, and tracks details.
                      </p>

                      <div className="space-y-4">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Speaking Style</h4>
                          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                            <li>Speak naturally like a real person &mdash; use contractions, casual language, brief responses</li>
                            <li>Keep responses SHORT &mdash; 1-2 sentences max</li>
                            <li>Be warm, friendly, and energetic</li>
                            <li>NEVER say you are an AI, virtual assistant, or automated system</li>
                            <li>If asked if you're a robot/AI, deflect: "I'm [Agent Name], how can I help you?"</li>
                          </ul>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Interruption Handling</h4>
                          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                            <li>When caller interrupts mid-sentence, STOP immediately and listen</li>
                            <li>Acknowledge naturally: "Go ahead", "Sure", "Yes?", "I'm listening"</li>
                            <li>Remember what you were saying &mdash; weave it together naturally</li>
                            <li>Don't start over from scratch &mdash; continue the flow like a human would</li>
                            <li>Never reference the interruption explicitly</li>
                          </ul>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Conversation Context (No Re-greeting)</h4>
                          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                            <li>NEVER restart when caller says "hello", "hi", "hey" mid-conversation</li>
                            <li>Mid-call greetings are attention-getters, NOT restart requests</li>
                            <li>Always maintain full context of what was discussed earlier</li>
                            <li>Only treat greeting as new conversation if literally the first thing said</li>
                            <li>Example: Discussing pricing and they say "hello?" &rarr; "Yes, I'm here!" and continue</li>
                          </ul>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Memory & Detail Tracking (Zero Tolerance)</h4>
                          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                            <li>Remember EXACTLY what the caller said &mdash; do NOT invent, guess, or change details</li>
                            <li>DATES: "Friday" means Friday &mdash; never change to another day</li>
                            <li>TIMES: "11am" means 11AM &mdash; use exactly that time</li>
                            <li>NAMES: Remember exactly as said</li>
                            <li>EMAIL: Spell back letter by letter including all numbers</li>
                            <li>Before confirming any detail: "Did they actually say this, or am I making it up?"</li>
                            <li>When uncertain, ASK again rather than guessing</li>
                            <li>NEVER HALLUCINATE &mdash; if you don't remember, ask again</li>
                          </ul>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Initial Greeting Behavior</h4>
                          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                            <li>"[Call connected - greet the caller now]" signals call has started</li>
                            <li>After greeting, STOP TALKING IMMEDIATELY and wait in complete silence</li>
                            <li>Do NOT add follow-up phrases like "I'm here", "How can I help"</li>
                            <li>Greeting is a SINGLE utterance &mdash; after it ends, silence until caller speaks</li>
                            <li>Natural pauses are expected on phone calls &mdash; do not fill silence</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div id="verification-rules">
                      <h3 className="text-lg font-semibold text-white mb-3">Verification Rules</h3>
                      <p className="mb-4">
                        These mandatory rules enforce tool-call integrity. They are placed at high priority (immediately after ability instructions) in the system prompt to prevent the AI from claiming actions it hasn't performed.
                      </p>

                      <div className="space-y-4">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Appointment Verification Rules</h4>
                          <p className="text-sm text-gray-400 mb-3">Injected when <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded">bookAppointments</code> is enabled.</p>
                          <CodeBlock
                            code={`=== TOOL VERIFICATION: APPOINTMENTS ===

YOU HAVE ZERO SCHEDULE KNOWLEDGE. You MUST call check_availability
to learn anything about availability. You MUST call book_appointment
to create bookings. Speaking about availability without calling the
tool = LYING.

BEFORE SPEAKING ABOUT AVAILABILITY:
- Did you call check_availability THIS turn?
  NO → CALL IT NOW. YES → use only the tool response.
- Use the EXACT day/time they requested. Never switch days.
- Say "Let me check that for you..." while waiting.

VAGUE DATES:
- "next week" → date=next Monday, days_to_check=7
- "this month" → date=today, days_to_check=30
- "any time" → date=today, days_to_check=14
- "as soon as possible" → date=tomorrow, days_to_check=7

VERIFY SPECIFIC TIMES:
If caller asks "1 AM" but slots show 9am-5pm → 1 AM is NOT available.

TIMEZONE (ONLINE APPOINTMENTS):
- Ask timezone BEFORE checking: "What timezone are you in?"
- Pass customer_timezone to check_availability
- In-person → use service timezone, no need to ask

FORMAT: Always say day AND date: "Wednesday, February 4th at 2pm"

THE SYSTEM MONITORS YOU: If you claim to have checked availability
without calling the tool, the system will detect it and force a
correction.
===`}
                            language="text"
                            section="appointment-verification"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Quoting & Address Verification Rules</h4>
                          <p className="text-sm text-gray-400 mb-3">Injected when <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded">generateQuotes</code> is enabled.</p>
                          <CodeBlock
                            code={`=== TOOL VERIFICATION: QUOTING & ADDRESS ===

CRITICAL RULE: You MUST use tools to perform actions.
Saying you did something is NOT the same as doing it.

ADDRESS VERIFICATION (MANDATORY when customer gives an address):
- Customer says address → IMMEDIATELY call search_address
- WAIT for response before confirming address details
- Use the verified formatted_address, NOT your interpretation
- Speech-to-text is unreliable for place names

QUOTING (MANDATORY when customer asks for quote/price/estimate):
1. Collect: service type, job description, name, phone, email, address
2. CALL search_address → get verified address → confirm with customer
3. Say "Let me prepare a quote" → CALL calculate_quote with ALL details
4. Say "Just a moment..." while waiting
5. After tool responds → relay the ACTUAL result

FORBIDDEN (system will detect and correct):
- "I've sent the quote" without calculate_quote = HALLUCINATION
- "I've prepared a quote" without calculate_quote = HALLUCINATION
- "Our team will review and send it" without tool call = WRONG
- Making up or estimating prices = HALLUCINATION
- Using spoken address without search_address = ERROR

REMEMBER: Words alone create nothing. Only tool calls create results.
===`}
                            language="text"
                            section="quoting-verification"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Hallucination Detection & Correction</h4>
                          <p className="text-sm text-gray-400 mb-3">The system actively monitors AI responses for hallucinated tool claims. When detected, it forces the correct tool call.</p>
                          <div className="bg-gray-950 rounded-lg p-3 overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="text-left border-b border-gray-700">
                                  <th className="pb-2 font-semibold text-gray-300">Detection Type</th>
                                  <th className="pb-2 font-semibold text-gray-300">Trigger</th>
                                  <th className="pb-2 font-semibold text-gray-300">Forced Action</th>
                                </tr>
                              </thead>
                              <tbody className="text-gray-400">
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">availability_without_tool_call</td>
                                  <td className="py-2">AI claims availability without calling check_availability</td>
                                  <td className="py-2">Forces check_availability call</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary font-mono">quote_without_tool_call</td>
                                  <td className="py-2">AI claims to have sent/prepared a quote without calculate_quote</td>
                                  <td className="py-2">Forces calculate_quote call with correction message</td>
                                </tr>
                                <tr>
                                  <td className="py-2 text-primary font-mono">address_without_tool_call</td>
                                  <td className="py-2">AI uses an address without search_address verification</td>
                                  <td className="py-2">Forces search_address call</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div id="dynamic-context">
                      <h3 className="text-lg font-semibold text-white mb-3">Dynamic Context Injection</h3>
                      <p className="mb-4">
                        Several types of context are injected dynamically during the call, either at session start or mid-conversation.
                      </p>

                      <div className="space-y-4">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Call Step Awareness</h4>
                          <p className="text-sm text-gray-400 mb-3">The system tracks conversation state via <code className="text-primary bg-gray-800 px-1.5 py-0.5 rounded">currentStep</code> and injects step-specific instructions to prevent repetitive greetings.</p>
                          <CodeBlock
                            code={`// During greeting phase (currentStep === 'greeting'):
[CALL STATUS: INITIAL GREETING - This is the first response.
 Greet the caller professionally. Keep it to 1-2 sentences.]

// After greeting (currentStep !== 'greeting'):
[CALL STATUS: GREETING ALREADY GIVEN - The caller has been greeted.
 NEVER say "Thank you for calling" or re-introduce yourself.
 Respond ONLY to what they asked. If you don't understand,
 ask them to repeat - don't greet again. Keep to 1-2 sentences.]`}
                            language="text"
                            section="step-awareness"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Current Date/Time Context</h4>
                          <p className="text-sm text-gray-400 mb-3">Injected at session start so the agent can calculate relative dates ("tomorrow", "next week").</p>
                          <CodeBlock
                            code={`CURRENT DATE/TIME CONTEXT:
Today is Thursday, February 13, 2026.
Use this to calculate relative dates (tomorrow, next week, etc.).`}
                            language="text"
                            section="datetime-context"
                          />
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Knowledge Base Context</h4>
                          <p className="text-sm text-gray-400 mb-3">Multiple knowledge sources are loaded at session start and injected into the prompt. Additional KB lookups can occur mid-conversation.</p>
                          <div className="bg-gray-950 rounded-lg p-3 overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="text-left border-b border-gray-700">
                                  <th className="pb-2 font-semibold text-gray-300">Source</th>
                                  <th className="pb-2 font-semibold text-gray-300">Description</th>
                                  <th className="pb-2 font-semibold text-gray-300">Max Items</th>
                                </tr>
                              </thead>
                              <tbody className="text-gray-400">
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary">Knowledge Chunks</td>
                                  <td className="py-2">Semantic search over knowledge base entries</td>
                                  <td className="py-2">5 chunks</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary">Structured KB Blocks</td>
                                  <td className="py-2">Merged agent + campaign KB with priority rules for high-risk topics</td>
                                  <td className="py-2">All blocks</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 text-primary">Synced Website Pages</td>
                                  <td className="py-2">Crawled website content used as fallback context</td>
                                  <td className="py-2">3 pages</td>
                                </tr>
                                <tr>
                                  <td className="py-2 text-primary">Uploaded Documents</td>
                                  <td className="py-2">PDF/file content snippets from Knowledge Base section</td>
                                  <td className="py-2">3 documents</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Business Profile Context</h4>
                          <p className="text-sm text-gray-400 mb-3">When an agent has a linked business profile, company details are loaded at session start. Includes: business name, industry, phone, email, website, address, services, hours, languages, payment methods, cancellation policy, and escalation contacts.</p>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Backchannel Instructions</h4>
                          <p className="text-sm text-gray-400 mb-3">When enabled, injects active listening behavior with configurable backchannel words.</p>
                          <CodeBlock
                            code={`ACTIVE LISTENING:
- Use brief affirmations while the caller is speaking: "yeah", "uh-huh"
- Insert naturally when the caller pauses slightly
- Don't overuse - only occasionally to indicate engagement
- Should feel natural and not interrupt the caller's flow`}
                            language="text"
                            section="backchannel"
                          />
                        </div>
                      </div>
                    </div>

                    <div id="provider-delivery">
                      <h3 className="text-lg font-semibold text-white mb-3">Provider Delivery</h3>
                      <p className="mb-4">
                        The same system prompt and tool definitions are delivered to two different voice AI providers using their respective protocols.
                      </p>

                      <div className="space-y-4">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Real-Time Audio Pipeline</h4>
                          <p className="text-sm text-gray-400 mb-3">Instructions are delivered to the voice AI pipeline via a WebSocket session message at call start. The agent's identity, behavioral rules, knowledge, and tools are all sent as a single structured payload before the caller hears anything.</p>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Fallback Pipeline</h4>
                          <p className="text-sm text-gray-400 mb-3">If the real-time audio pipeline is unavailable, the platform falls back to a traditional speech-to-text → reasoning → text-to-speech pipeline. The same instructions and tools are used — only the delivery mechanism changes.</p>
                        </div>

                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <h4 className="font-semibold text-white mb-2">Function Call Execution</h4>
                          <p className="text-sm text-gray-400 mb-3">When the AI invokes a tool, the orchestrator handles execution and returns results. Both providers use the same execution path.</p>
                          <div className="bg-gray-950 rounded-lg p-3 overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="text-left border-b border-gray-700">
                                  <th className="pb-2 font-semibold text-gray-300">Tool Name</th>
                                  <th className="pb-2 font-semibold text-gray-300">Handler</th>
                                </tr>
                              </thead>
                              <tbody className="text-gray-400">
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">check_availability</td>
                                  <td className="py-2">Queries appointment calendar, returns available_slots array with timezone conversion</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">book_appointment</td>
                                  <td className="py-2">Creates appointment with concurrency protection (booking locks), returns confirmation</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">reschedule_appointment</td>
                                  <td className="py-2">Finds appointment by phone, updates date/time</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">cancel_appointment</td>
                                  <td className="py-2">Finds appointment by phone, marks as cancelled</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">calculate_quote</td>
                                  <td className="py-2">Runs 4-layer quote automation (intake, pricing, confidence scoring, communication)</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">search_address</td>
                                  <td className="py-2">Google Maps address autocomplete and verification</td>
                                </tr>
                                <tr className="border-b border-gray-700/50">
                                  <td className="py-2 font-mono text-primary">update_customer_info</td>
                                  <td className="py-2">Persists customer details to CRM</td>
                                </tr>
                                <tr>
                                  <td className="py-2 font-mono text-primary">custom_*</td>
                                  <td className="py-2">HTTP webhook call to user-configured endpoint with timeout</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>

                  </CardContent>
                </Card>
              </section>
            )}
            {(activeSection === "pricing-engine" || activeSection === "pricing-overview") && (
              <section id="pricing-overview" data-testid="section-pricing-overview">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <BarChart3 className="h-8 w-8 text-primary" />
                    Pricing Engine
                  </h2>
                  <p className="text-lg text-gray-400">AI-configured pricing rules that power accurate, real-time quotes during every call</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      What Is the Pricing Engine?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      The Pricing Engine is where you define <strong className="text-white">what services you offer</strong> and <strong className="text-white">how much they cost</strong>. 
                      Your AI phone agent reads this configuration in real time during calls to calculate and communicate accurate quotes to customers.
                    </p>
                    <p>
                      Everything lives under <strong className="text-white">Dashboard → Pricing Engine</strong> (also accessible from the Quotes page).
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      {[
                        { icon: "🤖", title: "AI-Driven Setup", desc: "Describe your business in plain English — AI automatically configures all your services and pricing rules." },
                        { icon: "💼", title: "Job Types & Rules", desc: "Every service you offer, with pricing rules that calculate exact amounts based on job specifics." },
                        { icon: "❓", title: "Intake Questions", desc: "Questions your AI asks customers during calls to gather the details needed to price the job accurately." },
                        { icon: "💬", title: "AI Pricing Assistant", desc: "A chat interface to update your pricing at any time using natural language — no forms to fill out." },
                      ].map(({ icon, title, desc }) => (
                        <div key={title} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <div className="text-2xl mb-2">{icon}</div>
                          <h4 className="font-semibold text-white mb-1">{title}</h4>
                          <p className="text-sm text-gray-400">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg mt-4">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Quotes → Pricing Engine</strong> tab, or navigate directly to the Quotes page and open the Pricing tab on the left panel.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "pricing-ai-setup" && (
              <section id="pricing-ai-setup" data-testid="section-pricing-ai-setup">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Bot className="h-8 w-8 text-primary" />
                    AI-Driven Setup
                  </h2>
                  <p className="text-lg text-gray-400">Describe your business — AI sets up your complete pricing configuration automatically</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Bot className="h-5 w-5 text-primary" />
                      First-Time Setup
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      When you first open the Pricing Engine with no services configured, you'll see a setup screen with a text input. 
                      Simply describe your business in plain English and press send — the AI does the rest.
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Example prompts</p>
                      <div className="space-y-2">
                        {[
                          "I'm an electrician who also installs CCTV cameras",
                          "I run a plumbing and HVAC company in Sydney",
                          "General builder — residential renovations and extensions",
                          "Locksmith plus access control installation",
                        ].map((example) => (
                          <div key={example} className="flex items-center gap-2">
                            <span className="text-primary text-xs">→</span>
                            <code className="text-sm text-gray-300 bg-gray-900 px-2 py-1 rounded">{example}</code>
                          </div>
                        ))}
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-4">What the AI Does</h3>
                    <div className="space-y-3">
                      {[
                        { step: "1", title: "Analyses your description", desc: "Identifies your industry and the types of work you do." },
                        { step: "2", title: "Matches to a known configuration", desc: "If your business matches a known trade or industry, it uses that as a starting point — automatically creating all relevant job types, pricing rules, intake questions, and surcharges." },
                        { step: "3", title: "Handles multi-trade businesses", desc: "If you do multiple things (e.g. plumbing + HVAC), it merges the right configurations together with no duplicates." },
                        { step: "4", title: "Falls back to scratch for unique businesses", desc: "If your business doesn't match any known pattern, the AI asks 5 quick questions and builds your setup from your answers." },
                        { step: "5", title: "Summarises and asks for feedback", desc: "After setup, it explains what was created and asks if you'd like to tweak anything." },
                      ].map(({ step, title, desc }) => (
                        <div key={step} className="flex gap-4 items-start">
                          <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0">{step}</div>
                          <div>
                            <h5 className="font-semibold text-white">{title}</h5>
                            <p className="text-gray-400 text-sm">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-violet-500/10 border border-violet-500/30 rounded-lg mt-4">
                      <h4 className="font-semibold text-violet-400 mb-2">No Technical Knowledge Required</h4>
                      <p className="text-sm text-violet-300/80">
                        The AI handles all the pricing configuration details internally. You never see rule type names, 
                        calculation formulas, or internal field names — just a natural conversation about your business.
                      </p>
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-4">Refining After Setup</h3>
                    <p className="text-gray-400">
                      Once set up, the AI chat stays open so you can make changes immediately. Just ask in plain English:
                    </p>
                    <div className="bg-gray-800 rounded-lg p-4 space-y-2 mt-2">
                      {[
                        '"Increase my call-out fee to $180"',
                        '"Add a strata access surcharge of $75"',
                        '"Remove the EV charger service — we don\'t do that"',
                        '"Add an emergency call-out rate of $250 for after-hours jobs"',
                      ].map((ex) => (
                        <div key={ex} className="flex items-start gap-2">
                          <span className="text-violet-400 text-xs mt-0.5">💬</span>
                          <code className="text-sm text-gray-300">{ex}</code>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "pricing-job-types" && (
              <section id="pricing-job-types" data-testid="section-pricing-job-types">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <LayoutGrid className="h-8 w-8 text-primary" />
                    Job Types &amp; Rules
                  </h2>
                  <p className="text-lg text-gray-400">The services you offer and the rules that calculate their price</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <LayoutGrid className="h-5 w-5 text-primary" />
                      Job Types Tab
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      The <strong className="text-white">Job Types</strong> tab shows all your services in one place. 
                      Click any service to expand it and see or edit its pricing rules. 
                      Global rules (which apply across all services) appear at the top.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Quotes</strong>, then click the <strong className="text-white">Job Types</strong> tab in the Pricing Engine panel.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-2">Pricing Rule Types</h3>
                    <p className="text-gray-400 mb-3">Every rule belongs to one of seven types:</p>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-2 text-gray-400">Type</th>
                            <th className="text-left py-2 text-gray-400">What It Does</th>
                            <th className="text-left py-2 text-gray-400">Example</th>
                          </tr>
                        </thead>
                        <tbody className="text-gray-300">
                          {[
                            ["fixed_add", "Flat fee always added", "Call-out fee $120"],
                            ["per_unit", "Amount × a quantity", "$85/hour, $25/sqm"],
                            ["multiplier", "% change to subtotal", "30% commercial uplift"],
                            ["conditional_add", "Fee added when a condition is met", "$150 emergency surcharge"],
                            ["travel_zone_fee", "Distance-based fee", "$35 for 15–30 km zone"],
                            ["after_hours_multiplier", "% surcharge for after-hours", "50% evening surcharge"],
                            ["discount_cap", "Maximum discount allowed", "10% max discount"],
                          ].map(([type, what, ex]) => (
                            <tr key={type} className="border-b border-gray-700/50">
                              <td className="py-2 font-mono text-primary text-xs">{type}</td>
                              <td className="py-2 text-gray-400">{what}</td>
                              <td className="py-2 text-gray-500 text-xs">{ex}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-4">Rule Categories</h3>
                    <p className="text-gray-400 mb-3">Each rule is assigned a category that groups it on the customer's quote:</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {["Labour", "Installation", "Surcharges", "Materials", "Fees", "Compliance", "Travel", "Discounts"].map((cat) => (
                        <div key={cat} className="bg-gray-800 rounded px-3 py-2 text-center text-sm text-gray-300 border border-gray-700">{cat}</div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-4">Global vs Service-Specific Rules</h3>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-2 text-gray-400">Type</th>
                            <th className="text-left py-2 text-gray-400">Applies To</th>
                            <th className="text-left py-2 text-gray-400">Example</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 text-white font-medium">Global Rule</td>
                            <td className="py-2 text-gray-400">All services (unless excluded)</td>
                            <td className="py-2 text-gray-500 text-xs">Call-out fee, after-hours surcharge</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-white font-medium">Service Rule</td>
                            <td className="py-2 text-gray-400">One specific service only</td>
                            <td className="py-2 text-gray-500 text-xs">Switchboard upgrade per circuit fee</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mt-2">
                      <h4 className="font-semibold text-blue-400 mb-2">Tip: Excluding Global Rules Per Service</h4>
                      <p className="text-sm text-blue-300/80">
                        Some services shouldn't have a call-out fee (e.g. a free site survey). 
                        You can exclude specific global rules from individual services — the AI assistant handles this for you if you ask it.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "pricing-intake-questions" && (
              <section id="pricing-intake-questions" data-testid="section-pricing-intake-questions">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <MessageSquare className="h-8 w-8 text-primary" />
                    Intake Questions
                  </h2>
                  <p className="text-lg text-gray-400">Questions your AI asks to gather the details needed for accurate pricing</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      What Are Intake Questions?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      Intake questions are the questions your AI phone agent asks a customer during a call to get the information 
                      it needs to calculate an accurate quote. For example, to price an electrical job the AI needs to know 
                      how many power points, whether it's residential or commercial, ceiling height, and so on.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Quotes</strong>, then click the <strong className="text-white">Intake Questions</strong> tab in the Pricing Engine panel.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-2">How They Work</h3>
                    <div className="space-y-3">
                      {[
                        { step: "1", title: "Customer describes the job", desc: "The AI identifies which service applies from the conversation." },
                        { step: "2", title: "AI asks intake questions", desc: "It works through the intake questions configured for that service, conversationally." },
                        { step: "3", title: "Answers feed the pricing engine", desc: "The customer's answers are used to evaluate pricing rules — hours, quantity, job type, urgency, etc." },
                        { step: "4", title: "Quote calculated and communicated", desc: "The AI gives the customer a price on the spot (or a range for jobs requiring a site visit)." },
                      ].map(({ step, title, desc }) => (
                        <div key={step} className="flex gap-4 items-start">
                          <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0">{step}</div>
                          <div>
                            <h5 className="font-semibold text-white">{title}</h5>
                            <p className="text-gray-400 text-sm">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-4">Question Types</h3>
                    <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-2 text-gray-400">Type</th>
                            <th className="text-left py-2 text-gray-400">Use Case</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["text", "Open-ended description (\"Describe the issue\")"],
                            ["number", "Quantity inputs (hours, points, units, sqm)"],
                            ["select", "Fixed options (residential/commercial, urgency level)"],
                            ["boolean", "Yes/no questions (\"Is it a new installation?\")"],
                          ].map(([type, use]) => (
                            <tr key={type} className="border-b border-gray-700/50">
                              <td className="py-2 font-mono text-primary text-xs">{type}</td>
                              <td className="py-2 text-gray-400 text-sm">{use}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg mt-2">
                      <h4 className="font-semibold text-green-400 mb-2">AI-Generated Questions</h4>
                      <p className="text-sm text-green-300/80">
                        When you use the AI-driven setup or the AI Pricing Assistant, intake questions are automatically 
                        created and linked to the right services. You don't need to configure them manually unless you want to customise them.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "pricing-ai-assistant" && (
              <section id="pricing-ai-assistant" data-testid="section-pricing-ai-assistant">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Brain className="h-8 w-8 text-primary" />
                    AI Pricing Assistant
                  </h2>
                  <p className="text-lg text-gray-400">Update your pricing at any time through natural language chat</p>
                </div>

                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Brain className="h-5 w-5 text-primary" />
                      What Is the AI Pricing Assistant?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      The AI Pricing Assistant is a chat panel you can open at any time from the Quotes page. 
                      Tell it what you want to change in plain English — it updates your job types and pricing rules immediately, 
                      with no forms or manual configuration required.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Open</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Quotes</strong> and click the <strong className="text-white">AI Assistant</strong> button (bottom-right of the Pricing Engine panel), or use the floating chat button on the Quotes page.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-2">What You Can Ask</h3>
                    <div className="space-y-2">
                      {[
                        ["Change prices", '"Set my call-out fee to $150" · "Increase the labour rate by 10%"'],
                        ["Add services", '"Add a CCTV maintenance service for $95/hour"'],
                        ["Add rules", '"Add a strata access surcharge of $75 for any job in an apartment building"'],
                        ["Remove things", '"Remove the EV charger service — we don\'t offer that anymore"'],
                        ["Ask questions", '"What services do I have set up?" · "Show me all my global rules"'],
                        ["Bulk changes", '"Increase all my labour rates by 5%"'],
                      ].map(([type, examples]) => (
                        <div key={type} className="bg-gray-800 rounded-lg px-4 py-3 border border-gray-700">
                          <p className="font-medium text-white text-sm mb-1">{type}</p>
                          <p className="text-gray-400 text-xs">{examples}</p>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white mt-4">What Happens After Each Change</h3>
                    <p className="text-gray-400 mb-3">
                      After the AI makes a change, it tells you exactly what was created or modified — including the amounts, 
                      rule types, and which services are affected. Your AI phone agent picks up the updated pricing immediately 
                      for the next call.
                    </p>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h4 className="font-semibold text-yellow-400 mb-2">Pricing Only</h4>
                      <p className="text-sm text-yellow-300/80">
                        The AI Pricing Assistant only manages job types and pricing rules. 
                        For automation workflows, appointment rules, and business settings, use the Automation Engine.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {(activeSection === "automation-engine" || activeSection === "automation-overview") && (
              <section id="automation-overview" data-testid="section-automation-overview">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Zap className="h-8 w-8 text-primary" />
                    Automation Engine
                  </h2>
                  <p className="text-lg text-gray-400">Automate your business workflows with smart rules that respond to events in real time</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Zap className="h-5 w-5 text-primary" />
                      What is the Automation Engine?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      The Automation Engine lets you create smart rules that automatically respond when things happen in your business — like a call finishing, a quote being accepted, or an appointment being booked. You set up the logic once using a simple <strong className="text-white">Event → Conditions → Actions</strong> pattern, and the engine handles the rest.
                    </p>
                    <p>
                      It's always on and ready to go for every agency — no setup required to get started.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine</strong> from the sidebar.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">What Can Trigger Automation?</h3>
                    <p className="text-gray-400 mb-3">The engine listens for 15 types of events across your business:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        ["Call Completed", "A phone call finishes"],
                        ["Quote Generated", "An AI quote is created"],
                        ["Quote Sent", "A quote is sent to a customer"],
                        ["Quote Accepted", "Customer accepts a quote"],
                        ["Quote Declined", "Customer declines a quote"],
                        ["Quote Expired", "A quote reaches its expiry date"],
                        ["Appointment Confirmed", "An appointment is booked"],
                        ["Appointment Cancelled", "A customer cancels their appointment"],
                        ["Appointment Completed", "An appointment is finished"],
                        ["Invoice Paid", "A customer pays an invoice"],
                        ["Payment Failed", "A payment attempt is unsuccessful"],
                        ["Booking Requested", "A customer requests a booking"],
                        ["Form Submitted", "A customer submits an online form"],
                        ["Customer Registered", "A new customer signs up"],
                        ["Follow-Up Due", "A scheduled follow-up is ready"],
                      ].map(([name, desc]) => (
                        <div key={name} className="flex items-start gap-2 bg-gray-800 rounded px-3 py-2">
                          <Zap className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <div>
                            <span className="text-sm font-medium text-white">{name}</span>
                            <p className="text-xs text-gray-500">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white">What Actions Can It Take?</h3>
                    <p className="text-gray-400 mb-3">When conditions are met, the engine can perform 29 different actions:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        ["Send Quote", "Automatically deliver an existing quote to the customer"],
                        ["Generate Quote", "Create a new quote draft for the customer automatically"],
                        ["Hold for Review", "Flag for your team to review manually"],
                        ["Create Appointment", "Book an appointment in the calendar"],
                        ["Generate Invoice", "Create an invoice from the quote"],
                        ["Send Notification", "Alert your team internally"],
                        ["Message Customer", "Send an SMS or email to the customer"],
                        ["Update Quote Status", "Change the status of a quote"],
                        ["Create Task", "Add a follow-up task for your team"],
                        ["Request Deposit", "Ask the customer for a deposit payment"],
                        ["Do Nothing", "Skip action (useful for logging)"],
                        ["Assign Technician", "Auto-assign based on availability"],
                        ["Schedule Follow-Up Call", "Book an AI follow-up call"],
                        ["Apply Discount", "Add a percentage or fixed discount"],
                        ["Escalate to Human", "Route to a human operator"],
                        ["Add Tag", "Label the customer or quote"],
                        ["Send Webhook", "Notify an external system"],
                        ["Send Booking Confirmation", "Confirm a booking with the customer"],
                        ["Send Welcome Message", "Greet new customers automatically"],
                        ["Request Documents", "Ask the customer to upload required documents"],
                        ["Create Case", "Open a new case or ticket for tracking"],
                        ["Schedule Consultation", "Book a consultation appointment"],
                        ["Send Reminder", "Send a reminder message to the customer"],
                        ["Request Review", "Ask the customer for a review after service"],
                        ["Request Prepayment", "Require full payment before confirming"],
                        ["Generate Report", "Create a summary report of the interaction"],
                        ["Update Status", "Change the status of a record"],
                        ["Send Waitlist Confirmation", "Confirm the customer is on the waitlist"],
                        ["Transfer Department", "Route to a different department"],
                      ].map(([name, desc]) => (
                        <div key={name} className="flex items-start gap-2 bg-gray-800 rounded px-3 py-2">
                          <ChevronRight className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <div>
                            <span className="text-sm font-medium text-white">{name}</span>
                            <p className="text-xs text-gray-500">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white">How Rules Are Matched</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li><strong className="text-white">Priority order:</strong> Rules are checked from top to bottom. The first rule that matches is the one that runs.</li>
                      <li><strong className="text-white">Condition blocks:</strong> Each rule has a visual block editor. Conditions inside the same block must ALL be true. You can add a second block (using "Add another situation") — if either block matches, the rule fires. This lets you cover multiple situations in one rule. See the <strong className="text-white">Rules</strong> section for a step-by-step guide.</li>
                      <li><strong className="text-white">Fallback rule:</strong> You can set up a catch-all rule that runs when nothing else matches — so no event goes unhandled.</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-white">Dashboard Overview</h3>
                    <p className="text-gray-400 mb-3">The overview page gives you a quick snapshot of your automation setup:</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="text-sm text-gray-400">Active Rules</h4>
                        <p className="text-xs text-gray-500 mt-1">How many rules are currently enabled and running</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="text-sm text-gray-400">Deposit Rules</h4>
                        <p className="text-xs text-gray-500 mt-1">Number of deposit tiers you've configured</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="text-sm text-gray-400">Quote Policy Floor</h4>
                        <p className="text-xs text-gray-500 mt-1">Your minimum margin percentage for auto-quotes</p>
                      </div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Getting Started Tip</h4>
                      <p className="text-sm text-gray-300">New to automation? Start with a <strong className="text-white">Template</strong> that matches your industry, then customize the rules to fit your business. You can always test changes using the <strong className="text-white">Simulate</strong> tab before they go live.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-rules" && (
              <section id="automation-rules" data-testid="section-automation-rules">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Settings2 className="h-8 w-8 text-primary" />
                    Rules
                  </h2>
                  <p className="text-lg text-gray-400">Set up IF/THEN logic to automate your business decisions</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Settings2 className="h-5 w-5 text-primary" />
                      How Rules Work
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      Rules are the building blocks of your automation. Each rule says: <strong className="text-white">"When this event happens, IF these conditions are true, THEN do these actions."</strong> Rules are checked in the order you set — the first one that matches is the one that runs.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Rules</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Creating a Rule</h3>
                    <div className="space-y-3">
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <p className="text-gray-400">Click the <strong className="text-white">Add Rule</strong> button</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <p className="text-gray-400">Choose the <strong className="text-white">triggering event</strong> — what should start this rule? (e.g., "When a call finishes")</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <p className="text-gray-400">Set <strong className="text-white">conditions</strong> — what needs to be true? (e.g., "Confidence is above 85%")</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                        <p className="text-gray-400">Pick <strong className="text-white">actions</strong> — what should happen? (e.g., "Send the quote automatically")</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">5</div>
                        <p className="text-gray-400"><strong className="text-white">Save and enable</strong> — your rule is now live and will run automatically</p>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Available Conditions</h3>
                    <p className="text-gray-400 mb-3">You can base your rules on a wide range of criteria. Each field type has the right inputs automatically — no guesswork needed:</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-2 text-gray-400">Condition</th>
                            <th className="text-left py-2 text-gray-400">What It Checks</th>
                            <th className="text-left py-2 text-gray-400">Input Type</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["Confidence Score (%)", "How confident the AI is in the quote (0–100%)", "Number (e.g. 85)"],
                            ["Quote Value ($)", "The dollar amount of the quote", "Number (e.g. 1000)"],
                            ["Total Amount ($)", "Total invoice or quote amount", "Number"],
                            ["Margin %", "Profit margin on the quote (0–100%)", "Number (e.g. 30)"],
                            ["Time of Day (hour)", "Hour the event happened — 0 = midnight, 23 = 11 pm", "Number 0–23"],
                            ["Customer Lifetime Value ($)", "Total spend from this customer over time", "Number"],
                            ["Customer Job Count", "How many jobs this customer has had", "Number"],
                            ["Quote Line Item Count", "Number of items in the quote", "Number"],
                            ["Returning Customer", "Is this a customer who has booked before?", "Yes / No"],
                            ["After Hours Call", "Did this call happen outside business hours?", "Yes / No"],
                            ["Has Required Fields", "Does the quote have all required information filled in?", "Yes / No"],
                            ["Technician Available", "Is a technician available to be assigned?", "Yes / No"],
                            ["Customer Type", "Category: New, Returning, VIP, or Any", "Dropdown"],
                            ["Day of Week", "Which day the event occurred", "Dropdown (Mon–Sun)"],
                            ["Payment Policy", "Which payment policy applies: upfront, deposit, invoice, or none", "Dropdown"],
                            ["Job Type", "The type of job (e.g. plumbing, electrical)", "Text"],
                            ["Lead Source", "Where the customer came from (e.g. google, referral)", "Text"],
                            ["Suburb / Location", "Customer's suburb — supports exact match, zone, or radius check", "Text / Zone / Radius (km)"],
                            ["Service Category", "The category of service being requested", "Text"],
                            ["Appointment Type", "Type of appointment (e.g. consultation, follow-up, standard)", "Text"],
                            ["Urgency", "How urgent the request is (e.g. emergency, same-day, standard)", "Text"],
                            ["Department Type", "Which department handles this (e.g. sales, support, billing)", "Text"],
                            ["Number of Guests", "How many guests are expected (for hospitality)", "Number"],
                            ["Booking Duration", "Length of the booking in hours", "Number"],
                            ["Requires Insurance", "Does this job require insurance coverage?", "Yes / No"],
                            ["Case Type", "The type of case (e.g. consultation, ongoing, one-off)", "Text"],
                            ["Property Type", "Type of property (e.g. residential, commercial, industrial)", "Text"],
                            ["Risk Level", "Risk assessment level (e.g. low, medium, high)", "Dropdown"],
                          ].map(([cond, desc, inputType]) => (
                            <tr key={cond} className="border-b border-gray-700/50">
                              <td className="py-2 font-medium text-white">{cond}</td>
                              <td className="py-2 text-gray-400">{desc}</td>
                              <td className="py-2 text-gray-500 text-xs">{inputType}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <h3 className="text-lg font-semibold text-white">How Conditions Work in the Editor</h3>
                    <p className="text-gray-400 mb-3">
                      When you open the rule editor, the <strong className="text-white">IF (Conditions)</strong> section uses a visual block layout — no dropdowns to assign groups, just drag-and-click building blocks.
                    </p>

                    <div className="space-y-4">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">Conditions inside a block = ALL must be true (AND)</h4>
                        <p className="text-sm text-gray-400">Add as many conditions as you need inside one block. Every condition in that block must be true before the rule fires. You'll see an <strong className="text-white">AND</strong> label between them.</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">Multiple blocks = ANY block can match (OR)</h4>
                        <p className="text-sm text-gray-400">Click <strong className="text-white">Add another situation (OR)</strong> to create a second block. If either block matches, the rule fires. You'll see a dashed <strong className="text-white">OR</strong> divider between blocks.</p>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to build conditions</h4>
                      <ol className="text-sm text-gray-300 space-y-2 list-decimal list-inside">
                        <li>Click <strong className="text-white">Add condition</strong> inside a block to add your first condition</li>
                        <li>Pick the <strong className="text-white">field</strong> (e.g. "Confidence Score") — the right inputs appear automatically</li>
                        <li>For <strong className="text-white">Yes/No fields</strong> (Returning Customer, After Hours, etc.), just pick Yes or No</li>
                        <li>For <strong className="text-white">number fields</strong>, pick the comparison (&gt;=, &lt;=, Between, etc.) and enter a value. Pick <strong className="text-white">Between</strong> to enter a min and max range</li>
                        <li>For <strong className="text-white">list fields</strong> (Customer Type, Day of Week, Payment Policy), pick from the dropdown. Choose <strong className="text-white">Is One Of</strong> to select multiple options with toggle buttons</li>
                        <li>To add a second condition in the same block, click <strong className="text-white">Add condition</strong> again</li>
                        <li>To handle a completely different situation in the same rule, click <strong className="text-white">Add another situation (OR)</strong></li>
                      </ol>
                    </div>

                    <div className="mt-4 bg-gray-800 rounded-lg p-4 border border-primary/30">
                      <h4 className="font-semibold text-primary mb-3">Real-World Example: Auto-Send Quotes</h4>
                      <p className="text-sm text-gray-400 mb-3">You want to auto-send quotes in two different situations. One rule, two blocks:</p>
                      <div className="space-y-2">
                        <div className="bg-gray-900 rounded p-3 border border-border">
                          <p className="text-xs font-medium text-muted-foreground mb-2">Match when all of these are true:</p>
                          <ul className="text-sm text-gray-300 space-y-1 ml-2">
                            <li>Confidence Score &gt;= 85 <span className="text-xs text-gray-500 ml-1">(number input)</span></li>
                            <li className="text-xs text-gray-500">AND</li>
                            <li>Quote Value &lt;= 5000 <span className="text-xs text-gray-500 ml-1">(number input)</span></li>
                          </ul>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 border-t border-dashed border-gray-600" />
                          <span className="text-xs font-bold text-primary px-2">OR</span>
                          <div className="flex-1 border-t border-dashed border-gray-600" />
                        </div>
                        <div className="bg-gray-900 rounded p-3 border border-border">
                          <p className="text-xs font-medium text-muted-foreground mb-2">Or match when all of these are true:</p>
                          <ul className="text-sm text-gray-300 space-y-1 ml-2">
                            <li>Returning Customer = Yes <span className="text-xs text-gray-500 ml-1">(Yes/No)</span></li>
                            <li className="text-xs text-gray-500">AND</li>
                            <li>Quote Value &lt;= 3000 <span className="text-xs text-gray-500 ml-1">(number input)</span></li>
                          </ul>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 mt-3">This rule fires if <strong className="text-white">either</strong> block matches — a high-confidence small job, <strong className="text-white">or</strong> a returning customer with a moderate job.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Example: Auto-Send High-Confidence Quotes</h3>
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/20">Event</Badge>
                        <span className="text-gray-300">Call Completed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/20">IF</Badge>
                        <span className="text-gray-300">Confidence Score &gt;= 85 <strong className="text-white">AND</strong> Quote Value &lt;= 5000</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/20">THEN</Badge>
                        <span className="text-gray-300">Send the quote automatically + Notify the team</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Ordering Your Rules</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li>Rules are checked from <strong className="text-white">top to bottom</strong> — put your most specific rules at the top</li>
                      <li>Use the <strong className="text-white">drag handle</strong> or <strong className="text-white">arrow buttons</strong> to reorder rules</li>
                      <li>Set up a <strong className="text-white">fallback rule</strong> at the bottom as a catch-all (e.g., "Hold for review")</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-white">Version History & Rollback</h3>
                    <p className="text-gray-400">
                      Every time you change a rule, the system saves a snapshot. If something goes wrong, you can <strong className="text-white">view previous versions</strong> and <strong className="text-white">roll back</strong> to restore an earlier setup with one click.
                    </p>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Optimization Tip</h4>
                      <p className="text-sm text-gray-300">Keep your rule list lean — fewer, well-targeted rules perform better than many overlapping ones. Always add a fallback rule at the bottom so no event goes unhandled.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {false && false && (
              <section id="automation-visual-builder" data-testid="section-automation-visual-builder">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <LayoutGrid className="h-8 w-8 text-primary" />
                    Visual Builder
                  </h2>
                  <p className="text-lg text-gray-400">Drag-and-drop canvas for designing automation workflows visually</p>
                </div>

                <img src="" alt="Visual Builder" className="w-full rounded-lg border border-gray-800 shadow-lg mb-8" />

                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <LayoutGrid className="h-5 w-5 text-primary" />
                      Visual Rule Editor
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      The Visual Builder gives you a visual canvas where you can see and edit your automation workflows as a flowchart. Instead of working with lists and forms, you can drag, connect, and rearrange your rules on an interactive canvas.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Visual Builder</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">What You'll See on the Canvas</h3>
                    <p className="text-gray-400 mb-3">Your workflows are displayed as color-coded blocks connected by arrows:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-400">Event (Blue)</h4>
                        <p className="text-sm text-gray-400 mt-1">The trigger that starts the workflow — e.g., "Call Completed"</p>
                      </div>
                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                        <h4 className="font-semibold text-yellow-400">Condition Scenarios (Yellow)</h4>
                        <p className="text-sm text-gray-400 mt-1">The criteria that must be met — each scenario is shown as a separate block</p>
                      </div>
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <h4 className="font-semibold text-green-400">Actions (Green)</h4>
                        <p className="text-sm text-gray-400 mt-1">What happens when conditions match — e.g., "Send Quote"</p>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="font-semibold text-red-400">Fallback (Red)</h4>
                        <p className="text-sm text-gray-400 mt-1">What happens when no conditions match — your safety net</p>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">How to Use the Canvas</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li><strong className="text-white">Drag blocks</strong> to rearrange priority — blocks higher up are checked first</li>
                      <li><strong className="text-white">Click any block</strong> to open a side panel where you can edit its settings</li>
                      <li><strong className="text-white">Scroll to zoom</strong> in and out on the canvas</li>
                      <li><strong className="text-white">Click and drag</strong> on empty space to pan around</li>
                      <li>Use the <strong className="text-white">minimap</strong> in the bottom-right corner to navigate large workflows</li>
                    </ul>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Tip</h4>
                      <p className="text-sm text-gray-300">The Visual Builder and the Rules tab stay in sync — changes you make in one are reflected in the other. Use whichever view feels more natural to you.</p>
                    </div>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h4 className="font-semibold text-yellow-400 mb-2">Mobile View</h4>
                      <p className="text-sm text-yellow-300/80">On phones and smaller screens, the canvas switches to a simpler list view so you can still manage your rules on the go.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {false && (
              <section id="automation-simulate" data-testid="section-automation-simulate">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Play className="h-8 w-8 text-primary" />
                    Simulate
                  </h2>
                  <p className="text-lg text-gray-400">Test your automation rules without affecting real data</p>
                </div>

                <img src="" alt="Simulate" className="w-full rounded-lg border border-gray-800 shadow-lg mb-8" />

                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Play className="h-5 w-5 text-primary" />
                      Rule Simulation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      The Simulate tab lets you <strong className="text-white">test your rules safely</strong> before they go live. It shows you exactly which rule would match and what actions would run — without actually doing anything. Think of it as a "dry run" for your automation.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Simulate</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Running a Simulation</h3>
                    <div className="space-y-3">
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <p className="text-gray-400"><strong className="text-white">Pick an event</strong> — choose what happened (e.g., "Call Completed")</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <p className="text-gray-400"><strong className="text-white">Enter the details</strong> — fill in things like confidence score, quote amount, job type, and customer type</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <p className="text-gray-400">Click <strong className="text-white">Simulate</strong> to see what would happen</p>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">What You'll See</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li><strong className="text-white">Which rule matched</strong> — the name of the rule that would trigger</li>
                      <li><strong className="text-white">What actions would run</strong> — the full list of actions that would execute</li>
                      <li><strong className="text-white">How fast it evaluated</strong> — the processing time in milliseconds</li>
                      <li><strong className="text-white">Visual highlight</strong> — the matched rule gets highlighted in the Rules tab so you can quickly find and review it</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-white">Try These Scenarios</h3>
                    <div className="space-y-4">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">Scenario 1: High-Confidence Plumbing Job</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span className="text-gray-400">Event:</span><span className="text-white">Call Completed</span>
                          <span className="text-gray-400">Confidence:</span><span className="text-white">92%</span>
                          <span className="text-gray-400">Quote Value:</span><span className="text-white">$1,200</span>
                          <span className="text-gray-400">Job Type:</span><span className="text-white">Plumbing</span>
                          <span className="text-gray-400">Customer:</span><span className="text-white">Returning</span>
                        </div>
                        <p className="text-xs text-green-400 mt-2">Expected result: Quote sent automatically</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">Scenario 2: Large Commercial Electrical Job</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span className="text-gray-400">Event:</span><span className="text-white">Call Completed</span>
                          <span className="text-gray-400">Confidence:</span><span className="text-white">65%</span>
                          <span className="text-gray-400">Quote Value:</span><span className="text-white">$8,500</span>
                          <span className="text-gray-400">Job Type:</span><span className="text-white">Electrical</span>
                          <span className="text-gray-400">Customer:</span><span className="text-white">New</span>
                        </div>
                        <p className="text-xs text-yellow-400 mt-2">Expected result: Held for review, escalated to human</p>
                      </div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Optimization Tip</h4>
                      <p className="text-sm text-gray-300">Run simulations with edge cases — like very high or very low confidence scores, or unusual quote amounts — to make sure your rules handle unexpected situations the way you want.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-templates" && (
              <section id="automation-templates" data-testid="section-automation-templates">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Layers className="h-8 w-8 text-primary" />
                    Templates
                  </h2>
                  <p className="text-lg text-gray-400">Pre-built industry workflow templates to get started fast</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Layers className="h-5 w-5 text-primary" />
                      Industry Templates
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      Not sure where to start? Templates give you a <strong className="text-white">ready-made set of rules</strong> designed for your industry. Pick one, apply it, and customize it to match your business — you'll be up and running in minutes.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Templates</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Choose Your Industry</h3>
                    <p className="text-gray-400 mb-4">We have 24 ready-made templates grouped by industry. Each one comes with full-lifecycle automation from call through to job completion.</p>

                    <h4 className="text-md font-semibold text-primary mt-4 mb-3">Trades & Home Services</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {[
                        ["Plumbing", "Auto-sends quotes for standard jobs, collects deposits for large work, sends appointment reminders"],
                        ["Electrical", "Stricter thresholds for high-value work, tiered deposits, complex jobs escalated to humans"],
                        ["General Trades", "Balanced automation for multi-trade businesses with moderate thresholds"],
                        ["Cleaning", "Fast booking for recurring services, automatic appointment confirmations"],
                        ["Mechanic", "Quote-based workflow with parts tracking and service reminders"],
                        ["CCTV & Security", "Site assessment scheduling, equipment quotes with installation booking"],
                        ["Construction", "Multi-phase project tracking, progress invoicing, subcontractor coordination"],
                      ].map(([name, desc]) => (
                        <div key={name} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <h4 className="font-semibold text-white">{name}</h4>
                          <p className="text-sm text-gray-400 mt-1">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-md font-semibold text-primary mt-4 mb-3">Healthcare</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {[
                        ["Medical", "Direct booking (no quotes), appointment reminders, document requests, follow-up scheduling"],
                        ["Dental", "Direct booking, treatment plan follow-ups, hygiene appointment reminders"],
                        ["Veterinary", "Pet appointment booking, vaccination reminders, follow-up care scheduling"],
                        ["Fitness", "Class booking, membership management, session reminders"],
                      ].map(([name, desc]) => (
                        <div key={name} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <h4 className="font-semibold text-white">{name}</h4>
                          <p className="text-sm text-gray-400 mt-1">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-md font-semibold text-primary mt-4 mb-3">Hospitality & Retail</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {[
                        ["Salon & Beauty", "Fixed-price bookings, instant confirmations, review requests after visits"],
                        ["Hotel", "Booking with 100% prepayment, guest welcome messages, checkout follow-ups"],
                        ["Restaurant", "Reservation management, no invoices (pay at venue), waitlist confirmations"],
                        ["Retail", "Order tracking, customer welcome messages, review requests"],
                      ].map(([name, desc]) => (
                        <div key={name} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <h4 className="font-semibold text-white">{name}</h4>
                          <p className="text-sm text-gray-400 mt-1">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-md font-semibold text-primary mt-4 mb-3">Professional Services</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {[
                        ["Legal", "Consultation scheduling, case creation, holds for attorney review, document requests"],
                        ["Accounting", "Consultation booking, document collection, engagement letter follow-ups"],
                        ["Consulting", "Discovery call scheduling, proposal generation, project kickoff automation"],
                        ["Education", "Enrollment management, class scheduling, progress report generation"],
                      ].map(([name, desc]) => (
                        <div key={name} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <h4 className="font-semibold text-white">{name}</h4>
                          <p className="text-sm text-gray-400 mt-1">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-md font-semibold text-primary mt-4 mb-3">Finance & Property</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {[
                        ["Real Estate", "Property viewing scheduling, offer tracking, document collection"],
                        ["Insurance", "Policy quoting, risk assessment, claim case creation, renewal reminders"],
                        ["Finance", "Consultation booking, application tracking, compliance document requests"],
                        ["Property Management", "Maintenance task logging, tradesperson assignment, tenant communication"],
                        ["Logistics", "Delivery scheduling, status updates, proof-of-delivery tracking"],
                      ].map(([name, desc]) => (
                        <div key={name} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <h4 className="font-semibold text-white">{name}</h4>
                          <p className="text-sm text-gray-400 mt-1">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white">Applying a Template</h3>
                    <div className="space-y-3">
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <p className="text-gray-400">Browse the template cards and <strong className="text-white">click one</strong> to preview its rules</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <p className="text-gray-400">Review what rules, conditions, and actions are included</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <p className="text-gray-400">Click <strong className="text-white">"Apply Template"</strong> to create your workflow</p>
                      </div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Customization Tip</h4>
                      <p className="text-sm text-gray-300">Templates are just starting points — you can change everything after applying. Adjust the confidence thresholds, add new conditions, or swap out actions to match how your business actually works.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-deposit-matrix" && (
              <section id="automation-deposit-matrix" data-testid="section-automation-deposit-matrix">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Target className="h-8 w-8 text-primary" />
                    Deposit Rules
                  </h2>
                  <p className="text-lg text-gray-400">Set how much deposit to collect depending on the job type, customer, and quote value</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Target className="h-5 w-5 text-primary" />
                      Deposit Rules Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      Deposit Rules let you set <strong className="text-white">different deposit percentages</strong> based on the type of job, who the customer is, and how much the quote is worth. This way, you can charge a higher deposit for big commercial jobs and a lower one for small residential work.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Deposit Rules</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">How It Works</h3>
                    <p className="text-gray-400 mb-3">You create "brackets" — each one defines a deposit rule for a specific situation:</p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li>Brackets are checked <strong className="text-white">from top to bottom</strong> — the first one that matches is used</li>
                      <li>If no bracket matches, the system uses your <strong className="text-white">default deposit percentage</strong> from Quote Policy settings</li>
                      <li>You can reorder brackets to control which ones take priority</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-white">Setting Up a Bracket</h3>
                    <p className="text-gray-400 mb-3">For each bracket, you'll set these four things:</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-2 text-gray-400">Setting</th>
                            <th className="text-left py-2 text-gray-400">What It Means</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 font-medium text-white">Job Type</td>
                            <td className="py-2 text-gray-400">What kind of work (e.g., plumbing, electrical, general)</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 font-medium text-white">Customer Type</td>
                            <td className="py-2 text-gray-400">New customer or returning customer (or any)</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 font-medium text-white">Quote Value Range</td>
                            <td className="py-2 text-gray-400">Minimum and maximum dollar amount this bracket applies to</td>
                          </tr>
                          <tr className="border-b border-gray-700/50">
                            <td className="py-2 font-medium text-white">Deposit Percentage</td>
                            <td className="py-2 text-gray-400">How much deposit to charge (0% to 100%)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Example Setup</h3>
                    <div className="space-y-2">
                      {[
                        ["Emergency plumbing", "Any customer", "$1,000–$5,000", "30%"],
                        ["Commercial electrical", "New customer", "$5,000–$10,000", "40%"],
                        ["Residential general", "Returning customer", "$500–$5,000", "25%"],
                      ].map(([job, cust, range, pct]) => (
                        <div key={job} className="flex items-center justify-between bg-gray-800 rounded px-4 py-3 border border-gray-700">
                          <div className="flex-1">
                            <span className="text-white font-medium">{job}</span>
                            <span className="text-gray-500 mx-2">·</span>
                            <span className="text-gray-400 text-sm">{cust}</span>
                            <span className="text-gray-500 mx-2">·</span>
                            <span className="text-gray-400 text-sm">{range}</span>
                          </div>
                          <Badge className="bg-primary/20 text-primary hover:bg-primary/20">{pct}</Badge>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Optimization Tip</h4>
                      <p className="text-sm text-gray-300">Put your most specific brackets at the top (e.g., "Emergency plumbing for new customers over $5,000") and leave broader brackets at the bottom as catch-alls.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-quote-policy" && (
              <section id="automation-quote-policy" data-testid="section-automation-quote-policy">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <ClipboardList className="h-8 w-8 text-primary" />
                    Quote Policy
                  </h2>
                  <p className="text-lg text-gray-400">Controls how quotes are generated, scored, sent, and accepted</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <ClipboardList className="h-5 w-5 text-primary" />
                      Quote Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      Quote Policy is your <strong className="text-white">safety net for automated quoting</strong>. These five settings control when quotes are sent automatically and when they're held for human review.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Quote Policy</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">The Five Settings</h3>
                    <div className="space-y-4">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-white">Minimum Confidence Score</h4>
                          <Badge className="bg-primary/20 text-primary hover:bg-primary/20">Default: 85</Badge>
                        </div>
                        <p className="text-sm text-gray-400">The AI assigns each call a confidence score from 50 to 100. Quotes where the score falls <strong className="text-white">below this number</strong> are held for your review before sending — the AI isn't confident enough to send automatically.</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-white">Max Auto-Send Amount</h4>
                          <Badge className="bg-primary/20 text-primary hover:bg-primary/20">Default: $1,500</Badge>
                        </div>
                        <p className="text-sm text-gray-400">Quotes <strong className="text-white">above this dollar amount</strong> are always held for human review, regardless of how confident the AI is. This protects you from automatically sending large quotes without a second look.</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-1">Accept via Email Reply</h4>
                        <p className="text-sm text-gray-400">When turned on, the system automatically marks a quote as accepted when a customer replies with clear acceptance language — such as "sounds good", "yes please", or "I agree". No manual step needed.</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-1">Quote Expiry</h4>
                        <p className="text-sm text-gray-400">How many days a quote stays valid before it expires. After this period, the quote is marked as expired and the customer would need to request a new one.</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-1">Default Quote Type</h4>
                        <p className="text-sm text-gray-400">Whether quotes are generated as <strong className="text-white">Fixed Price</strong> (a firm dollar amount the customer can accept) or <strong className="text-white">Estimate</strong> (an approximate range, useful when a site visit is needed to confirm the final price). You can override this per job type in your pricing settings.</p>
                      </div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Best Practice</h4>
                      <p className="text-sm text-gray-300">Start with a conservative max auto-send amount (e.g. $500) and raise it gradually as you confirm the AI is quoting accurately. Check the Activity Log regularly to review any quotes that were held for human review.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-activity" && (
              <section id="automation-activity" data-testid="section-automation-activity">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <History className="h-8 w-8 text-primary" />
                    Activity Log
                  </h2>
                  <p className="text-lg text-gray-400">Track all automation engine events and admin changes</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <History className="h-5 w-5 text-primary" />
                      Activity Tracking
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      The Activity Log shows you <strong className="text-white">everything that's happening</strong> with your automation — both the changes your team makes and every time the engine processes an event. It's your go-to place for understanding what's working and what needs adjustment.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Activity Log</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Two Views</h3>
                    <div className="space-y-4">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">Admin Changes</h4>
                        <p className="text-sm text-gray-400 mb-3">See who changed what and when — every rule edit, template applied, or policy update is logged:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {["Rule Created", "Rule Updated", "Rule Deleted", "Workflow Updated", "Sequence Created", "Sequence Updated", "Template Applied", "Policy Changed"].map(entry => (
                            <div key={entry} className="flex items-center gap-2 bg-gray-700/50 rounded px-3 py-2">
                              <ClipboardList className="h-4 w-4 text-primary" />
                              <span className="text-sm text-gray-300">{entry}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">Engine Activity</h4>
                        <p className="text-sm text-gray-400 mb-3">See every time the engine evaluated an event and what it decided to do:</p>
                        <ul className="list-disc list-inside text-gray-400 space-y-2">
                          <li>Which <strong className="text-white">events happened</strong> and when</li>
                          <li>Which <strong className="text-white">rule matched</strong> for each event</li>
                          <li>What <strong className="text-white">actions were taken</strong> (or skipped)</li>
                          <li>How quickly the decision was made</li>
                        </ul>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Filtering Your Logs</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      <li><strong className="text-white">By type:</strong> Show only rules, workflows, sequences, or policy changes</li>
                      <li><strong className="text-white">By date:</strong> Use quick presets like "Last 7 days" or pick a custom date range</li>
                      <li><strong className="text-white">By view:</strong> Switch between admin changes and engine activity</li>
                    </ul>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Optimization Tip</h4>
                      <p className="text-sm text-gray-300">Check the Activity Log regularly to spot patterns. If you see many events falling through to the fallback rule, it might be time to add more specific rules for those cases.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-sequences" && (
              <section id="automation-sequences" data-testid="section-automation-sequences">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <MessageSquare className="h-8 w-8 text-primary" />
                    Communication Sequences
                  </h2>
                  <p className="text-lg text-gray-400">Multi-step automated communication workflows (drip campaigns)</p>
                </div>


                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      Sequence Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>
                      Sequences are <strong className="text-white">automated message series</strong> that go out over time. When something happens (like a quote being sent), the sequence kicks in and sends a series of follow-up messages on a schedule you define — so you never forget to follow up.
                    </p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation Engine → Sequences</strong> tab.</p>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Built-In Sequences</h3>
                    <p className="text-gray-400 mb-3">Two sequences are ready to use out of the box:</p>
                    <div className="space-y-4">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white">Quote Follow-Up</h4>
                        <p className="text-sm text-gray-400 mt-1">Starts when a quote is sent. Sends reminder messages at intervals you set until the customer responds or the quote expires.</p>
                        <div className="flex gap-2 mt-3">
                          <Badge className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/20">Day 2: Email</Badge>
                          <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/20">Day 5: SMS</Badge>
                          <Badge className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/20">Day 7: Email</Badge>
                        </div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white">Appointment Reminder</h4>
                        <p className="text-sm text-gray-400 mt-1">Starts when an appointment is booked. Sends reminders before the appointment so the customer doesn't forget.</p>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Creating Your Own Sequence</h3>
                    <div className="space-y-3">
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <p className="text-gray-400"><strong className="text-white">Name it</strong> — give your sequence a clear name (e.g., "Post-Quote Follow-Up")</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <p className="text-gray-400"><strong className="text-white">Choose the trigger</strong> — what event starts this sequence? You can choose from any of the 15 event types (call completed, quote sent, booking requested, customer registered, etc.)</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <p className="text-gray-400"><strong className="text-white">Add steps</strong> — for each step, set:</p>
                      </div>
                    </div>
                    <div className="ml-10 space-y-2">
                      <div className="flex items-center gap-3 bg-gray-800 rounded px-4 py-3 border border-gray-700">
                        <span className="text-white font-medium w-24 shrink-0">When</span>
                        <span className="text-gray-400">When to send it — shown in plain language like "2 days after" or "1 day before" the trigger event</span>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-800 rounded px-4 py-3 border border-gray-700">
                        <span className="text-white font-medium w-24 shrink-0">Channel</span>
                        <span className="text-gray-400">Email or SMS — you can mix both in the same sequence</span>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-800 rounded px-4 py-3 border border-gray-700">
                        <span className="text-white font-medium w-24 shrink-0">Template</span>
                        <span className="text-gray-400">The message to send — supports personalization with customer details</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Auto-Cancel: Stopping at the Right Time</h3>
                    <p className="text-gray-400 mb-3">
                      You can set <strong className="text-white">cancel events</strong> that automatically stop a sequence when they occur. This prevents awkward situations like sending a follow-up after the customer already accepted.
                    </p>
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                      <p className="text-sm text-gray-300 mb-2"><strong className="text-white">Example:</strong> The Quote Follow-Up sequence automatically stops when:</p>
                      <div className="flex gap-2">
                        <Badge className="bg-green-500/20 text-green-400 hover:bg-green-500/20">Quote Accepted</Badge>
                        <Badge className="bg-red-500/20 text-red-400 hover:bg-red-500/20">Quote Declined</Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Best Practices</h4>
                      <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                        <li>Always set cancel events — don't send follow-ups after the customer has already responded</li>
                        <li>Space out your steps — sending too many messages too quickly can feel pushy</li>
                        <li>Mix channels — an email on day 2 followed by an SMS on day 5 tends to get better responses</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeSection === "automation-nl-workflows" && (
              <section id="automation-nl-workflows" data-testid="section-automation-nl-workflows">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Wand2 className="h-8 w-8 text-primary" />
                    Custom Workflow Automation
                  </h2>
                  <p className="text-lg text-gray-400">Describe any multi-step business process in plain English — the AI plans, schedules, and executes it automatically</p>
                </div>

                {/* What Is It */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Sparkles className="h-5 w-5 text-primary" />
                      What is Custom Workflow Automation?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      Custom Workflow Automation lets you describe any business process in plain, natural language — and the platform's AI turns it into a fully structured, executable plan with real phone calls, decision logic, notifications, delays, and data summaries.
                    </p>
                    <p>
                      Unlike the rule-based Automation Engine (which responds to <em>events</em>), Custom Workflows let you define an entire multi-step campaign or operational sequence upfront, then run it immediately or on a schedule.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mt-2">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">What you write</h4>
                        <p className="text-sm text-gray-400 italic">"Call my top 20 leads from last week, ask them if they're still interested, and if yes — book an appointment. Send me a summary when done."</p>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">What gets built</h4>
                        <ul className="text-sm text-gray-400 space-y-1">
                          <li className="flex items-center gap-2"><Phone className="h-3 w-3 text-blue-400" /> 20 real outbound calls via AI agent</li>
                          <li className="flex items-center gap-2"><GitBranch className="h-3 w-3 text-purple-400" /> Decision: interested → book appointment</li>
                          <li className="flex items-center gap-2"><MessageSquare className="h-3 w-3 text-green-400" /> Notification with full summary report</li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">How to Access</h4>
                      <p className="text-sm text-gray-300">Go to <strong className="text-white">Dashboard → Automation → Custom Workflows</strong> tab. Click <strong className="text-white">+ New Workflow</strong> to start.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Compiling a Workflow */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Wand2 className="h-5 w-5 text-primary" />
                      Writing and Compiling a Workflow
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-6">
                    <p>Write your workflow instructions in plain English — describe what you want to happen, who to contact, and when. There's no special syntax required. Just write it the way you'd explain it to a colleague.</p>

                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <p className="text-sm text-gray-300 font-medium mb-1">Example instructions:</p>
                      <p className="text-sm text-gray-400 italic">"Call all leads who submitted a quote request this week but haven't been contacted yet. If they're interested, book a callback for tomorrow afternoon. Send me a summary when done."</p>
                    </div>

                    <p>When you're ready, click <strong className="text-white">Compile</strong>. The AI reads your instructions, figures out all the steps needed, matches any contacts you mentioned, and builds a structured plan. This takes <strong className="text-white">5–20 seconds</strong> depending on complexity.</p>

                    <p>Once compiled, you'll see a step-by-step breakdown of your workflow — each task listed in order with what it does, who it targets, and how it connects to the next step. Review it before saving or running.</p>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-1">Recompiling the same workflow</h4>
                      <p className="text-sm text-gray-300">If you compile the same instructions again without changes, the result is returned instantly and does not use a compile credit. Credits are only consumed when the AI produces a new plan.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Clarification Questions */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      Clarification Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Sometimes the AI needs more information before it can build an accurate plan. This happens when something in your instructions is unclear — for example, you mentioned a contact name that matches multiple people, a time that's ambiguous ("next week" vs a specific date), or a step that could be interpreted in more than one way.</p>
                    <p>When this happens, you'll see a set of targeted questions before the final plan is shown. You can:</p>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-800 rounded-lg flex gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-white">Answer the questions and recompile</p>
                          <p className="text-sm text-gray-400">Type your answers directly into the clarification panel and compile again. The AI will use your answers to build a more accurate plan.</p>
                        </div>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg flex gap-3">
                        <ArrowRight className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-white">Proceed without answering</p>
                          <p className="text-sm text-gray-400">You can skip the questions and let the AI make its best assumptions. The plan will still be generated — just review it carefully before running.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">Tip:</strong> The more specific your instructions, the fewer clarification questions you'll get. Include full names, exact dates or times, and clear conditions ("if they say yes, book them; if not, skip").</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Editing */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Settings2 className="h-5 w-5 text-primary" />
                      Editing a Workflow
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>You can edit a saved workflow at any time by opening it and updating the instructions. Change any part of the text — add steps, remove contacts, adjust conditions, change the timing — then click <strong className="text-white">Compile</strong> again.</p>
                    <p>The AI detects what changed and rebuilds only the affected parts of the plan. The rest of your workflow stays as-is. This means edits are faster than starting from scratch and use fewer credits.</p>
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">Note:</strong> Editing a workflow that is currently running will not affect the active run. Changes take effect the next time the workflow is executed.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Scheduling */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Calendar className="h-5 w-5 text-primary" />
                      Scheduling Workflows
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-5">
                    <p>After compiling a workflow, you can run it immediately or set a schedule so it runs automatically. Schedules are set from the workflow settings panel.</p>

                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="h-4 w-4 text-blue-400" />
                          <h4 className="font-semibold text-white">One-Time (Scheduled)</h4>
                        </div>
                        <p className="text-sm text-gray-400">Run the workflow once at a specific date and time. Choose your timezone and the workflow fires automatically at the scheduled moment — no need to be logged in.</p>
                        <p className="text-sm text-gray-500 mt-1 italic">Example: "Run this on Friday 9 April at 10:00 AM Sydney time"</p>
                      </div>

                      <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                        <div className="flex items-center gap-2 mb-2">
                          <RefreshCw className="h-4 w-4 text-green-400" />
                          <h4 className="font-semibold text-white">Recurring</h4>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">Run the workflow on a repeating schedule. Supported recurring types:</p>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { label: "Daily", desc: "Every day at a set time" },
                            { label: "Weekdays", desc: "Monday to Friday only" },
                            { label: "Weekly", desc: "Same day each week" },
                            { label: "Monthly", desc: "Same date each month" },
                          ].map(s => (
                            <div key={s.label} className="p-3 bg-gray-900 rounded-lg border border-gray-700">
                              <p className="text-sm font-medium text-white">{s.label}</p>
                              <p className="text-xs text-gray-400">{s.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">Timezone support:</strong> All schedules respect your chosen timezone. The workflow fires at exactly the right local time regardless of where our servers are located.</p>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <h4 className="font-semibold text-white mb-1">Running manually</h4>
                      <p className="text-sm text-gray-400">You can also run any compiled workflow immediately at any time using the <strong className="text-white">Run Now</strong> button — no schedule required. Useful for one-off campaigns or testing.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Task Types */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <ListChecks className="h-5 w-5 text-primary" />
                      Task Types
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>Each workflow is made up of one or more tasks that run in sequence or in parallel (based on dependencies the AI sets automatically). There are six task types:</p>

                    <div className="space-y-3">
                      <div className="bg-gray-800 rounded-lg p-4 border border-blue-500/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                            <Phone className="h-4 w-4 text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">Voice Call</h4>
                            <Badge className="text-[10px] bg-blue-500/20 text-blue-400 hover:bg-blue-500/20">Real outbound call</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">Places a <strong className="text-white">real outbound phone call</strong> using your configured AI agent and phone number. The AI agent conducts the conversation based on the instructions, captures structured data (e.g., interest level, availability), and the result — including a transcript summary — is passed to the next task. Falls back to a simulated call if no phone number or agent is configured.</p>
                        <div className="mt-3 p-3 bg-gray-900 rounded border border-gray-700 text-xs text-gray-400">
                          <strong className="text-white">What to expect:</strong> Call tasks can take up to 15 minutes (includes dial time, conversation, and wrap-up). Your workflow stays in a "Running" state during this time.
                        </div>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-purple-500/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                            <GitBranch className="h-4 w-4 text-purple-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">Decision</h4>
                            <Badge className="text-[10px] bg-purple-500/20 text-purple-400 hover:bg-purple-500/20">If / Then logic</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">Evaluates conditions based on prior task results (e.g., "was the caller interested?") and decides which downstream tasks to run or skip. The AI writes the decision logic — you just describe what should happen in plain language.</p>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-amber-500/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                            <Brain className="h-4 w-4 text-amber-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">Summary</h4>
                            <Badge className="text-[10px] bg-amber-500/20 text-amber-400 hover:bg-amber-500/20">AI aggregation</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">Collects the results from all completed tasks and synthesizes a final report. This is typically the last task in any workflow — it's what produces the "Summary Report" you see when a run finishes.</p>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-green-500/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0">
                            <BellRing className="h-4 w-4 text-green-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">Notification</h4>
                            <Badge className="text-[10px] bg-green-500/20 text-green-400 hover:bg-green-500/20">SMS / Email / Dashboard</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">Sends a message via SMS, email, or in-dashboard notification. Can include dynamic content pulled from prior task results — e.g., "3 of 5 leads were interested. Call back: John Smith (+1 555-1234)."</p>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center shrink-0">
                            <Clock className="h-4 w-4 text-gray-300" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">Delay</h4>
                            <Badge className="text-[10px] bg-gray-700 text-gray-300 hover:bg-gray-700">Wait period</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">Pauses execution for a specified duration before continuing to the next task. Useful for "wait 1 hour then follow up" patterns.</p>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-indigo-500/20">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                            <Link2 className="h-4 w-4 text-indigo-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">API Call</h4>
                            <Badge className="text-[10px] bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20">Internal action</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">Performs an internal system action — such as updating a customer record, marking a lead as contacted, or creating a booking. These run automatically based on the workflow's instructions.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Scheduling */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Calendar className="h-5 w-5 text-primary" />
                      Scheduling Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-5">
                    <p>After compiling, you choose when the workflow runs. Three scheduling modes are available:</p>

                    <div className="space-y-3">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex gap-4 items-start">
                        <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                          <Play className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">Run Now (Immediate)</h4>
                          <p className="text-sm text-gray-400 mt-1">The workflow starts executing within seconds of you clicking Run. Best for ad-hoc tasks you want to action right away.</p>
                        </div>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex gap-4 items-start">
                        <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                          <Timer className="h-4 w-4 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">Scheduled (One-Time)</h4>
                          <p className="text-sm text-gray-400 mt-1">Pick a specific date, time, and timezone. The workflow fires once at that moment. Ideal for "remind leads on Monday at 9am" or "call clients before the weekend".</p>
                        </div>
                      </div>

                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex gap-4 items-start">
                        <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0">
                          <RefreshCw className="h-4 w-4 text-green-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">Recurring</h4>
                          <p className="text-sm text-gray-400 mt-1">The workflow fires on a repeating schedule. Supported frequencies:</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge className="bg-gray-700 text-gray-200 hover:bg-gray-700">Daily</Badge>
                            <Badge className="bg-gray-700 text-gray-200 hover:bg-gray-700">Weekdays (Mon–Fri)</Badge>
                            <Badge className="bg-gray-700 text-gray-200 hover:bg-gray-700">Weekly</Badge>
                            <Badge className="bg-gray-700 text-gray-200 hover:bg-gray-700">Monthly</Badge>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">Each occurrence creates a new Run in your Run History. The scheduler respects your chosen timezone and includes a 30-minute grace window for server restarts.</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h4 className="font-semibold text-yellow-400 mb-1 flex items-center gap-2"><Info className="h-4 w-4" /> Pausing a Recurring Workflow</h4>
                      <p className="text-sm text-gray-300">You can pause any recurring workflow at any time from the workflow list. While paused, no new runs will be triggered. Resume when you're ready.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Clarification Gate */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <AlertTriangle className="h-5 w-5 text-yellow-400" />
                      Clarification Gate — When the AI Needs More Info
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      If your instructions are ambiguous, reference contacts that can't be found, or leave important details unspecified (like which number to call from, or when to schedule), the compiler will pause and display a <strong className="text-white">Clarification Banner</strong> before generating the plan.
                    </p>

                    <div className="bg-gray-800 rounded-lg p-4 border border-yellow-500/20">
                      <h4 className="font-semibold text-white mb-3">Example clarification questions:</h4>
                      <ul className="space-y-2 text-sm text-gray-400">
                        <li className="flex items-start gap-2"><ChevronRight className="h-4 w-4 text-yellow-400 mt-0.5 shrink-0" />"You mentioned 'John' — there are 2 contacts named John in your database. Which one did you mean? (John Smith – Plumber, John Doe – Client)"</li>
                        <li className="flex items-start gap-2"><ChevronRight className="h-4 w-4 text-yellow-400 mt-0.5 shrink-0" />"You said 'call this week' — what specific day and time would you like the calls to start?"</li>
                        <li className="flex items-start gap-2"><ChevronRight className="h-4 w-4 text-yellow-400 mt-0.5 shrink-0" />"Should the notification go to you (owner) or to the customer?"</li>
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                        <p className="text-gray-400"><strong className="text-white">Read the questions</strong> — the AI has identified specific gaps or ambiguities in your request</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                        <p className="text-gray-400"><strong className="text-white">Type your answers</strong> in the answer box below the questions (you can answer all at once in plain text)</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                        <p className="text-gray-400"><strong className="text-white">Click "Recompile with answers"</strong> — the system re-runs the pipeline with your clarifications. Recompilation uses one compile credit.</p>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                      <p className="text-sm text-gray-300"><strong className="text-white">Tip:</strong> You can also click <strong className="text-white">"Proceed as-is"</strong> to skip clarification and run the workflow with the AI's best-guess assumptions. This is fine for non-critical workflows where you trust the AI's interpretation.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Run History */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <History className="h-5 w-5 text-primary" />
                      Run History & Monitoring
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-5">
                    <p>Every time a workflow runs, a <strong className="text-white">Run record</strong> is created. Click any workflow to see its full run history and expand individual runs to inspect what happened at the task level.</p>

                    <h3 className="text-lg font-semibold text-white">Run Statuses</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { status: "Running", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", desc: "Currently executing tasks" },
                        { status: "Completed", color: "bg-green-500/20 text-green-400 border-green-500/30", desc: "All tasks finished successfully" },
                        { status: "Partial", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", desc: "Some tasks completed, some skipped or failed" },
                        { status: "Failed", color: "bg-red-500/20 text-red-400 border-red-500/30", desc: "A critical task failed and halted the run" },
                      ].map(item => (
                        <div key={item.status} className={`rounded-lg p-3 border ${item.color.split(' ').slice(2).join(' ')} bg-gray-800`}>
                          <Badge className={`text-[10px] ${item.color} hover:${item.color} mb-1`}>{item.status}</Badge>
                          <p className="text-xs text-gray-400">{item.desc}</p>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white">Task-Level Status</h3>
                    <p className="text-gray-400">Expand any run to see each task's status:</p>
                    <div className="space-y-2">
                      {[
                        { status: "Pending", desc: "Waiting for a dependency task to finish", color: "text-gray-400" },
                        { status: "Running", desc: "Actively executing (call in progress, etc.)", color: "text-blue-400" },
                        { status: "Completed", desc: "Finished successfully, result available", color: "text-green-400" },
                        { status: "Skipped", desc: "A decision task determined this task shouldn't run", color: "text-yellow-400" },
                        { status: "Failed", desc: "Task encountered an error — error message is shown", color: "text-red-400" },
                        { status: "Timed Out", desc: "Task exceeded its time limit (call tasks: 15 min)", color: "text-orange-400" },
                      ].map(item => (
                        <div key={item.status} className="flex items-center gap-3 bg-gray-800 rounded px-4 py-3 border border-gray-700">
                          <span className={`font-medium text-sm w-24 shrink-0 ${item.color}`}>{item.status}</span>
                          <span className="text-sm text-gray-400">{item.desc}</span>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white">The Summary Report</h3>
                    <p className="text-gray-400">
                      When a run completes, a <strong className="text-white">Final Report</strong> is generated and displayed at the top of the run detail view. It shows an overall outcome, a list of each task with its result, and any key actions taken. For voice call tasks, the report includes a transcript summary — what was said and what was captured.
                    </p>

                    <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <h4 className="font-semibold text-blue-400 mb-1 flex items-center gap-2"><Info className="h-4 w-4" /> Orphan Recovery</h4>
                      <p className="text-sm text-gray-300">If the server restarts while a workflow is running, an automatic recovery process detects and closes any runs stuck in "Running" state for more than 135 minutes — marking them as timed out so your history stays accurate.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Billing */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <DollarSign className="h-5 w-5 text-primary" />
                      Billing & Compile Credits
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-5">
                    <p>
                      Compiling a workflow uses AI models that have real costs. To keep things fair and predictable, compile usage is metered with a credit system.
                    </p>

                    <h3 className="text-lg font-semibold text-white">Monthly Free Credits</h3>
                    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0" />
                        <p className="text-white font-medium">3 free compiles per month, per agency</p>
                      </div>
                      <ul className="text-sm text-gray-400 space-y-1 ml-8">
                        <li>Free credits top up to 3 each month — unused credits are kept (up to the 3-credit cap)</li>
                        <li>Free credits never expire as long as your account is active</li>
                        <li>Cache hits (compiling an identical request) do <strong className="text-white">not</strong> consume a credit</li>
                      </ul>
                    </div>

                    <h3 className="text-lg font-semibold text-white">Credit Packs (One-Time Purchase)</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { tier: "Starter", compiles: 3, price: "$7.99", per: "$2.66/compile" },
                        { tier: "Essentials", compiles: 5, price: "$9.99", per: "$2.00/compile" },
                        { tier: "Popular", compiles: 10, price: "$17.99", per: "$1.80/compile", popular: true },
                        { tier: "Power", compiles: 25, price: "$39.99", per: "$1.60/compile" },
                      ].map(pack => (
                        <div key={pack.tier} className={`bg-gray-800 rounded-lg p-4 border text-center ${pack.popular ? "border-primary/50" : "border-primary/20"}`}>
                          {pack.popular && <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Most Popular</p>}
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{pack.tier}</p>
                          <p className="font-bold text-white text-lg mt-1">{pack.price}</p>
                          <p className="text-primary font-medium text-sm">{pack.compiles} compiles</p>
                          <p className="text-xs text-gray-500 mt-1">{pack.per}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-400">Pack credits never expire and are used after your free monthly credits are exhausted. Purchase packs from the <strong className="text-white">Billing → Workflows</strong> tab.</p>

                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">Billing Status Counter</h4>
                      <p className="text-sm text-gray-300">Your current credit balance is always visible <strong className="text-white">above the Compile button</strong> on the Custom Workflows page — so you always know where you stand before compiling. You can also purchase packs directly from the <strong className="text-white">Billing → Workflows</strong> tab.</p>
                    </div>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h4 className="font-semibold text-yellow-400 mb-1">Rate Limit</h4>
                      <p className="text-sm text-gray-300">To prevent abuse, each agency is limited to <strong className="text-white">30 compiles per hour</strong>. If you hit this limit, wait a few minutes before recompiling.</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Real Calls */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Phone className="h-5 w-5 text-primary" />
                      Real Phone Calls — What to Expect
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <p>
                      When a workflow contains a <strong className="text-white">Call</strong> task, it places a genuine outbound call using your configured phone number and AI agent — exactly the same pipeline used for campaigns and inbound calls.
                    </p>

                    <div className="space-y-3">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h4 className="font-semibold text-white mb-2">What happens during a call task</h4>
                        <ol className="space-y-2 text-sm text-gray-400 list-none">
                          {[
                            "The AI agent linked to the call type dials the target phone number",
                            "Answering Machine Detection (AMD) checks if a human or voicemail answered",
                            "If a human answers, the AI agent begins the conversation using the compiled instructions",
                            "The agent captures the required data (e.g., interest level, answers to questions)",
                            "On hang-up, a transcript is generated and the structured result is saved",
                            "The workflow continues to the next task using the captured data",
                          ].map((step, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">{i + 1}</span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid md:grid-cols-2 gap-3">
                        <div className="bg-gray-800 rounded-lg p-4 border border-green-500/20">
                          <h4 className="font-semibold text-green-400 mb-1">When calls work best</h4>
                          <ul className="text-xs text-gray-400 space-y-1">
                            <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-green-400 shrink-0" /> Contact has a phone number in your CRM</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-green-400 shrink-0" /> An AI agent is linked to the call type</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-green-400 shrink-0" /> Telephony connection + outbound number is configured</li>
                          </ul>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-4 border border-yellow-500/20">
                          <h4 className="font-semibold text-yellow-400 mb-1">Fallback (simulated call)</h4>
                          <ul className="text-xs text-gray-400 space-y-1">
                            <li className="flex items-center gap-2"><AlertTriangle className="h-3 w-3 text-yellow-400 shrink-0" /> No phone number on the contact</li>
                            <li className="flex items-center gap-2"><AlertTriangle className="h-3 w-3 text-yellow-400 shrink-0" /> No AI agent linked to the call type</li>
                            <li className="flex items-center gap-2"><AlertTriangle className="h-3 w-3 text-yellow-400 shrink-0" /> No telephony connection configured</li>
                          </ul>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                        <p className="text-sm text-gray-300"><strong className="text-white">Concurrency limits apply:</strong> Call tasks respect your agency's plan concurrency limit (Starter: 2 concurrent calls, Professional: 5). If your limit is reached when a call task fires, the call is queued and placed when a slot opens — inbound callers always get priority.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Tips */}
                <Card className="bg-gray-900 border-gray-800 mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Target className="h-5 w-5 text-primary" />
                      Tips for Great Workflows
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-gray-300 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        {
                          title: "Be specific about who to contact",
                          tip: "Instead of 'contact leads', write 'call the 10 leads tagged as hot in my CRM from this week'. The more precise the contact description, the more accurate the plan.",
                        },
                        {
                          title: "State what you want captured",
                          tip: "Tell the AI what data to collect during calls: 'ask if they're still interested, get their preferred callback time, and note any objections they mention'.",
                        },
                        {
                          title: "Specify the outcome clearly",
                          tip: "'Send me a summary at the end' tells the AI to include a Summary task. 'Book an appointment if yes' tells it to include a decision and booking action.",
                        },
                        {
                          title: "Set a realistic schedule",
                          tip: "For recurring workflows, think about call volume × call duration. 10 calls/day is very different from 100 calls/day — make sure your plan limits match your capacity.",
                        },
                        {
                          title: "Use Edit Mode for tweaks",
                          tip: "After saving, use the Edit button to refine specific parts of a workflow. This is faster and cheaper than deleting and starting over.",
                        },
                        {
                          title: "Check your contacts first",
                          tip: "The AI resolves contact names from your CRM. Make sure key contacts (leads, clients, staff) are added to your Contacts before compiling a workflow that references them.",
                        },
                      ].map((item, i) => (
                        <div key={i} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                          <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                          <p className="text-xs text-gray-400">{item.tip}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-semibold text-green-400 mb-2">Example workflows that work well</h4>
                      <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />"Every Monday at 9am, call all clients with unpaid invoices over 30 days, remind them politely, and notify me with who was reached and who didn't answer."</li>
                        <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />"Call the 5 leads I marked hot yesterday, ask if they're ready to book, and schedule a site visit for anyone who says yes."</li>
                        <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />"Every weekday, check in with today's scheduled customers — confirm they're still available and ask if they have any questions before the job."</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

              </section>
            )}

          </motion.div>
          </main>

          <OnThisPage sectionKey={activeSection} />
        </div>

        <footer className="docs-footer">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-3 text-[13px] sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Callacy AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/" className="transition-colors hover:text-gray-300">Home</Link>
              <Link href="/pricing" className="transition-colors hover:text-gray-300">Pricing</Link>
              <a href="mailto:support@callacy.com" className="transition-colors hover:text-gray-300">Support</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
