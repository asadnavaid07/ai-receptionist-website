import { motion } from "framer-motion";
import { Shield, Lock, Server, Eye, AlertTriangle, CheckCircle, Award } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const pillars = [
  {
    icon: Lock, title: "Encryption at Every Layer", color: "from-blue-500 to-indigo-500",
    points: [
      "AES-256 encryption for all data at rest",
      "TLS 1.3 for all data in transit",
      "AES-256-GCM for stored API keys and credentials",
      "End-to-end encryption for call audio streams",
    ]
  },
  {
    icon: Server, title: "Infrastructure Security", color: "from-emerald-500 to-teal-500",
    points: [
      "SOC 2 Type II certified data centers",
      "Multi-region redundancy with automatic failover",
      "Network isolation via VPC with private subnets",
      "DDoS protection and WAF (Web Application Firewall)",
    ]
  },
  {
    icon: Eye, title: "Access Controls", color: "from-purple-500 to-violet-500",
    points: [
      "Role-based access control (RBAC) enforced platform-wide",
      "Multi-factor authentication (MFA) for all admin accounts",
      "Principle of least privilege for internal team access",
      "All access logged and monitored with anomaly detection",
    ]
  },
  {
    icon: AlertTriangle, title: "Threat Management", color: "from-orange-500 to-amber-500",
    points: [
      "Annual third-party penetration testing",
      "Continuous vulnerability scanning with automated patching",
      "24/7 security incident monitoring and response",
      "Responsible disclosure program for security researchers",
    ]
  },
];

const certifications = [
  { label: "SOC 2 Type II", desc: "Annual audit of security, availability, and confidentiality controls." },
  { label: "GDPR Compliant", desc: "Full compliance with EU General Data Protection Regulation." },
  { label: "HIPAA Ready", desc: "Enterprise plans include BAA for healthcare use cases." },
  { label: "CCPA Compliant", desc: "California Consumer Privacy Act compliance for US users." },
  { label: "ISO 27001", desc: "Information security management system certification (in progress)." },
  { label: "PCI DSS", desc: "Payment Card Industry standards via our Stripe integration." },
];

export default function Security() {
  return (
    <PublicPageLayout
      title="Security"
      description="Learn how Callacy AI protects your data and calls with enterprise-grade encryption, SOC 2 Type II certification, and 24/7 threat monitoring."
    >
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Enterprise-Grade Security
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Your Calls. Your Data.{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Fully Protected.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Security isn't a feature at Callacy AI — it's the foundation. Every component of our platform is designed with security-first principles so your business data is always safe.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-red-700 to-red-800">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[{ v: "99.9%", l: "Uptime SLA" }, { v: "AES-256", l: "Encryption Standard" }, { v: "< 1hr", l: "Incident Response" }, { v: "24/7", l: "Monitoring" }].map((s) => (
              <motion.div key={s.l} variants={fadeInUp}>
                <div className="text-3xl font-bold mb-1">{s.v}</div>
                <div className="text-red-100 text-sm">{s.l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">Security Pillars</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">Four layers of security protecting every interaction on the platform.</motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <motion.div key={pillar.title} variants={fadeInUp}
                className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center shrink-0`}>
                    <pillar.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold">{pillar.title}</h3>
                </div>
                <ul className="space-y-2">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">Certifications & Compliance</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">We hold ourselves to the highest industry standards.</motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <motion.div key={cert.label} variants={fadeInUp}
                className="p-5 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 flex gap-3">
                <Award className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm mb-1">{cert.label}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{cert.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              To report a security vulnerability, please email{" "}
              <a href="mailto:security@callacy.com" className="text-primary hover:underline font-medium">security@callacy.com</a>. We take all reports seriously and respond within 48 hours.
            </p>
          </motion.div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
