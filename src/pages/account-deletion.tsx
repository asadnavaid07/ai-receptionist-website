import { motion } from "framer-motion";
import { Shield, UserX, ListOrdered, Database, CreditCard, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const steps = [
  "Select Start deletion request below.",
  "Enter the email address associated with your Callacy account.",
  "Enter the verification code sent to that address and confirm that you want to request permanent deletion.",
  "Keep your request reference and target completion date.",
];

export default function AccountDeletion() {
  return (
    <PublicPageLayout
      title="Delete Your Callacy Account"
      description="Request permanent deletion of your Callacy account and its associated personal data. Verified requests are processed within 30 days — no app install or sign-in required."
    >
      {/* ── Hero ── */}
      <section aria-label="Delete your Callacy account" className="relative py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <UserX className="w-4 h-4" />
              Account Deletion
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Delete your{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy account</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Request permanent deletion of your Callacy account and its associated personal data.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="relative px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center">
                <ListOrdered className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">How it works</h2>
            </div>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-700/10 text-red-700 text-[13px] font-bold">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              We process verified requests within 30 days and send a confirmation when deletion is
              complete. You do not need to install or sign in to the app to submit a request.
            </p>
            <div className="mt-8 text-center">
              <a
                href="https://app.callacy.com/account-deletion"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-700 to-red-800 px-8 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-red-700/25 transition hover:opacity-90"
                data-testid="button-start-deletion"
              >
                Start deletion request
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── What happens ── */}
      <section className="relative px-4 pb-24">
        <div className="max-w-3xl mx-auto grid gap-6 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center mb-4">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold mb-3">What happens to my data?</h3>
            <p className="text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-400">
              We delete your account and associated personal data, subject to legal retention
              requirements and the rights of other members of shared business workspaces. Where
              necessary, we also arrange deletion of relevant data held by our service providers.
              If records must be retained, we explain the reason and applicable retention period in
              our response. See our{" "}
              <Link href="/privacy" className="text-red-700 font-semibold hover:underline">Privacy Policy</Link>{" "}
              for details.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center mb-4">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold mb-3">What happens to subscriptions?</h3>
            <p className="text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-400">
              Account deletion is not the same as subscription cancellation. If you subscribed
              through Apple or Google Play, manage that subscription through your store account. You
              can submit a deletion request without cancelling it first. We review Callacy-billed
              subscriptions and connected services when processing account closure. See our{" "}
              <Link href="/terms" className="text-red-700 font-semibold hover:underline">Terms</Link>{" "}
              for details.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-3xl mx-auto mt-6 flex items-start gap-3 rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 p-5"
        >
          <Shield className="h-5 w-5 shrink-0 text-red-700 mt-0.5" />
          <p className="text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-400">
            We verify control of the email address associated with the account before accepting a
            deletion request. Submitting a request does not mean that deletion has already happened —
            you will receive a request reference and a target completion date, and a confirmation
            when deletion is complete.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto mt-6 flex items-center justify-center gap-2 text-[12.5px] text-slate-500 dark:text-slate-400">
          <CheckCircle className="h-3.5 w-3.5 text-red-700" />
          No app install, sign-in, or support contact required to submit a request.
        </div>
      </section>
    </PublicPageLayout>
  );
}
