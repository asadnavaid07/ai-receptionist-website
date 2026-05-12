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
  ChevronUp
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";

export default function HealthcareIndustry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Phone Agents for Healthcare | Callacy AI",
    description: "Transform your healthcare practice with AI phone agents. Handle appointments, reduce wait times, and ensure 24/7 patient care with HIPAA-compliant AI calling.",
    canonical: "https://callacy.com/industries/healthcare",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed after-hours calls",
      description: "Patient needs don't stop at 5 PM. AI answers every call instantly."
    },
    {
      icon: Calendar,
      title: "Manual appointment booking",
      description: "Relieve your staff from phone tag. AI syncs directly with your PMS."
    },
    {
      icon: Phone,
      title: "Long hold times",
      description: "Frustrated patients hang up. AI provides zero-wait-time service."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ overload",
      description: "Automate answers for billing, location, and hours."
    },
    {
      icon: User,
      title: "Reception overload",
      description: "Prevent burn-out by letting AI handle the front-line volume."
    },
    {
      icon: AlertTriangle,
      title: "Urgent calls missed",
      description: "Instantly identify emergencies and route them to staff."
    }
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
      answer: "Yes, Callacy integrates with most medical booking systems via API or Zapier to handle scheduling in real-time."
    },
    {
      question: "How are urgent medical calls handled?",
      answer: "Callacy instantly identifies urgent calls based on keywords and caller behavior, immediately routing them to on-call staff or emergency contacts."
    },
    {
      question: "Is patient information secure?",
      answer: "Absolutely. Callacy is HIPAA compliant with end-to-end encryption, secure data storage, and strict access controls to protect patient privacy."
    },
    {
      question: "How does it handle after-hours calls?",
      answer: "AI handles all after-hours calls, takes messages, schedules appointments for the next day, and identifies true emergencies that require immediate attention."
    },
    {
      question: "Can calls be routed to specific staff?",
      answer: "Yes. Callacy can route calls based on department, provider availability, appointment type, or patient needs to ensure the right person handles each call."
    }
  ];

  return (
    <>
      <title>AI Phone Agents for Healthcare | Callacy AI</title>
      <meta name="description" content="Transform your healthcare practice with AI phone agents. Handle appointments, reduce wait times, and ensure 24/7 patient care." />
      
      <div className="min-h-screen bg-black text-white">
        <PublicHeader />
        
        {/* Trust Header */}
        <section className="py-6 border-b border-gray-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <p className="text-sm text-gray-400">TRUSTED BY PREMIUM HEALTHCARE NETWORKS</p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span>Australian Owned</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span>Sub-1s Latency</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                <span>10k+ Daily Calls</span>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Section with Bottleneck */}
        <section className="py-20">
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
            </motion.div>

            {/* Problem Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 border border-gray-800 rounded-2xl hover:border-red-500/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <p className="text-gray-400">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-20 border-t border-gray-800">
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
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Seamless integration with the software your healthcare clinic already uses.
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
                  className="p-6 border border-gray-800 rounded-2xl hover:border-gray-600 transition-colors flex items-center gap-4"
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
        <section className="py-20 border-t border-gray-800">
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
                  className="border border-gray-800 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-900/50 transition-colors"
                  >
                    <h3 className="text-lg font-medium pr-4">{faq.question}</h3>
                    <div className="flex-shrink-0">
                      {expandedFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-400">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 border-t border-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Your Healthcare Practice?
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of healthcare providers using Callacy to streamline patient communication and reduce administrative burden.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-lg px-8 py-6">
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
