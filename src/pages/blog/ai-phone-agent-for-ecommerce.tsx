import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Check, 
  ShoppingCart,
  Phone,
  Clock,
  Package,
  RotateCcw,
  MessageSquare,
  DollarSign,
  Globe,
  Users,
  TrendingUp
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "AI Phone Agent for eCommerce | 24/7 Order & Support Calls",
  "description": "Learn how Callacy's AI phone agent boosts eCommerce customer support. Handle order status calls, returns, FAQs, and more with human-like service.",
  "url": "https://callacy.com/blog/ai-phone-agent-for-ecommerce",
  "datePublished": "2025-01-05",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.png" } },
  "image": "https://callacy.com/logo.png"
};

export default function AIPhoneAgentForEcommerce() {
  return (
    <>
      <title>AI Phone Agent for eCommerce | 24/7 Order & Support Calls</title>
      <meta name="description" content="Learn how Callacy's AI phone agent boosts eCommerce customer support. It can handle order status calls, returns, FAQs, and more over the phone with human-like service. Improve customer satisfaction and never miss a sales call with AI." />
      <link rel="canonical" href="https://callacy.com/blog/ai-phone-agent-for-ecommerce" />
      <meta property="og:title" content="AI Phone Agent for eCommerce | 24/7 Order & Support Calls" />
      <meta property="og:description" content="Callacy's AI phone agent handles order status calls, returns, FAQs, and more with human-like service. Never miss an eCommerce sales call again." />
      <meta property="og:url" content="https://callacy.com/blog/ai-phone-agent-for-ecommerce" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AI Phone Agent for eCommerce | 24/7 Order & Support Calls" />
      <meta name="twitter:description" content="AI phone support for your online store — handle orders, returns, and FAQs 24/7 with human-like conversation." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-purple-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-6">
                <ShoppingCart className="w-4 h-4" />
                AI for eCommerce
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                AI Phone Agent for eCommerce –{" "}
                <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Better Customer Service by Phone
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Phone calls remain a critical touchpoint for many customers. Callacy's AI phone agent provides fast, helpful voice support without the traditional call center overhead – handling order status calls, returns, FAQs, and more.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-violet-500 to-purple-600 hover:opacity-90 text-lg px-8 py-6">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> No credit card required</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Setup in 5 minutes</span>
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
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Industry Overview</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Online stores often focus on digital channels (email, chatbots, social media) for customer support, but phone calls remain critical. Shoppers might call to ask about a product, check an order status, or resolve an issue with a purchase.
              </p>
              <p className="text-lg text-muted-foreground mt-4">
                Many growing eCommerce brands struggle with phone support because hiring and training call center agents is costly, and 24/7 coverage is difficult. According to customer service research, around 75% of consumers believe calling is the quickest way to get a response, and a significant portion will abandon a brand after a single bad support experience.
              </p>
            </motion.div>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Common eCommerce Phone Call Scenarios</h2>
              <p className="text-lg text-muted-foreground">The calls your customers are making every day</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Package,
                  title: "\"Where is my order?\"",
                  desc: "This is probably the number one question. Customers call to track shipments if they're delayed or if they didn't get a tracking link.",
                  color: "from-violet-500 to-purple-500"
                },
                {
                  icon: MessageSquare,
                  title: "Product Questions",
                  desc: "Especially for higher-value or complex products, customers might have pre-sale questions. E.g., \"Does this gadget work with XYZ?\" or \"What size should I get?\"",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: RotateCcw,
                  title: "Returns & Refunds",
                  desc: "Calls about how to return an item, status of a refund, or problems with a product.",
                  color: "from-amber-500 to-orange-500"
                },
                {
                  icon: Users,
                  title: "Account Issues",
                  desc: "Password resets (sometimes people call if they're not tech-savvy), or issues using a coupon code, etc.",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Phone,
                  title: "Complaints",
                  desc: "An angry customer might call to vent about something gone wrong – needs de-escalation and quick resolution.",
                  color: "from-red-500 to-rose-500"
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">How Callacy's AI Enhances eCommerce Phone Support</h2>
              <p className="text-lg text-muted-foreground">Premium customer support without the premium cost</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  icon: Package,
                  title: "Instant Order Status & Tracking Info",
                  desc: "Callacy integrates with your order management system or tracking APIs. When a customer calls with an order number, the AI immediately gives a status update: \"Your order #12345 was shipped on Oct 1 and is expected to be delivered tomorrow. The latest tracking update from FedEx says 'Out for delivery'.\" If there's an issue, the AI can apologize and offer next steps.",
                  color: "from-violet-500 to-purple-500"
                },
                {
                  icon: Clock,
                  title: "24/7 Sales Line",
                  desc: "With an AI agent, your sales line is always open. If someone has a product question at 11 PM, the AI can handle it. \"Does this TV support 220V power?\" – if you've fed product data into the AI, it can answer immediately. This helps convert sales that might otherwise wait or never happen.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: RotateCcw,
                  title: "Automating Returns and FAQs",
                  desc: "\"How do I return this item?\" The AI walks them through: \"I see you ordered a pair of shoes. Our return policy allows returns within 30 days. I can email you a return shipping label right now. Shall I send it to the email on file?\" All without waiting for a human agent.",
                  color: "from-amber-500 to-orange-500"
                },
                {
                  icon: Users,
                  title: "Personalized Service at Scale",
                  desc: "Because the AI can access customer data, it can greet customers by name and tailor responses. \"I see you've ordered from us 3 times this year, thank you! Are you calling about a recent order or a new inquiry?\" This level of personal touch, delivered consistently, can rival or exceed human agent service.",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: TrendingUp,
                  title: "Handling High Call Volumes",
                  desc: "During peak seasons (holidays, big sales), call volumes spike. Instead of hiring seasonal call center staff, Callacy's AI can handle a surge of simultaneous calls without customers hearing a busy tone or waiting on hold. The AI doesn't get overwhelmed – every caller gets immediate attention.",
                  color: "from-purple-500 to-pink-500"
                },
                {
                  icon: DollarSign,
                  title: "Cost Savings and Consistency",
                  desc: "Using AI drastically reduces the need for large support teams. The AI won't accidentally give a wrong answer or \"go off script.\" It delivers consistent, brand-approved information every time. You also save costs on training and turnover – the AI knowledge can be updated centrally when policies change.",
                  color: "from-indigo-500 to-blue-500"
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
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
              className="mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Use Case: Flash Sale Frenzy</h2>
              <div className="p-8 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-2xl border border-violet-200 dark:border-violet-800">
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Your eCommerce store runs a flash sale and hundreds of orders flood in. The next day, calls are pouring in with people asking if their order went through (because the site was slow) and when it will ship.
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Callacy's AI handles them in parallel: "Let me check your order status... Yes, your order for 3 items is confirmed. It's being prepared for shipment and you'll get an email with tracking by tomorrow."
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Another caller asks about applying two coupons; the AI explains the policy (only one coupon at a time). Another wants to return something from last week – the AI emails them a label. Meanwhile, your small human support team is focusing on a few complex cases.
                </p>
                <p className="text-lg font-medium text-violet-700 dark:text-violet-300">
                  Result: Customers got immediate answers and action for 90% of issues, and overall customer satisfaction remains high despite the sale rush.
                </p>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Benefits for eCommerce</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Improved Response Times", desc: "No hold – AI picks up immediately, which can boost CSAT (customer satisfaction scores) and even conversion rates (quick answers lead to more sales)." },
                { title: "Global Support", desc: "If you sell internationally, AI can greet in their language and at their local time – no need to staff 24-hour multilingual call centers." },
                { title: "Actionable Insights", desc: "Every interaction is logged. You can analyze what customers ask the AI most, which informs what site info to improve or what products to tweak." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-center mt-8 text-lg text-slate-700 dark:text-slate-300">
              You get happier customers who feel taken care of, which leads to repeat business and positive reviews, all while keeping operational costs in check.
            </p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-violet-500 to-purple-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Give your online customers the instant, around-the-clock service they expect
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Start your free trial of Callacy or book a demo to see how an AI phone agent can elevate your eCommerce support. Turn customer service into a competitive advantage – with Callacy handling your calls, you'll never miss a chance to make a customer smile (and buy again).
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
