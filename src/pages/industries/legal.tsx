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

export default function LawFirm() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const { slug } = useParams();

  useSEO({
    title: "AI Phone Agents for Law Firms | Callacy AI",
    description: "Never miss a client call or consultation booking again. Callacy AI receptionist answers every call 24/7, qualifies leads, books consultations, and keeps your firm running without adding to your payroll.",
    canonical: "https://callacy.com/au/industries/law-firm",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Potential clients calling after hours",
      description:
        "Someone searching for legal help at 9 PM will call the first firm that answers. If that's not you, it's your competitor. Callacy keeps your firm reachable at all hours without any after-hours staff."
    },
    {
      icon: Calendar,
      title: "Time lost on scheduling calls",
      description:
        "Booking a consultation shouldn't take three phone calls. Callacy handles the full scheduling process and adds the appointment to your calendar automatically."
    },
    {
      icon: Phone,
      title: "Prospects hanging up during hold times",
      description:
        "People looking for legal representation are not going to wait on hold. The moment a call goes unanswered or is routed to a queue, you're losing business."
    },
    {
      icon: FileText,
      title: "Staff spending the day on repeat questions",
      description:
        "Directions to the office, consultation fees, and which areas of law you cover. These questions deserve a quick answer, not your senior staff's attention."
    },
    {
      icon: User,
      title: "Intake bottlenecks slowing everything down",
      description:
        "New client qualification takes time when done manually. Callacy gathers key details upfront so your attorneys speak only with clients who are the right fit."
    },
    {
      icon: AlertTriangle,
      title: "Critical calls buried in a busy queue",
      description:
        "Not every call is routine. When a client has a time-sensitive legal matter, delays are not acceptable. Urgent calls get flagged and escalated right away."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "A call comes in",
      description:
        "Callacy answers instantly with a professional greeting. No hold, no voicemail"
    },
    {
      id: 2,
      title: "AI understands the intent",
      description:
        "It identifies whether the caller is a new prospect, existing client, or urgent matter using natural legal language."
    },
    {
      id: 3,
      title: "The right action happens",
      description:
        "Consultation booked, lead captured in CRM, or call routed to the right attorney with full context."
    }
  ];

  const lawFirmWorkflows = [
    "Initial consultation booking and rescheduling",
    "New client screening and intake",
    "Practice area and fee inquiries",
    "Directions, parking, and office information",
    "Existing client follow-up routing",
    "Document submission guidance",
    "After-hours message taking",
    "Urgent matter escalation"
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
      question: "Does Callacy understand legal terminology?",
      answer:
        "Yes. Callacy is trained to handle real legal conversations, not just generic inquiries. It understands common legal terms, practice areas, and the types of questions clients typically ask before engaging a firm."
    },
    {
      question: "Can it qualify new clients before booking them in?",
      answer:
        "Absolutely. Callacy can ask the right screening questions upfront, such as the nature of the legal matter, urgency, and location — so your attorneys only take calls with genuinely suitable clients."
    },
    {
      question: "What happens if a call needs a real person?",
      answer:
        "Callacy knows when to hand it over. If a call requires attorney input or becomes too complex, it transfers the call or flags it for immediate follow-up, depending on your preferences."
    },
    {
      question: "How does Callacy handle confidential information?",
      answer:
        "All conversations are processed with strict data security standards. Callacy is built to handle sensitive legal information responsibly and in line with relevant compliance requirements."
    },
    {
      question: "Can we set different routing rules for different attorneys?",
      answer:
        "Yes. Routing is fully configurable. You decide which calls go to which team member, when live transfers happen, and how after-hours calls are handled."
    },
    {
      question: "How long does setup take?",
      answer:
        "Most firms are up and running within a few days. The onboarding process is straightforward, and your dedicated setup team walks you through every step."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "Round-the-Clock Answering",
      description:
        "Every Call is answered, day or night."
    },
    {
      icon: CalendarCheck,
      title: "Live Appointment Booking",
      description:
        "Consultations are scheduled directly in your system with no back-and-forth."
    },
    {
      icon: MessageSquare,
      title: "New Client Intake",
      description:
        "Key information collected before the Call even reaches your team."
    },
    {
      icon: Shield,
      title: "Smart Call Routing",
      description:
        "Callers are automatically connected to the right attorney or department."
    },
    {
      icon: PhoneIncoming,
      title: "Urgent Matter Escalation",
      description:
        "High-priority calls are identified and escalated without delay."
    },
    {
      icon: AlertCircle,
      title: "Secure by Design",
      description:
        "Built to handle confidential legal information responsibly."
    }
  ];

  return (
    <>
      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
        
        {/* Top Hero Section */}
        <section className="py-20 mt-16 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  AI Receptionist for Law Firms
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Running a law firm means every call counts. A missed call is not just an inconvenience — it is a client who has moved on. Callacy gives your firm a dedicated virtual receptionist that picks up every call, qualifies every lead, and keeps your schedule full without adding to your payroll.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-4">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7 Coverage</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">Always available, even outside office hours</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">0.2s Pickup Time</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">No ring goes unanswered</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">98% Accuracy</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">Dependable conversations on every call</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bottleneck Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <p className="text-red-500 text-sm font-medium mb-4">THE PROBLEM</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Your Front Desk Cannot Do It All
              </h2>
              <p>Legal work demands focus. But when your staff is constantly fielding calls, transferring lines, and manually booking appointments, the real work suffers. These are the pressure points most law firms deal with every day:</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-red-500 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

     

        {/* ── Feature Showcase 2 ── */}
       

        {/* ── Feature Showcase 3 ── */}
        

        {/* Business Needs */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Callacy Does for Your Firm</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-lg bg-red-50 dark:bg-red-900/20/10 flex items-center justify-center mb-4">
                    <need.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{need.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI vs Traditional */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Callacy vs In-House Reception
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-700 mb-6">Callacy AI</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Around the clock availability</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Pickup under one second</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Handles any call volume</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Same quality on every call</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Fraction of a full-time hire</div>
                </div>
              </motion.div>

              <motion.div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-700 mb-6">In-House Team</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Office hours only</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Variable, often with hold time</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Limited by staff numbers</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Varies by staff and workload</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Full salary, super, and leave</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Automated Call Flow */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-5xl font-bold mb-8">
                  Your AI Receptionist Handles Every Call Professionally
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Natural conversation flow</h4>
                      <p className="text-gray-600 dark:text-gray-300">clients speak freely without rigid menus or robotic prompts. Callacy understands legal context and responds the way a professional at your firm would.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Intelligent routing</h4>
                      <p className="text-gray-600 dark:text-gray-300">Each Call is automatically routed to the right attorney or team member based on the caller's needs.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Seamless integration</h4>
                      <p className="text-gray-600 dark:text-gray-300">Callacy connects with your existing practice management software, so every call outcome is captured instantly, no manual entry needed.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Automated Call Flow Visual */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-center mb-8 text-purple-600">Automated Call Flow</h3>
                <div className="space-y-6 text-center">
                  <div>
                    <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <PhoneIncoming className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-medium">Incoming Call</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300"> A client calls your firm.</p>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400 mx-auto" />
                  <div>
                    <div className="w-20 h-20 bg-purple-50 dark:bg-purple-900/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-medium">AI Logic</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Callacy listens, identifies the intent, and selects the right response path.</p>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400 mx-auto" />
                  <div>
                    <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <CalendarCheck className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-medium">Outcome</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">A consultation is booked, a message is logged, or the Call is transferred to the right person.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">How Callacy Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step, index) => (
                <motion.div key={index} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
                  <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-900/20 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflows */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">Handles the Full Range of Legal Inquiries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {lawFirmWorkflows.map((workflow, index) => (
                <div key={index} className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-red-500 transition-colors">
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4"></div>
                  <p className="font-medium">{workflow}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Connects With the Tools You Already Use</h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-12">Easy integration with the platforms your law firm already relies on.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((item, index) => (
                <div key={index} className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl flex items-center gap-4 hover:border-gray-400 transition-colors">
                  <div className="text-3xl">{item.logo}</div>
                  <span className="font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 dark:bg-gray-800"
                  >
                    <h3 className="font-medium pr-6">{faq.question}</h3>
                    {expandedFaq === index ? <ChevronUp /> : <ChevronDown />}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6 text-gray-600 dark:text-gray-300">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">Your Firm Deserves Better Than a Missed Call</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
              Every unanswered call is a person who needed legal help and didn't get it from you. Let Callacy handle the phones so your attorneys can focus on what they do best.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-10 py-4 text-lg">
                Start Free Trial
              </Button>
            </a>
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}