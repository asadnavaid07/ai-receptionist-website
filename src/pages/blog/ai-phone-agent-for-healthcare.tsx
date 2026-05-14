import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Check, 
  Heart,
  Phone,
  Clock,
  Calendar,
  Shield,
  MessageSquare,
  Pill,
  FileText,
  Stethoscope,
  Activity
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Healthcare AI Phone Agent | 24/7 Patient Call Handling",
  "description": "Discover how Callacy's AI phone agent benefits healthcare practices. Schedule appointments, answer patient FAQs, handle after-hours calls with HIPAA-compliant, compassionate service.",
  "url": "https://callacy.com/blog/ai-phone-agent-for-healthcare",
  "datePublished": "2025-01-07",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.png" } },
  "image": "https://callacy.com/logo.png"
};

export default function AIPhoneAgentForHealthcare() {
  return (
    <>
      <title>Healthcare AI Phone Agent | 24/7 Patient Call Handling</title>
      <meta name="description" content="Discover how Callacy's AI phone agent benefits healthcare practices. It can schedule appointments, answer patient FAQs, handle after-hours calls, and improve patient satisfaction while ensuring HIPAA-compliant, compassionate service." />
      <link rel="canonical" href="https://callacy.com/blog/ai-phone-agent-for-healthcare" />
      <meta property="og:title" content="Healthcare AI Phone Agent | 24/7 Patient Call Handling" />
      <meta property="og:description" content="Schedule appointments, answer patient FAQs, and handle after-hours calls with Callacy's HIPAA-compliant AI phone agent for healthcare practices." />
      <meta property="og:url" content="https://callacy.com/blog/ai-phone-agent-for-healthcare" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Healthcare AI Phone Agent | 24/7 Patient Call Handling" />
      <meta name="twitter:description" content="HIPAA-compliant AI phone agent for healthcare. Schedule appointments, answer FAQs, and never miss an after-hours patient call." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-cyan-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 text-sm font-medium mb-6">
                <Heart className="w-4 h-4" />
                AI for Healthcare
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                AI Phone Agent for Healthcare –{" "}
                <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                  Caring Communication Around the Clock
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Medical offices, clinics, and hospitals are inundated with phone calls. Callacy's AI phone agent offers an always-available, polite, and HIPAA-compliant virtual assistant that ensures patients are heard and helped promptly.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:opacity-90 text-lg px-8 py-6">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> HIPAA-Compliant</span>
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
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Industry Overview</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Patient communication is critical, but front desk staff can only handle so much, and after-hours calls often go to answering services or voicemail. Missed calls or long hold times in healthcare can literally be a matter of life, health, or lost patient trust.
              </p>
              <p className="text-lg text-muted-foreground mt-4">
                A survey found that fast response and scheduling convenience significantly affect patient satisfaction and retention. Yet many healthcare providers struggle to keep up, leading to patient frustration.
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Key Pain Points in Healthcare Communications</h2>
              <p className="text-lg text-muted-foreground">Challenges that impact patient care and practice efficiency</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Calendar,
                  title: "Appointment Scheduling Bottlenecks",
                  desc: "Receptionists often spend a huge chunk of time fielding calls to book or change appointments. When lines are busy, patients may wait on hold or give up. A 5-minute wait on the phone can feel like an eternity to someone not feeling well.",
                  color: "from-teal-500 to-cyan-500"
                },
                {
                  icon: Clock,
                  title: "After-Hours Calls",
                  desc: "Healthcare needs don't stop at 5 PM. Patients might call after hours with urgent questions or to cancel an appointment for the next day. Many practices use expensive third-party answering services that can be inconsistent.",
                  color: "from-blue-500 to-indigo-500"
                },
                {
                  icon: MessageSquare,
                  title: "Repetitive Inquiries and Lab Results",
                  desc: "Staff often answer the same questions: clinic hours, fax number, \"Did my lab results come in?\", \"What's the prep for my procedure?\" This ties up phone lines for issues that could be handled with automated information delivery.",
                  color: "from-purple-500 to-violet-500"
                },
                {
                  icon: Shield,
                  title: "Compliance and Privacy",
                  desc: "Any solution in healthcare must respect privacy laws (like HIPAA in the US). Traditional answering machines or non-specialized bots might not handle that appropriately, causing concerns about sensitive info.",
                  color: "from-green-500 to-emerald-500"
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

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">How Callacy's AI Aids Healthcare Providers</h2>
              <p className="text-lg text-muted-foreground">Compassionate, compliant, and always available patient communication</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  icon: Calendar,
                  title: "Streamlined Appointment Booking",
                  desc: "Callacy's AI can handle the full workflow of scheduling appointments. It can check open slots in your scheduling system and book or reschedule appointments as patients call. For example, \"I'd like to make an appointment with Dr. Smith.\" – \"Sure. Are you a new or existing patient? What days/times work for you?\" The AI finds a match and confirms with a text confirmation.",
                  color: "from-teal-500 to-cyan-500"
                },
                {
                  icon: Activity,
                  title: "24/7 Nurse-Like Triage",
                  desc: "While AI isn't a doctor, it can perform initial triage. After hours, if a patient calls with \"I have a high fever and rash, what do I do?\", the AI can be programmed with triage protocols: \"I'm not a medical professional, but based on what you've said, this could be urgent. I recommend you consider going to the nearest emergency department. I will also alert the on-call doctor now.\"",
                  color: "from-red-500 to-rose-500"
                },
                {
                  icon: Pill,
                  title: "Prescription Refills and Lab Results",
                  desc: "If integrated with your EHR/pharmacy software, Callacy's AI can take refill requests and even confirm if a prescription was sent. For lab results, it could check if results are back and relay normal results or inform that results are available and schedule a consultation.",
                  color: "from-purple-500 to-violet-500"
                },
                {
                  icon: MessageSquare,
                  title: "Answering Common Questions",
                  desc: "The AI can be loaded with your clinic's FAQ: \"What are your COVID protocols?\", \"Do you accept walk-ins?\", \"Which insurance do you take?\" For example, if someone asks \"Do you accept XYZ Insurance?\" the AI can immediately respond with a yes/no and additional info.",
                  color: "from-blue-500 to-indigo-500"
                },
                {
                  icon: Shield,
                  title: "HIPAA-Compliant and Secure",
                  desc: "Callacy's platform is designed with data security in mind. It can authenticate patients for sensitive info (asking for date of birth or a PIN before releasing personal health info). All call recordings and data are stored and encrypted according to healthcare regulations.",
                  color: "from-green-500 to-emerald-500"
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Use Case: A Small Clinic's Savior</h2>
              <div className="p-8 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl border border-teal-200 dark:border-teal-800">
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Dr. Lee runs a small family clinic with one nurse and one front-desk person. The phone is constantly ringing. After implementing Callacy, patients calling the clinic hear: "Hello, thank you for calling Lee Family Health. Please tell me how I can assist you today."
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  If a patient says "I need to schedule a check-up," the AI handles it end-to-end, books the slot, and even emails the patient new-patient forms if needed. If someone calls with "I have a question about my medication side effects" after hours, the AI recognizes keywords and either provides general guidance or routes it to the on-call nurse.
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Meanwhile, the front desk staff in the morning finds that routine appointments are already booked and confirmed, messages are transcribed and prioritized, and they can focus on in-person patients and critical issues.
                </p>
                <p className="text-lg font-medium text-teal-700 dark:text-teal-300">
                  Result: Hold times drop, patient satisfaction rises, and the small team isn't overwhelmed by phones. They also notice fewer no-shows because the AI sends reminder calls/texts automatically the day before.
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Benefits and Impact</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Patients Feel Connected", desc: "A calm, informative voice is always available to them – reinforcing trust and improving patient experience." },
                { title: "Handle Higher Volume", desc: "Clinics can handle higher call volumes without hiring more staff, and existing staff can work on more complex tasks." },
                { title: "Improved Outcomes", desc: "No critical call goes unheard, which can improve patient outcomes by directing someone to urgent care when needed." }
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
              Quick scheduling improves clinic utilization – if a slot opens, AI can even call waitlisted patients to fill it.
            </p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-teal-500 to-cyan-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Give your patients the responsive care they deserve
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Try Callacy's AI phone agent free or schedule a demo for your healthcare practice. It's time to reduce burnout, improve patient communications, and let our AI assistant handle the calls so you can focus on care.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
        <PublicFooter/>
      </div>
    </>
  );
}
