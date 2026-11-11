import { motion } from "framer-motion";
import {
  FileText, AlertCircle, CreditCard, Ban, Scale, Mail,
  Shield, Phone, Cpu, Globe, Zap, Users, Lock, RefreshCw,
  Handshake, XCircle, Gavel, UserX
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

type TermItem = { heading: string; text: string };
type TermSection = { icon: React.ElementType; title: string; color: string; content: TermItem[] };

/** Anchor id for a section, derived from its title so the two stay in sync. */
const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const sections: TermSection[] = [
  {
    icon: FileText, title: "Introduction & Definitions", color: "from-slate-500 to-slate-600",
    content: [
      {
        heading: "Binding Contract",
        text: "These Terms of Service (the “Terms”) form a contract between you (the “Customer,” “you,” or “your”) and Callacy AI, Inc. (“Callacy AI,” “we,” “us,” or “our”), with its principal office at 535 Mission Street, 14th Floor, San Francisco, California 94105. Using the Callacy AI website, application, APIs, or any connected service (together, the “Platform”) means you accept everything in these Terms along with our Privacy Policy. If any part of this is unacceptable to you, please don’t use the Platform."
      },
      {
        heading: "Signing on Behalf of a Company",
        text: "If you’re accepting these Terms for a company or other organization, you’re confirming you have the authority to commit that organization to this agreement, and every reference to “you” applies to that organization. Anyone using the Platform must be 18 or older."
      },
      {
        heading: "Defined Terms",
        text: "Throughout this agreement: “Business Customer” refers to any organization or individual that subscribes to the Platform to run AI voice agents; “Caller” or “End User” means anyone who speaks with an AI voice agent that a Business Customer has deployed; “Reseller” refers to a Business Customer approved to manage multiple client sub-accounts under our white-label program; “Content” covers any data, audio, text, transcripts, or other material submitted to or generated through the Platform; “AI Agent” means a voice agent built and launched using our AI tools; “Plan” means the subscription tier you select; and “Usage-Based Services” refers to any feature billed according to consumption, such as call minutes or workflow builds."
      },
      {
        heading: "Changing These Terms",
        text: "We may revise these Terms periodically to reflect new laws, new functionality, or changes to how we run the business. When a change is material, we’ll notify you at least 14 days beforehand, by email and through an in-app notice. Continuing to use the Platform after a revision takes effect means you’ve accepted it. If you’d rather not accept the new version, you should stop using the Platform and may cancel your Plan before the change takes effect."
      },
    ]
  },
  {
    icon: Cpu, title: "What Callacy AI Provides & Limits of the AI Technology", color: "from-blue-500 to-indigo-500",
    content: [
      {
        heading: "Overview of the Service",
        text: "Callacy AI operates a cloud-based platform that lets Business Customers build and run AI voice agents for phone-based interactions. Capabilities include: configuring and launching AI voice agents; handling inbound calls, including qualification and routing; running outbound calling campaigns; booking appointments and syncing with CRM systems; building automated call workflows using natural-language tools; producing live transcripts and call summaries; generating analytics and reports; and connecting to the Platform through our API."
      },
      {
        heading: "Understanding the AI’s Limits",
        text: "Because the Platform relies on artificial intelligence, you understand and accept the following: our AI may sometimes give answers that are wrong, incomplete, awkward, or a poor fit for your situation (“AI Errors”); nothing on the Platform substitutes for advice from a lawyer, doctor, financial professional, or other licensed expert; an AI voice agent can misread what a caller wants or struggle with unusual situations; we can’t promise any particular level of accuracy from an AI Agent; and it’s on you to review, supervise, and fix AI output, as well as to handle whatever results from relying on it."
      },
      {
        heading: "Keeping the Platform Running",
        text: "We aim for 99.9% uptime, calculated monthly, not counting planned maintenance (which we’ll announce at least 48 hours ahead) or outages caused by things outside our control. If your Plan includes a separate Service Level Agreement, that document, not this uptime target, controls your remedies for downtime. This target doesn’t extend to Usage-Based Services, third-party integrations, or trial accounts."
      },
      {
        heading: "Updates to the Platform",
        text: "We’re free to add, change, or remove Platform features at any time. If a change would meaningfully cut back the core functionality included in your active Plan, we’ll give you 30 days’ notice first. New features, pricing tiers, and functionality changes can otherwise be introduced without advance notice."
      },
    ]
  },
  {
    icon: Lock, title: "Setting Up and Protecting Your Account", color: "from-cyan-500 to-blue-500",
    content: [
      {
        heading: "Registering",
        text: "You’ll need to register with accurate, current details, a working business email, your business name, and billing information, to use the Platform. Keep this information up to date. Submitting false details can lead to immediate termination."
      },
      {
        heading: "Protecting Your Credentials",
        text: "You’re responsible for keeping your login credentials and API keys secure, and for everything that happens under your account, whether or not you personally authorized it. If you suspect unauthorized access, tell us right away at security@callacy.com. We aren’t liable for losses that result from you failing to secure your account."
      },
      {
        heading: "One Account Per Organization",
        text: "Each organization gets one primary account unless we’ve agreed otherwise in writing, for instance, for Reseller programs with multiple client sub-accounts. Setting up extra accounts to dodge usage caps, trial limits, or pricing is not allowed and can lead to every associated account being shut down."
      },
    ]
  },
  {
    icon: CreditCard, title: "Plans, Billing & Payment", color: "from-emerald-500 to-teal-500",
    content: [
      {
        heading: "Choosing a Plan",
        text: "Plans are billed monthly or annually and are described at callacy.com/pricing. Prices are listed in US Dollars (USD) unless we say otherwise. Annual Plans are paid upfront and follow the refund rules described below."
      },
      {
        heading: "Free Trials",
        text: "We may offer new Business Customers a free trial with certain limits on features or usage. We can require a payment method on file before your trial starts. If you don’t cancel before the trial ends, your Plan begins automatically and we’ll charge your saved payment method. Each organization gets one trial; opening multiple accounts to get extra trials isn’t permitted."
      },
      {
        heading: "Renewal",
        text: "Plans renew automatically at the end of each billing cycle at the price in effect at that time, unless you cancel beforehand through your dashboard or by emailing support@callacy.com. You’re authorizing us to charge your saved payment method for each renewal."
      },
      {
        heading: "Usage-Based Charges",
        text: "Some features are billed by usage on top of your base Plan, for example, call minutes beyond your included allotment, workflow builds beyond your free balance, and extra phone numbers. These charges follow the rates on our pricing page and are either drawn from your Callacy Wallet or billed to your payment method at the end of the cycle."
      },
      {
        heading: "Callacy Wallet",
        text: "You can preload a Callacy Wallet to cover usage-based charges. Wallet funds are non-refundable, can’t be moved between accounts, have no cash value, and can’t be redeemed for money. Any remaining balance is forfeited if your account is terminated."
      },
      {
        heading: "How Payments Work",
        text: "Stripe processes all payments for us. Giving us your payment details means you also accept Stripe’s terms (see stripe.com). We never store your raw card or bank information. If a charge fails, we’ll try again and let you know by email; if payment is still missing after seven days, we may suspend your access."
      },
      {
        heading: "Price Adjustments",
        text: "We can adjust Plan prices or usage rates with at least 30 days’ written notice, effective at your next billing cycle. Staying on the Platform after a price change means you’ve accepted the new rate."
      },
      {
        heading: "Cancellations & Refunds",
        text: "Monthly Plans aren’t refundable. Annual Plans can get a prorated refund for unused months if you cancel within 14 days of purchase and haven’t made significant use of the Platform in that window (we’ll determine “significant use” reasonably). Usage charges, Wallet funds, and one-time purchases like workflow packs or phone numbers aren’t refundable. This section doesn’t limit any protections you’re entitled to under applicable consumer protection law."
      },
      {
        heading: "Taxes",
        text: "Listed prices include any US sales tax that applies to your purchase, where relevant. If you’re outside the US, we may show prices before local taxes, which get added at checkout. You cover taxes tied to your purchase; we cover taxes on our own income."
      },
    ]
  },
  {
    icon: AlertCircle, title: "Acceptable Use Rules", color: "from-orange-500 to-amber-500",
    content: [
      {
        heading: "What’s Allowed",
        text: "Use the Platform for genuine business needs consistent with these Terms and the law, handling inbound questions, sending appointment reminders, qualifying leads, running support, automating internal workflows, and similar voice-related tasks."
      },
      {
        heading: "What’s Not Allowed",
        text: "Don’t use the Platform to: place unsolicited commercial calls to people who haven’t agreed to receive them; act deceptively, misleadingly, or fraudulently; harass, threaten, or abuse anyone; gather personal details from callers without their awareness or consent; falsely pose as another person, company, or government body; run illegal telemarketing or break telemarketing law; send viruses, malware, or harmful code; try to bypass or disable Platform security; reverse-engineer or decompile any part of the Platform; resell or sublicense Platform access outside an approved Reseller arrangement; abuse fair-use limits or usage allowances; or otherwise break the law through your use of the Platform."
      },
      {
        heading: "Responsibility for Your AI Agents",
        text: "You’re accountable for every AI Agent configuration, script, knowledge base entry, and workflow you build. Your AI Agents must: tell callers they’re speaking with an AI when the law requires it or a caller would reasonably expect to know; avoid false, misleading, or deceptive statements; steer clear of collecting sensitive data (health records, financial details, government ID numbers) without proper legal grounds; and follow every law that applies to your industry and location."
      },
      {
        heading: "Enforcement",
        text: "Breaking this policy can get your account suspended or terminated immediately, without a refund, and we may report serious violations to the Federal Trade Commission, Federal Communications Commission, state attorneys general, or other relevant authorities, and we’ll cooperate with any resulting investigation."
      },
    ]
  },
  {
    icon: Phone, title: "Recording, Outbound Campaigns & Legal Compliance", color: "from-red-500 to-rose-500",
    content: [
      {
        heading: "Your Compliance Obligations",
        text: "You alone are responsible for making sure that everything you do through the Platform, AI Agent calls, outbound campaigns, recordings, texts, and other automated communication, follows every law that applies, in every place you operate or where your callers are located. That includes, among others: the Telephone Consumer Protection Act (TCPA); the Telemarketing Sales Rule and National Do Not Call Registry requirements enforced by the FTC; federal and state wiretapping and call-recording statutes, including the many US states that require every party’s consent before a call can be recorded; the CAN-SPAM Act and applicable state text-messaging laws; the California Consumer Privacy Act (CCPA) and other state privacy statutes; and any other consumer-protection, privacy, or telecommunications law that applies to you."
      },
      {
        heading: "Recording Calls",
        text: "If you turn on call recording, getting the legally required consent from everyone on the call, before or as recording starts, is your job, including any disclosures the law requires. We only process call audio as a processor acting under your direction. We’re not responsible if you fail to get proper consent, and you agree to cover us for any claim, fine, or liability that results from that failure."
      },
      {
        heading: "Running Outbound Campaigns",
        text: "If you make outbound calls or run campaigns through the Platform, you must: keep and honor a current internal do-not-call list; act on any opt-out or consent withdrawal right away; only call within legally permitted hours wherever your callers are; avoid using pre-recorded or autodialed messages to residential or wireless numbers without the consent the law requires; and keep your campaign messaging honest and compliant with advertising rules."
      },
      {
        heading: "Texting & Electronic Messages",
        text: "Sending SMS or other electronic messages through the Platform means following the CAN-SPAM Act, the TCPA, and any applicable state messaging law. You need the recipient’s consent as the law requires, a working opt-out method in every commercial message, and you must act promptly on opt-out requests."
      },
      {
        heading: "Compliance Indemnity",
        text: "You agree to cover, defend, and hold harmless Callacy AI and our officers, directors, staff, agents, and contractors against any claim, demand, proceeding, fine, penalty, liability, loss, damage, or cost (including reasonable legal fees) tied to: your failure to follow applicable law; your use of recording, outbound calling, or messaging tools; anything you configure in an AI Agent; or any third-party claim arising from your use of the Platform."
      },
    ]
  },
  {
    icon: Shield, title: "Intellectual Property Rights", color: "from-violet-500 to-purple-500",
    content: [
      {
        heading: "Our IP",
        text: "Everything that makes up the Platform, software, source code, algorithms, AI models, interface design, documentation, trademarks, and related rights, belongs to Callacy AI and our licensors. Nothing here transfers ownership to you, and we keep every right not specifically granted."
      },
      {
        heading: "What We’re Giving You",
        text: "As long as you follow these Terms and stay current on fees, we grant you a limited, non-exclusive, non-transferable license to use the Platform for your own internal business purposes while your Plan is active. This license doesn’t let you copy, alter, distribute, sell, or build on any part of the Platform."
      },
      {
        heading: "Your Content",
        text: "You keep ownership of everything you upload or create on the Platform, AI Agent setups, knowledge base material, scripts, call data, and so on. By putting Content on the Platform, you’re giving us a limited, non-exclusive, worldwide, royalty-free license to store, process, and use it to run and improve the Services, consistent with these Terms and our Privacy Policy."
      },
      {
        heading: "Feedback You Give Us",
        text: "Send us suggestions or ideas about the Platform, and you’re giving us an irrevocable, perpetual, royalty-free, worldwide license to use them freely, with no obligation back to you. We won’t treat Feedback as confidential unless we’ve agreed to that separately in writing."
      },
      {
        heading: "We Don’t Train on Your Data",
        text: "We don’t use your Content, call recordings, transcripts, or caller information to train general-purpose or third-party AI models without your clear consent. We may use aggregated, anonymized usage data to improve our own product."
      },
    ]
  },
  {
    icon: Users, title: "Reseller and White-Label Program", color: "from-indigo-500 to-blue-500",
    content: [
      {
        heading: "Reseller Accounts",
        text: "Approved Business Customers (“Resellers”) can create and manage multiple client sub-accounts under our white-label program. Taking on this role means you’re responsible for: making sure every client sub-account follows these Terms and applicable law; giving your clients and their callers the privacy disclosures and consent processes they need; handling billing across all sub-accounts; and any Terms violation committed by a sub-account you manage."
      },
      {
        heading: "White-Label Limits",
        text: "Resellers can put their own branding on the Platform, but can’t: tell clients the underlying technology was built by the Reseller when that would be misleading; strip out or hide any legal notice Callacy AI requires; or set up a client sub-account in a way that breaks these Terms."
      },
      {
        heading: "Shared Liability",
        text: "Resellers and their client sub-accounts are jointly liable for breaches of these Terms, applicable law, or obligations owed to us. We can shut down a Reseller’s access and every connected sub-account if a material breach by the Reseller or any sub-account isn’t fixed within seven days of written notice."
      },
    ]
  },
  {
    icon: Globe, title: "Outside Services & Integrations", color: "from-sky-500 to-cyan-500",
    content: [
      {
        heading: "Third-Party Tools",
        text: "The Platform can connect with outside services, telephony carriers, CRM tools, calendar apps, payment processors, and other AI providers (“Outside Services”). Using an Outside Service means you’re bound by that provider’s own terms and privacy policy. We aren’t responsible for whether an Outside Service is available, accurate, lawful, or otherwise fit for your purposes."
      },
      {
        heading: "No Endorsement Implied",
        text: "Mentioning an Outside Service doesn’t mean we endorse or recommend it. You use Outside Services at your own risk."
      },
      {
        heading: "Telephony Carriers",
        text: "Calls placed through the Platform travel over third-party telephone networks. Call quality, routing, and uptime can be affected by network conditions and other factors we don’t control, and we’re not liable for problems caused by our telephony partners."
      },
    ]
  },
  {
    icon: Ban, title: "Disclaimers", color: "from-amber-500 to-orange-500",
    content: [
      {
        heading: "Provided As-Is",
        text: "To the fullest extent the law allows, the Platform is offered “as is” and “as available,” with no promises of any kind, spoken or implied. We disclaim every implied warranty, including merchantability, fitness for a particular purpose, accuracy, completeness, and non-infringement."
      },
      {
        heading: "AI Output Isn’t Guaranteed",
        text: "We don’t promise that anything an AI Agent says or produces will be accurate, complete, or appropriate. AI systems work probabilistically and can behave unexpectedly. You take on the risk of relying on any AI-generated content, transcript, summary, or recommendation from the Platform."
      },
      {
        heading: "Statutory Protections",
        text: "Nothing here removes any right, guarantee, or protection that applicable consumer protection law gives you and that can’t lawfully be waived. Where such a non-waivable protection applies and the law lets us limit our liability, our liability is capped, at our choice, to either supplying the Service again or covering the cost of having it supplied again."
      },
    ]
  },
  {
    icon: Scale, title: "Limits on Our Liability", color: "from-rose-500 to-pink-500",
    content: [
      {
        heading: "No Indirect Damages",
        text: "To the extent the law allows, Callacy AI and our affiliates, officers, directors, staff, agents, and licensors won’t be liable to you for indirect, incidental, special, consequential, or punitive damages, including lost revenue, lost data, lost business opportunities, harm to reputation, or business interruption, even if we were told these losses were possible."
      },
      {
        heading: "Overall Cap",
        text: "Except where the law says otherwise, our total liability to you under this agreement, whatever the legal theory, won’t go beyond the greater of: the fees you paid us in the twelve months before the claim arose, or $500."
      },
      {
        heading: "Why This Matters",
        text: "These liability limits are a core part of how we’re able to offer the Platform on these terms. Without them, we couldn’t provide the Service at this price or under these conditions."
      },
      {
        heading: "Exceptions to the Cap",
        text: "The liability cap above doesn’t apply to: death or physical injury we caused through negligence; fraud on our part; any liability the law won’t let us limit; or your obligation to pay amounts you owe us."
      },
    ]
  },
  {
    icon: Handshake, title: "Indemnification", color: "from-teal-500 to-emerald-500",
    content: [
      {
        heading: "You Cover Us",
        text: "You agree to defend, indemnify, and hold harmless Callacy AI and our affiliates, officers, directors, staff, agents, and licensors from any claim, demand, proceeding, liability, loss, damage, penalty, fine, cost, or expense (including reasonable legal fees) tied to: your breach of these Terms or the law; your Content or any AI Agent setup you create; failing to get consent needed for recording or messaging; a third-party claim (including from a Caller or client) arising from your Platform use; your infringement of someone else’s rights; or willful misconduct or fraud by you or your team."
      },
      {
        heading: "How Claims Are Handled",
        text: "We’ll let you know promptly about any claim covered by this section and expect reasonable cooperation from you in defending it, at your expense. You can’t settle a claim in a way that creates any obligation for us without our prior written sign-off, which we won’t withhold unreasonably."
      },
    ]
  },
  {
    icon: XCircle, title: "Suspending or Ending Your Access", color: "from-slate-500 to-gray-600",
    content: [
      {
        heading: "If You Want to Leave",
        text: "Cancel anytime from your dashboard. Cancellation kicks in at the end of your current billing period, and you keep access until then. Outside the refund rules above, we don’t refund unused time in a billing period."
      },
      {
        heading: "If We Need to Act",
        text: "We can suspend or end your access right away, without notice, if: you materially breach these Terms (including the Acceptable Use rules) and don’t fix a fixable breach within seven days of written notice; you’re more than 14 days late on a payment; you become insolvent or enter bankruptcy or similar proceedings; your Platform use creates a security or legal risk for us; or the law or a court order requires it. We can also end your Plan for any other reason with 30 days’ written notice."
      },
      {
        heading: "What Happens After Termination",
        text: "Once your access ends: every license we’ve granted you stops immediately; you must stop using the Platform; any unpaid fees become due right away; we’ll hold your data for 30 days (or longer if the law requires) before permanently deleting it; and if we terminated you for breach, you don’t get a refund. Sections meant to survive termination, Intellectual Property, Limits on Liability, Indemnification, and Governing Law, continue to apply."
      },
    ]
  },
  {
    icon: Zap, title: "Events Beyond Our Control", color: "from-yellow-500 to-amber-500",
    content: [
      {
        heading: "When Things Go Wrong Outside Our Control",
        text: "We won’t be in breach of these Terms, and won’t be liable, for delays or failures caused by things reasonably outside our control, natural disasters, pandemics, war, terrorism, government action, labor disputes, internet or telecom outages, or failures by our own third-party providers. We’ll make reasonable efforts to limit the impact and get back to normal as soon as we can."
      },
    ]
  },
  {
    icon: Gavel, title: "Governing Law & Resolving Disputes", color: "from-blue-600 to-indigo-600",
    content: [
      {
        heading: "Which Law Applies",
        text: "These Terms, and any dispute connected to them, are governed by the laws of the State of Delaware, without regard to its conflict-of-law rules."
      },
      {
        heading: "Working It Out",
        text: "If a dispute comes up, both sides agree to: try to resolve it through good-faith direct talks between senior people at each company within ten business days of one side raising it in writing; if that doesn’t work within 20 business days, either side can bring in a mediator (through an organization like the American Arbitration Association or one both sides agree on); and if mediation doesn’t resolve things within 45 days of the mediator being appointed, either side can go to court."
      },
      {
        heading: "Where Disputes Are Heard",
        text: "Subject to the process above, each side agrees to the exclusive jurisdiction of the state and federal courts located in Delaware. This doesn’t stop us from seeking urgent injunctive relief in any court with proper jurisdiction."
      },
      {
        heading: "Using the Platform From Elsewhere",
        text: "If you access the Platform from outside the United States, that’s your choice, and you’re responsible for following your local laws. Nothing here limits rights that can’t be waived under your jurisdiction’s laws."
      },
    ]
  },
  {
    icon: UserX, title: "Account Deletion & Closure", color: "from-red-500 to-rose-600",
    content: [
      {
        heading: "Verified Deletion Requests",
        text: "You may submit a verified request for permanent account deletion through Account Settings \u2192 Delete Account in the Callacy app or through our Account Deletion page. We process verified requests within 30 days and confirm when processing is complete."
      },
      {
        heading: "Deletion Is Not Sign-Out or Cancellation",
        text: "Account deletion is distinct from signing out, uninstalling the app, temporarily disabling an account, or cancelling a subscription. Until your request has been processed, do not assume that your account, connected services or subscriptions have already been closed."
      },
      {
        heading: "Store-Billed Subscriptions (Apple & Google Play)",
        text: "If a subscription is billed by Apple or Google Play, submitting an account-deletion request does not itself cancel the store-managed subscription. You can manage those subscriptions through Apple (apps.apple.com/account/subscriptions) or Google Play (play.google.com/store/account/subscriptions). You may still initiate account deletion without first cancelling a store-managed subscription."
      },
      {
        heading: "Callacy-Billed Subscriptions & Refunds",
        text: "For subscriptions billed directly by Callacy, billing and connected services are reviewed as part of account closure. Deletion does not automatically create a refund or waive amounts lawfully due; applicable refund rights and our existing refund terms continue to apply. We handle personal data in accordance with our Privacy Policy, and legally required records and data belonging to other members of a shared business workspace may be treated differently from your own personal data."
      },
    ]
  },
  {
    icon: RefreshCw, title: "Additional Terms", color: "from-gray-500 to-slate-600",
    content: [
      {
        heading: "The Whole Agreement",
        text: "These Terms, our Privacy Policy, and any extra terms tied to specific features, plans, signed order forms, or Service Level Agreements make up the complete agreement between you and us about the Platform, replacing any earlier agreements or understandings."
      },
      {
        heading: "If Part of This Doesn’t Hold Up",
        text: "If a court finds part of these Terms unenforceable, that part gets narrowed just enough to make it work, or removed if that’s not possible, without affecting the rest."
      },
      {
        heading: "Not Enforcing Doesn’t Mean Waiving",
        text: "If we don’t enforce something in these Terms one time, that doesn’t stop us from enforcing it later."
      },
      {
        heading: "Transferring Rights",
        text: "You can’t transfer your rights or duties under these Terms without our written okay. We can transfer ours to an affiliate or as part of a merger, acquisition, or sale, and we’ll let you know if we do. These Terms apply to both sides’ successors and permitted assigns."
      },
      {
        heading: "Getting in Touch",
        text: "Send legal notices to us at legal@callacy.com or by mail to 1209 Orange Street, Suite 200, Wilmington, Delaware 19801. We’ll send notices to you at the email on your account. Notices count as received once delivered."
      },
      {
        heading: "No Partnership Implied",
        text: "Nothing here makes you our partner, joint venturer, agent, employee, or franchisee, or vice versa."
      },
    ]
  },
];

export default function Terms() {
  return (
    <PublicPageLayout
      title="Terms of Service – Callacy AI, Inc. | Governed by Delaware Law"
      description="Callacy AI Terms of Service — the binding agreement governing your use of the Callacy AI platform. Governed by the laws of the State of Delaware. Last updated August 2026."
    >
      {/* ── Hero ── */}
      <section aria-label="Terms of Service" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <FileText className="w-4 h-4" />
              Last updated: 15 August 2026
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Terms of{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Service</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
              Callacy AI, Inc.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
              Please read these Terms of Service closely before you use any part of the Callacy AI platform. They form a binding contract between you and us.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Governing law: State of Delaware, United States. By using the Platform, you accept these Terms.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Scoped to this page rather than global, so other pages keep their
          existing jump behaviour. Respects reduced-motion preferences. */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          html { scroll-behavior: smooth; }
        }
      `}</style>

      {/* ── Table of Contents ── */}
      <section className="pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 p-6">
            <h2 className="font-semibold text-base mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Table of Contents
            </h2>
            <ol className="grid sm:grid-cols-2 gap-1.5 text-sm text-muted-foreground list-none">
              {sections.map((s, i) => (
                <li key={s.title} className="flex items-start gap-2">
                  <span className="text-primary font-medium shrink-0">{i + 1}.</span>
                  <a
                    href={`#${slugify(s.title)}`}
                    className="rounded-sm hover:text-primary hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* ── Sections ── */}
      <section className="py-4 px-4 pb-24">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* scroll-mt on each card clears the fixed header when jumped to from the contents list. */}
          {sections.map((section, i) => (
            <motion.div key={section.title} id={slugify(section.title)} initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
              className="scroll-mt-24 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 overflow-hidden">
              <div className="flex items-center gap-4 p-6 border-b border-slate-200/50 dark:border-white/10">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center shrink-0 shadow-md`}>
                  <section.icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <motion.h2 variants={fadeInUp} className="text-xl font-bold">{i + 1}. {section.title}</motion.h2>
              </div>
              <div className="p-6 space-y-5">
                {section.content.map((item) => (
                  <motion.div key={item.heading} variants={fadeInUp}>
                    <h3 className="font-semibold mb-1.5 text-foreground">{item.heading}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Contact Legal */}
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="bg-gradient-to-br from-red-700/10 to-rose-500/10 rounded-2xl border border-red-200/20 p-6">
            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold mb-1">Questions About These Terms?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  For legal enquiries regarding these Terms, contact our legal team:
                </p>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <p><strong className="text-foreground">Email:</strong> <a href="mailto:legal@callacy.com" className="text-primary hover:underline">legal@callacy.com</a></p>
                  <p><strong className="text-foreground">Mail:</strong> Legal Team, Callacy AI, Inc., 1209 Orange Street, Suite 200, Wilmington, Delaware 19801</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Governing law footer */}
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="text-center py-4">
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              These Terms of Service are governed by the laws of the State of Delaware. Last updated August 15, 2026. This version replaces all earlier versions. If you have any questions, contact <a href="mailto:legal@callacy.com" className="text-primary hover:underline">legal@callacy.com</a>.
            </p>
          </motion.div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
