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
  PhoneIncoming
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";

export default function HealthcareIndustry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Healthcare Providers | Callacy AI",
    description: "Transform your medical practice with a 24/7 AI receptionist built for Australian healthcare providers. Every patient call is answered with accuracy, warmth, and speed.",
    canonical: "https://callacy.com/industries/healthcare",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed after-hours calls",
      description: "Health concerns do not follow business hours. Our medical AI receptionist answers every call, even at 2 AM, so patients always reach a helpful voice when they need it most."
    },
    {
      icon: Calendar,
      title: "Manual appointment booking",
      description: "Put an end to back-and-forth phone tag. The AI books appointments directly into your practice management software with no double-bookings and no manual data entry."
    },
    {
      icon: Phone,
      title: "Long hold times",
      description: "Patients hang up when they are kept waiting. With instant pickup, every caller gets a response right away, no hold music, and no frustration."
    },
    {
      icon: FileText,
      title: "Repetitive question overload",
      description: "Clinic hours, location, billing, Medicare, private health cover. The AI handles all recurring questions so your staff can focus on delivering actual patient care."
    },
    {
      icon: User,
      title: "Front desk overload",
      description: "Staff burnout is a real problem in Australian healthcare settings. Let the AI manage high call volumes so your reception team has the capacity to do their best work."
    },
    {
      icon: AlertTriangle,
      title: "Urgent calls are going unnoticed",
      description: "Emergencies demand fast action. Critical calls are identified instantly and escalated to the right staff member without any delay."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "AI answers every incoming call",
      description: "No hold music. No voicemail. Just a professional, friendly greeting on the very first ring."
    },
    {
      id: 2,
      title: "Understands intent and responds naturally",
      description: "Powered by advanced conversational AI that handles real medical language and responds the way a skilled receptionist would."
    },
    {
      id: 3,
      title: "Books, routes, or resolves in real time",
      description: "Direct integration with your scheduling tools and clinical software means every call produces a real outcome, not just a note."
    }
  ];

  const healthcareWorkflows = [
    "Appointment booking and rescheduling",
    "Prescription refill inquiries",
    "Billing and payment questions",
    "New patient qualification",
    "Emergency call routing",
    "Follow-up reminders",
    "Health fund verification questions",
    "General FAQ handling"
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
      question: "Can Callacy book appointments directly into our system?",
      answer: "Yes. Callacy integrates with most Australian medical booking platforms via native API connections or Zapier, so appointments are confirmed in real time without manual entry."
    },
    {
      question: "How are urgent medical calls handled?",
      answer: "The AI is trained to detect urgency signals in the caller's language and tone. Any call flagged as critical is immediately escalated to the appropriate staff member or on-call clinician."
    },
    {
      question: "Is patient information secure?",
      answer: "Absolutely. Callacy is built to meet strict healthcare data standards, including HIPAA-ready infrastructure and enterprise-grade encryption to protect all patient information."
    },
    {
      question: "How does it handle after-hours calls?",
      answer: "After-hours calls are answered the same way as daytime calls. The AI greets the patient, assists with their inquiry, takes a detailed message, or routes the call based on urgency level."
    },
    {
      question: "Can calls be routed to specific staff?",
      answer: "Yes. You can configure custom routing rules so calls are directed to the right doctor, department, or team member based on the patient's need."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description: "Complete coverage so no patient ever goes unanswered, day or night."
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description: "Automated booking that syncs directly with your clinical software."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description: "The AI identifies call urgency and routes each one to the right person."
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Enterprise-level security built to protect sensitive patient information."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description: "Instant pickup on every single call — no hold music, no frustration."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description: "High-priority situations escalate the moment they are identified."
    }
  ];

  return (
    <>
      <title>AI Receptionist for Healthcare Providers | Callacy AI</title>
      <meta name="description" content="Transform your medical practice with a 24/7 AI receptionist built for Australian healthcare providers. Every patient call is answered with accuracy, warmth, and speed." />
      
      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
        
        {/* Trust Header */}
       

        {/* Hero Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Healthcare Calls Shouldn't Slow Down Your Team
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Phone lines are the backbone of every Australian medical practice, but they are also the number one source of front desk pressure. Here is where most clinics lose patients and valuable time.
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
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

        {/* Conversation Examples */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800 text-black dark:text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Automate Routine Calls and Capture What Matters</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Missing a call can mean losing a patient to another practice down the street. Callacy ensures no caller is left waiting.
              </p>
            </motion.div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6"
              >
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 w-6 mt-1">P</span>
                    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200 flex-1">
                      What time is my appointment tomorrow?
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-xs font-semibold text-red-500 w-6 mt-1">C</span>
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200 flex-1">
                      Your appointment is confirmed for 10:30 AM tomorrow with Dr. Nguyen. Would you like a reminder sent to your mobile?
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6"
              >
                <p className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wide">Take Messages with 99.8% Transcription Accuracy</p>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 w-6 mt-1">P</span>
                    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200 flex-1">
                      I need to reschedule my appointment. I am not able to make it on Friday.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-xs font-semibold text-red-500 w-6 mt-1">C</span>
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200 flex-1">
                      No problem at all. I have marked this as urgent and will arrange for a team member to call you back within the hour to lock in a new time.
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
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
              {howItWorks.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-900/20 text-white flex items-center justify-center text-2xl font-bold mb-6 mx-auto">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Built for Real Healthcare Workflows */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Australian Healthcare Workflows</h2>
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

        {/* Everything Your Business Needs */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Practice Needs</h2>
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

        {/* Comparison Table */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800 text-black dark:text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">AI Healthcare Receptionist vs Traditional Reception Team</h2>
            </motion.div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="grid grid-cols-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="p-4 font-semibold text-gray-700 dark:text-gray-200">Feature</div>
                <div className="p-4 font-semibold text-red-500 text-center">Callacy AI</div>
                <div className="p-4 font-semibold text-gray-500 dark:text-gray-400 text-center">Traditional Team</div>
              </div>
              {[
                { feature: "Availability", ai: "24/7, unlimited capacity", traditional: "Limited to business hours" },
                { feature: "Response Time", ai: "Instant pickup under 1 second", traditional: "Hold times and engaged tones" },
                { feature: "Scalability", ai: "Grows with your practice", traditional: "Capped by headcount" },
                { feature: "Reliability", ai: "No sick days, no staff turnover", traditional: "Affected by absences and resignations" },
                { feature: "Cost", ai: "Up to 90% lower running costs", traditional: "Ongoing salary and overhead expenses" },
              ].map((row, index) => (
                <div key={index} className={`grid grid-cols-3 border-b border-gray-100 dark:border-gray-800 ${index % 2 === 0 ? "" : "bg-gray-50 dark:bg-gray-800/50"}`}>
                  <div className="p-4 text-sm font-medium text-gray-700 dark:text-gray-200">{row.feature}</div>
                  <div className="p-4 text-sm text-green-700 text-center flex items-center justify-center gap-1">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {row.ai}
                  </div>
                  <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">{row.traditional}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Works With Your Existing Tools
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy integrates seamlessly with the software your clinic already relies on.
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
                  <div className="w-12 h-12 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-2xl">
                    {integration.logo}
                  </div>
                  <span className="font-medium">{integration.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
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
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-gray-800 transition-colors"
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

        {/* CTA Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Stop Missing Calls That Matter
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Every missed call is a missed patient and a missed opportunity to grow your practice. With Callacy's AI receptionist for healthcare providers across Australia, your clinic stays accessible, responsive, and professional at every hour of the day.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-lg px-8 py-6">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <p className="text-sm text-gray-400 mt-4">GDPR Compliant · HIPAA Ready · 24/7 Support</p>
          </div>
        </section>
      </div>
    </>
  );
}