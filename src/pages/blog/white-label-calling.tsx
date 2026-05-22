import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  ArrowRight, 
  Check, 
  MessageSquare,
  Users,
  TrendingUp,
  Zap,
  Headphones,
  Clock,
  Shield,
  BarChart3,
  Palette,
  CreditCard,
  Building2,
  Layers,
  Globe,
  DollarSign
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "White Label AI Calling Platform | Launch Your Own AI Agent | Callacy",
  "description": "Learn about Callacy's White Label Calling solution, which lets agencies and businesses offer AI phone agent services under their own brand. Customize the platform, manage clients with ease, and leverage built-in billing.",
  "url": "https://callacy.com/au/blog/white-label-calling",
  "datePublished": "2025-02-15",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.webp" } },
  "image": "https://callacy.com/logo.webp"
};

export default function WhiteLabelCalling() {
  return (
    <>
      <title>White Label AI Calling Platform | Launch Your Own AI Agent | Callacy</title>
      <meta name="description" content="Learn about Callacy's White Label Calling solution, which lets agencies and businesses offer AI phone agent services under their own brand. Customize the platform, manage clients with ease, and leverage built-in billing to create new revenue streams with AI calls." />
      <link rel="canonical" href="https://callacy.com/au/blog/white-label-calling" />
      <meta property="og:title" content="White Label AI Calling Platform | Launch Your Own AI Agent | Callacy" />
      <meta property="og:description" content="Launch your own branded AI calling platform. Callacy's white-label solution gives agencies full customization, unlimited sub-accounts, and built-in billing." />
      <meta property="og:url" content="https://callacy.com/au/blog/white-label-calling" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="White Label AI Calling Platform | Launch Your Own AI Agent | Callacy" />
      <meta name="twitter:description" content="Launch your own AI phone agent service under your brand. Full platform customization, unlimited clients, and built-in billing for agencies." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-rose-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-600 dark:text-pink-400 text-sm font-medium mb-6">
                <Building2 className="w-4 h-4" />
                Agency & Reseller Solution
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                White Label Calling –{" "}
                <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent">
                  Your Brand, Our AI
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Offer Callacy's AI phone agent platform as if it were your own product. Rebrand the entire calling solution — from dashboard to call prompts — so it reflects your company's brand, not ours. Perfect for agencies, BPOs, and software companies.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-pink-500 to-rose-500 hover:opacity-90 text-lg px-8 py-6">
                    Launch Your AI Brand
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Full customization</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Built-in billing</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                What is{" "}
                <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  White Label Calling?
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                It means offering Callacy's AI phone agent platform as if it were your own product. With white labeling, you can rebrand the entire calling solution — from the dashboard interface to the call prompts — so that it reflects your company's brand, not Callacy's. Essentially, Callacy does the heavy lifting (the AI tech, the telephony, the integrations), and you get to package it as "[Your Company] AI Call Assistant."
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-red-500/10 rounded-2xl border border-pink-500/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                Your clients will perceive it as your proprietary system — building trust and loyalty with your brand.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Features of Callacy's White Label Support
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Palette, title: "Full Platform Customization", desc: "Custom domain, branding, logos, colors — your clients see your brand everywhere" },
                { icon: Users, title: "Unlimited Sub-Accounts", desc: "Manage all your clients from one master account with separate workspaces" },
                { icon: CreditCard, title: "Integrated Billing & Rebilling", desc: "Stripe integration for automatic client billing with usage tracking" },
                { icon: MessageSquare, title: "Custom Voice & Persona", desc: "Tailor AI agents to each brand's unique voice and personality" },
                { icon: Shield, title: "White-Labeled Documentation", desc: "User guides and marketing materials with your branding" },
                { icon: Layers, title: "GoHighLevel Integration", desc: "Seamless integration with popular agency tools" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-4 rounded-xl bg-pink-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-pink-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Why White Label AI Calling is a Game-Changer
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: DollarSign, title: "New Revenue Stream", desc: "Offer cutting-edge AI phone agents as a high-margin service" },
                { icon: Zap, title: "No Development Needed", desc: "Skip years of R&D — go straight to marketing and selling" },
                { icon: Globe, title: "Scale Without Worry", desc: "Cloud infrastructure handles any volume of clients and calls" },
                { icon: Building2, title: "Own the Relationship", desc: "Clients associate service quality with your brand" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-pink-500/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-pink-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Real-World Illustration
              </h2>
            </motion.div>

            <div className="p-8 bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-red-500/10 rounded-2xl border border-pink-500/20">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-xl font-semibold mb-4 text-center">BrightSky Marketing Agency</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>Let's say you run "BrightSky Marketing Agency" that serves real estate businesses. You decide to add AI phone agents as a service, calling it <strong>"BrightSky 24/7 Receptionist."</strong></p>
                  <ul className="space-y-3 list-disc list-inside">
                    <li>Your real estate clients log into a portal at <span className="text-pink-600 dark:text-pink-400">receptionist.brightsky.com</span> with your branding</li>
                    <li>One of your clients has 10 agents in their brokerage — you create sub-users for each, all manageable through your interface</li>
                    <li>The AI answers calls as <em>"Thank you for calling [Client Realty Group], how can I help?"</em></li>
                    <li>End of month, your Stripe auto-charges each brokerage based on their usage</li>
                    <li>You get tidy revenue without manual invoicing, and you pay Callacy's wholesale cost</li>
                    <li>Your clients tell others how innovative BrightSky is — free word-of-mouth marketing!</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Flexibility & Profit Control
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-2 text-pink-600 dark:text-pink-400">Set Your Own Pricing</h3>
                <p className="text-muted-foreground">You control your profit margins. Maybe Callacy charges you per minute and you bill per lead or per appointment — you can come up with creative packages.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-2 text-rose-600 dark:text-rose-400">Unlimited Growth</h3>
                <p className="text-muted-foreground">Unlimited subaccounts means your growth isn't artificially limited. If one client suddenly scales up usage massively, you handle it without negotiating new terms.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/blog/ai-call-routing">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-pink-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-pink-500 transition-colors">AI Call Routing</h3>
                      <p className="text-sm text-muted-foreground">Smartly direct every call</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-pink-500 transition-colors" />
                  </div>
                </div>
              </Link>
              <Link href="/blog/voice-based-automation">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-pink-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-pink-500 transition-colors">Voice-Based Automation</h3>
                      <p className="text-sm text-muted-foreground">Let your voice drive workflow</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-pink-500 transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Want to Become an AI Hero Under Your Own Brand?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              With Callacy's white-label calling, you can launch your very own AI phone agent service in no time. Win new clients, boost revenue, and deliver cutting-edge voice AI — all without building a thing.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Contact Us for White-Label Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
