import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  ArrowRight, 
  Check, 
  Shield,
  Clock,
  Calendar,
  HeadphonesIcon,
  FileText,
  User,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  Flag,
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  ArrowDown
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
export default function NewLanding() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
const { slug } = useParams();
  useSEO({
    title: "AI Phone Agents for Ecommerce & Retail | Callacy AI",
    description: "AI receptionist for ecommerce and retail that answers every inbound call 24/7, qualifies leads, handles order enquiries, and routes urgent callers to the right team member.",
    canonical: "https://callacy.com/au/industries/e-commerce",
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
 const bottleneckCards = [
  {
    icon: Clock,
    title: "Shoppers calling after hours",
    description:
      "A customer ready to buy at 10 PM will not wait until morning. They will find another store that answers. Callacy keeps your business reachable at all hours without the cost of overnight staff."
  },
  {
    icon: Calendar,
    title: "Time lost on repetitive order enquiries",
    description:
      "Tracking updates, refund policies, delivery windows. These are important to your customer but routine for your team. Callacy handles them instantly so your staff can focus on higher value work."
  },
  {
    icon: Phone,
    title: "Callers hanging up during hold times",
    description:
      "Online shoppers have options. The moment a call sits in a queue or rolls to voicemail, that customer is gone. Callacy answers every call within seconds, every time."
  },
  {
    icon: FileText,
    title: "Staff repeating the same answers all day",
    description:
      "Shipping costs, return windows, product availability, store locations. Callacy handles these questions with precision so your team is not stuck on the phone all day."
  },
  {
    icon: User,
    title: "Slow lead qualification holding back sales",
    description:
      "New customer enquiries take time to qualify manually. Callacy gathers the key details upfront so your sales team only picks up conversations that are ready to convert."
  },
  {
    icon: AlertTriangle,
    title: "Urgent issues getting buried in the queue",
    description:
      "A damaged delivery or a failed payment needs a fast response. Callacy identifies time-sensitive issues and escalates them immediately so nothing slips through."
  }
];
const howItWorks = [
  {
    id: 1,
    title: "A call comes in",
    description:
      "Callacy answers instantly with a professional greeting. No hold time, no voicemail."
  },
  {
    id: 2,
    title: "AI understands the intent",
    description:
      "It identifies whether the caller is a new shopper, an existing customer, or an urgent case using natural ecommerce and retail language."
  },
  {
    id: 3,
    title: "The right action happens",
    description:
      "Enquiry resolved, lead captured in your CRM, or call routed to the right person with full context included."
  }
];

 const healthcareWorkflows = [
  "Order status and tracking updates",
  "Returns, refunds, and exchange requests",
  "Product questions and availability checks",
  "Shipping costs and delivery timeframes",
  "New customer screening and intake",
  "Store and fulfilment centre information",
  "After-hours message taking",
  "Urgent issue escalation",
];

  const integrations = [
  { name: "HubSpot", logo: "📊" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" },
  { name: "Cliniko", logo: "🏥" },
  { name: "Zocdoc", logo: "📋" }
];

 const faqs = [
  {
    question: "Does Callacy understand ecommerce and retail language?",
    answer:
      "Yes. Callacy is trained to handle real customer conversations, not just generic enquiries. It understands common ecommerce terms, order workflows, and the types of questions shoppers ask before and after a purchase."
  },
  {
    question: "Can it qualify new customers before connecting them to sales?",
    answer:
      "Yes. Callacy collects key details upfront such as product interest, budget, and purchase intent, and only passes through leads that match your criteria so your team focuses on buyers who are ready."
  },
  {
    question: "What happens if a call needs a real person?",
    answer:
      "Callacy transfers the call to the right team member instantly, along with a full conversation summary so your staff is already up to speed before they pick up."
  },
  {
    question: "How does Callacy handle customer data securely?",
    answer:
      "All customer information collected during a call is encrypted, stored securely, and only shared with the systems and people you authorise. Callacy operates in line with Australian privacy regulations so your customers can trust their details are always handled responsibly."
  },
  {
    question: "Can we set different routing rules for different teams or product lines?",
    answer:
      "Yes. You can configure routing based on product category, store department, customer type, or time of day to match how your retail or ecommerce operation is structured."
  }
];

 const businessNeeds = [
  {
    icon: Clock,
    title: "Round the Clock Answering",
    description:
      "Every call is answered, day or night."
  },
  {
    icon: CalendarCheck,
    title: "Live Order and Booking Support",
    description:
      "Enquiries handled directly, with no back and forth."
  },
  {
    icon: MessageSquare,
    title: "New Customer Intake",
    description:
      "Key information collected before the call reaches your team."
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description:
      "Built to handle customer information responsibly."
  },
  {
    icon: PhoneIncoming,
    title: "Smart Call Routing",
    description:
      "Callers connected to the right person or department automatically."
  },
  {
    icon: AlertCircle,
    title: "Urgent Issue Escalation",
    description:
      "High priority calls identified and escalated without delay."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        
        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">E-commerce</li>
          </ol>
        </nav>

        <section className="py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                E-commerce
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-red-600 mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Ecommerce</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Running an online store means your customers expect answers fast, around the clock. Callacy gives your ecommerce and retail business a dedicated virtual receptionist that picks up every call, qualifies every enquiry, and keeps your orders flowing without growing your team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </a>
              
              </div>
            </motion.div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7 Coverage</span>
              </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Always available, even outside business hours</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">0.2s Pickup Time</span>
              </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-yellow-600 font-medium">No call goes unanswered</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">98% Accuracy</span>
              </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Reliable conversations on every interaction</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Hero Section with Bottleneck */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
               Your Support Team Cannot Handle It All
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               Ecommerce moves fast. But when your staff are constantly fielding calls about order status, returns, and product questions, they have no time left for the work that actually grows the business. These are the pressure points most online stores deal with every single day.
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
                const grad = gradients[index % gradients.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-white/[0.03] p-7 border border-gray-200 dark:border-white/10 rounded-3xl hover:border-red-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{card.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{card.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>
              
          <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Callacy Does for Your Store</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
                const grad = gradients[index % gradients.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-white/[0.03] p-7 border border-gray-200 dark:border-white/10 rounded-3xl hover:border-red-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <need.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{need.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>
         <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">Callacy vs In-House Support</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">Callacy AI</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Around the clock availability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Pickup under one second</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Handles any call volume</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Consistent quality on every call</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Fraction of a full-time hire</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Trained on ecommerce and retail language</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-400 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-red-700">
                  <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">In-House Team</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Office hours only</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Variable, often with hold time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited by staff numbers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Varies by staff and workload</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Full salary, super, and leave</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Varies by individual</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        {/* Automated Call Flow */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
             
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-4 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              > <h2 className="text-3xl sm:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">Your AI Receptionist Handles Every Call Professionally</span>
              </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-blue-600 font-medium">Natural conversation flow</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Customers speak freely without rigid phone menus or robotic prompts. Callacy understands ecommerce and retail language and responds the way a trained support agent at your store would.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-purple-600 font-medium">Intelligent routing</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Each call is automatically connected to the right team member based on what the customer actually needs.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-green-600 font-medium">Seamless integration</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Callacy connects with your existing ecommerce platforms and CRM tools so every call outcome is captured instantly, with no manual data entry required.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-transparent rounded-2xl p-8 border border-gray-200 dark:border-gray-700 h-full flex flex-col justify-center"
              >
                <h3 className="text-xl font-bold text-center mb-8">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Automated Call Flow</span>
                </h3>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <PhoneIncoming className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">
                      <span className="text-blue-600 font-medium">Incoming Call</span>
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">A customer calls your store.</p>
                  </div>
                  
                  <div className="flex justify-center">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">
                      <span className="text-purple-600 font-medium">AI Logic</span>
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Callacy listens, identifies the intent, and selects the right response path.</p>
                  </div>
                  
                  <div className="flex justify-center">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CalendarCheck className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">
                      <span className="text-green-600 font-medium">Outcome</span>
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">An order is updated, a message is logged, or the call is transferred to the right team member with full context.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step, index) => {
                const palette = [
                  { color: "text-rose-600 dark:text-rose-400",    bg: "bg-rose-50 dark:bg-rose-950/30",    border: "border-rose-200 dark:border-rose-900",    glow: "group-hover:shadow-rose-500/30" },
                  { color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-950/30", border: "border-violet-200 dark:border-violet-900", glow: "group-hover:shadow-violet-500/30" },
                  { color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/30", border: "border-emerald-200 dark:border-emerald-900", glow: "group-hover:shadow-emerald-500/30" },
                  { color: "text-blue-600 dark:text-blue-400",     bg: "bg-blue-50 dark:bg-blue-950/30",     border: "border-blue-200 dark:border-blue-900",     glow: "group-hover:shadow-blue-500/30" },
                ];
                const p = palette[index % palette.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-center group"
                >
                  <div className={`w-16 h-16 rounded-full ${p.bg} border ${p.border} flex items-center justify-center text-xl font-mono font-bold ${p.color} mb-6 mx-auto shadow-md ${p.glow} group-hover:shadow-lg group-hover:scale-105 transition-all duration-300`}>
                    {String(step.id).padStart(2, "0")}
                  </div>
                  <h3 className={`text-xl font-semibold mb-4 ${p.color}`}>{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Built for Ecommerce Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Handles the Full Range of Ecommerce and Retail Enquiries</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthcareWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4"></div>
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Connects With the Tools You Already Use
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Easy integration with the platforms your ecommerce and retail store already relies on.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-lg border border-gray-700 flex items-center justify-center text-2xl">
                    {integration.logo}
                  </div>
                  <span className="font-medium">{integration.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-transparent transition-colors"
                  >
                    <h3 className="text-lg font-medium pr-4">{faq.question}</h3>
                    <div className="flex-shrink-0">
                      {expandedFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      )}
                    </div>
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Hero Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Your Store Deserves Better Than a Missed Call
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every unanswered call is a customer who needed help and did not get it from you. Let Callacy handle the phones so your team can focus on growing your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
                  </Button>
                </a>
              </div>
              
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>HIPAA Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
          <PublicFooter/>
      </div>
    </>
  );
}