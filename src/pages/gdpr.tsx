import { motion } from "framer-motion";
import { Shield, Globe, FileCheck, Users, Database, Clock, Mail, CheckCircle, Eye } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const rights = [
  { icon: Eye, title: "Right to Access", desc: "Request a copy of all personal data we hold about you at any time through your account dashboard." },
  { icon: FileCheck, title: "Right to Rectification", desc: "Correct or update inaccurate personal data through your account settings or by contacting us." },
  { icon: Database, title: "Right to Erasure", desc: "Request permanent deletion of your personal data ('right to be forgotten'). Processed within 30 days." },
  { icon: Globe, title: "Right to Portability", desc: "Export your data in a machine-readable format (JSON or CSV) for use with other services." },
  { icon: Shield, title: "Right to Object", desc: "Object to the processing of your personal data for direct marketing or legitimate interest purposes." },
  { icon: Clock, title: "Right to Restrict", desc: "Request that we restrict how we process your data while a dispute is being resolved." },
];

const commitments = [
  { heading: "Lawful Basis for Processing", text: "All processing of personal data at Callacy AI is grounded in a lawful basis: consent, contract performance, legitimate interest, or legal obligation. We document the lawful basis for every data processing activity." },
  { heading: "Data Minimization", text: "We collect only the data strictly necessary for providing our services. We regularly audit our data collection practices to ensure compliance with the principle of data minimization." },
  { heading: "Data Protection by Design", text: "Privacy and security are built into our systems from the ground up, not added as an afterthought. New features undergo privacy impact assessments before release." },
  { heading: "International Data Transfers", text: "Callacy AI is headquartered in the United States. For EU/EEA customers, we use Standard Contractual Clauses (SCCs) approved by the European Commission for all data transfers." },
  { heading: "Data Processing Agreements", text: "We offer Data Processing Agreements (DPAs) to all business customers upon request. Enterprise plans include a pre-signed DPA. Contact dpa@callacy.com to request yours." },
  { heading: "Breach Notification", text: "In the event of a data breach affecting EU/EEA residents, we will notify the relevant supervisory authority within 72 hours and affected individuals without undue delay, as required by GDPR Article 33." },
];

export default function GDPR() {
  return (
    <PublicPageLayout
      title="GDPR Compliance"
      description="Callacy AI's commitment to GDPR compliance — your rights under the EU General Data Protection Regulation and how we protect EU/EEA personal data."
    >
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              EU General Data Protection Regulation
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              GDPR{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Compliance</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Callacy AI is committed to full compliance with the EU General Data Protection Regulation (GDPR). Here's how we protect EU/EEA residents' personal data and uphold their rights.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-4">Your GDPR Rights</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">As an EU/EEA resident, you have the following rights under GDPR.</motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-6 mb-16">
            {rights.map((right) => (
              <motion.div key={right.title} variants={fadeInUp}
                className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center mb-4">
                  <right.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{right.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{right.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 pb-24 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-4">Our GDPR Commitments</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">How we operationalize GDPR compliance every day.</motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="space-y-5">
            {commitments.map((c) => (
              <motion.div key={c.heading} variants={fadeInUp}
                className="flex gap-4 p-5 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">{c.heading}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="mt-10 bg-gradient-to-br from-red-700/10 to-rose-500/10 rounded-2xl border border-red-200/20 p-6 flex gap-4">
            <Mail className="w-6 h-6 text-red-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Exercise Your Rights</h3>
              <p className="text-sm text-muted-foreground">To exercise any of your GDPR rights, contact our Data Protection Officer at <a href="mailto:dpo@callacy.com" className="text-primary hover:underline">dpo@callacy.com</a>. We respond to all valid requests within 30 days as required by GDPR.</p>
            </div>
          </motion.div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
