import { motion } from "framer-motion";
import { Shield, Eye, Lock, Database, Bell, Mail, Globe, Phone, Cookie, Users, AlertTriangle, FileText, Building2, Megaphone } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

type PolicyItem = { heading: string; text: string | string[] };
type PolicySection = {
  icon: React.ElementType;
  title: string;
  color: string;
  content: PolicyItem[];
};

const sections: PolicySection[] = [
  {
    icon: FileText, title: "Introduction & Scope", color: "from-slate-500 to-slate-600",
    content: [
      {
        heading: "Who We Are",
        text: "Callacy AI ('Callacy AI', 'we', 'us', or 'our') is an Australian technology company headquartered in Sydney, New South Wales, Australia. We operate an AI-powered voice agent platform that enables businesses to automate inbound and outbound phone calls using artificial intelligence. This Privacy Policy applies to all services, websites, and software provided by Callacy AI (collectively, the 'Platform' or 'Services')."
      },
      {
        heading: "Scope of This Policy",
        text: "This Privacy Policy governs the collection, use, storage, disclosure, and cross-border transfer of personal information by Callacy AI. It applies to: (a) Business Customers — organisations and individuals who subscribe to and configure the Platform; (b) End Users — individuals who interact with AI voice agents deployed by Business Customers (including callers); and (c) Website Visitors — individuals who visit callacy.com or related domains."
      },
      {
        heading: "Applicable Law",
        text: "Callacy AI complies with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). Where our Business Customers serve users in the European Economic Area or United Kingdom, we acknowledge our obligations as a data processor under the General Data Protection Regulation (GDPR) and UK GDPR respectively. Where applicable, we also comply with the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA). Nothing in this Policy limits the rights of individuals under applicable privacy law."
      },
      {
        heading: "Data Controller vs. Data Processor",
        text: "For information about Business Customers and Website Visitors, Callacy AI acts as the data controller. For personal information processed through the AI voice agents on behalf of Business Customers (including information about callers and their customers), Callacy AI acts as the data processor, processing such information solely on the documented instructions of the Business Customer. Business Customers are responsible as data controllers for ensuring they have appropriate legal bases and consents for the processing they configure on the Platform."
      },
    ]
  },
  {
    icon: Eye, title: "Information We Collect", color: "from-blue-500 to-indigo-500",
    content: [
      {
        heading: "Account & Registration Information",
        text: "When a Business Customer creates an account, we collect: full name; business name and ABN/ACN (where applicable); email address; phone number; billing address; and payment information (processed and tokenised via Stripe — we do not store raw card details). For agency accounts that manage multiple clients, we may also collect information about client sub-accounts created on the Platform."
      },
      {
        heading: "Call Data & Voice Interactions",
        text: "The core function of the Platform involves processing telephone calls. This includes: call audio (recordings, where enabled by the Business Customer); voice transcripts generated from calls; call metadata (duration, timestamp, caller ID, geographic routing data); AI-generated call summaries and outcomes; and voicemail recordings. Collection of call audio is subject to the call recording and consent provisions in Section 6."
      },
      {
        heading: "Caller & End User Information",
        text: "When individuals call a business using a Callacy AI agent, the following information may be processed: the caller's phone number (CLI/ANI); any personal information voluntarily provided during the call (e.g., name, appointment details, service enquiries, quote information); information retrieved from the Business Customer's CRM or third-party systems in real time to fulfil the call; and AI-assessed call intent and sentiment."
      },
      {
        heading: "Usage & Platform Data",
        text: "We collect information about how Business Customers interact with the Platform dashboard, including: AI agent configurations and workflow settings; campaign and automation configurations; feature usage logs; support interactions; login timestamps and IP addresses; and device and browser type. This data is used for security, service improvement, and billing purposes."
      },
      {
        heading: "Website & Cookies Data",
        text: "When you visit our websites, we collect: IP address; browser type and version; pages visited and time on site; referral source; and data collected via cookies and similar technologies. See Section 12 for our full Cookies Policy."
      },
      {
        heading: "Information From Third Parties",
        text: "We may receive information from: payment processors (Stripe) for subscription and billing events; telephony providers for call routing and number management; CRM or calendar integrations you authorise; and publicly available business registry information (for identity verification purposes)."
      },
    ]
  },
  {
    icon: Lock, title: "How We Use Your Information", color: "from-emerald-500 to-teal-500",
    content: [
      {
        heading: "Service Delivery",
        text: "We use your information to provide, operate, and maintain the Platform, including: routing and processing inbound and outbound calls; running AI voice agents and automating workflows as configured by Business Customers; processing appointments, quotes, and CRM updates; sending notifications (SMS, email) triggered by call outcomes; and managing subscriptions and billing."
      },
      {
        heading: "Service Improvement & Safety",
        text: "We use aggregated and anonymised usage data to: identify and resolve technical issues; improve AI accuracy and platform reliability; develop new features; detect and prevent fraud, abuse, and security incidents; and train internal quality assurance processes. We do not use caller or end-user personal information to train general-purpose AI models without explicit consent."
      },
      {
        heading: "Communications",
        text: "We may contact Business Customers for: account and billing notifications; security alerts; product updates and release notes; and — with your consent — marketing communications about new features or plans. You may withdraw consent to marketing communications at any time by clicking 'Unsubscribe' in any email or contacting privacy@callacy.com. We comply with the Spam Act 2003 (Cth) and CAN-SPAM Act."
      },
      {
        heading: "Legal & Compliance",
        text: "We may use or disclose personal information as required by law, court order, regulatory requirement, or to: protect the safety, rights, or property of Callacy AI, our customers, or the public; enforce our Terms of Service; respond to lawful government or law enforcement requests; and detect or prevent fraudulent or criminal activity."
      },
      {
        heading: "Use Limitation",
        text: "Callacy AI will not use caller or end-user personal information for purposes other than delivering the Service as configured by the relevant Business Customer. We do not sell personal information to third parties. We do not use personal information for targeted advertising unrelated to the Services."
      },
    ]
  },
  {
    icon: Phone, title: "Call Recording & Voice AI Processing", color: "from-red-600 to-rose-600",
    content: [
      {
        heading: "Call Recording Consent — Business Customer Obligation",
        text: "Recording telephone calls is regulated under the Telecommunications (Interception and Access) Act 1979 (Cth), state and territory listening device legislation (including the Surveillance Devices Act 2004 (Cth)), and equivalent laws in other jurisdictions. Business Customers are solely responsible for: obtaining all required consents from callers before or at the commencement of any recorded call; providing legally required disclosures (e.g., 'This call may be recorded'); configuring call recording in compliance with all applicable laws in each jurisdiction where they operate; and ensuring their privacy policy or caller disclosures reference any AI voice processing."
      },
      {
        heading: "How We Process Call Audio",
        text: "Where call recording is enabled by the Business Customer, audio is: transmitted in real time over encrypted connections; processed by speech-to-text transcription services; analysed by AI models to generate responses, summaries, and workflow outcomes; and stored in accordance with the retention settings configured by the Business Customer (default: 90 days, configurable on Enterprise plans). Callacy AI processes call audio exclusively as a data processor acting on the Business Customer's instructions."
      },
      {
        heading: "AI Voice Agent Disclosures",
        text: "Callacy AI recommends — and may require as a condition of service — that Business Customers disclose to callers at the beginning of each call that they are speaking with an AI voice agent. In jurisdictions where such disclosure is legally required, Business Customers must comply with those requirements. Callacy AI provides configurable call introduction messages to facilitate this disclosure."
      },
      {
        heading: "No Covert Interception",
        text: "Callacy AI does not facilitate the covert, unauthorised interception or recording of communications. Use of the Platform to record calls without lawful consent or authority is a material breach of our Terms of Service and may expose the Business Customer to civil and criminal liability."
      },
    ]
  },
  {
    icon: Users, title: "Third-Party Sharing & Sub-Processors", color: "from-purple-500 to-violet-500",
    content: [
      {
        heading: "Sub-Processors",
        text: "To deliver the Platform, Callacy AI engages the following categories of sub-processors who may access personal information: cloud infrastructure and hosting providers; telephony network carriers and call routing services; speech-to-text and AI inference providers; payment processors (Stripe); email and SMS delivery services; and customer support tools. An up-to-date list of sub-processors is available at callacy.com/sub-processors or by request to privacy@callacy.com. We maintain data processing agreements with all sub-processors."
      },
      {
        heading: "CRM & Integration Partners",
        text: "Business Customers may authorise the Platform to connect with third-party services (e.g., CRM platforms, calendar systems, accounting software). In those cases, Callacy AI acts as an intermediary at the Business Customer's direction. The Business Customer is responsible for ensuring that such integrations comply with their own privacy obligations and the terms of the relevant third-party service."
      },
      {
        heading: "Business Transfers",
        text: "In the event of a merger, acquisition, restructure, or sale of all or part of Callacy AI's business, personal information held by Callacy AI may be transferred to the acquirer as part of that transaction. We will notify affected individuals by email or prominent notice on our website prior to any such transfer and provide options where required by applicable law."
      },
      {
        heading: "Legal Disclosures",
        text: "We may disclose personal information to government authorities, regulators, courts, or law enforcement agencies where required by law or where we have a good-faith belief that disclosure is necessary to: comply with a legal obligation; protect the vital interests of any person; or investigate or prevent fraud, security incidents, or criminal activity."
      },
      {
        heading: "No Sale of Personal Information",
        text: "Callacy AI does not sell, rent, or trade personal information to third parties for commercial gain. Where the term 'sale' is broadly defined under applicable law (e.g., CCPA), we confirm that no such transactions occur with respect to personal information collected through the Platform."
      },
    ]
  },
  {
    icon: Globe, title: "International Data Transfers", color: "from-cyan-500 to-blue-500",
    content: [
      {
        heading: "Cross-Border Processing",
        text: "Callacy AI is headquartered in Sydney, Australia. To operate the Platform, personal information may be transferred to and processed in countries outside Australia, including but not limited to the United States. When transferring personal information outside Australia, Callacy AI takes reasonable steps to ensure that overseas recipients handle personal information in a manner consistent with the Australian Privacy Principles, in accordance with Australian Privacy Principle 8."
      },
      {
        heading: "GDPR Transfers",
        text: "For personal information of individuals in the European Economic Area or United Kingdom that is transferred outside those regions, Callacy AI relies on appropriate safeguards including: Standard Contractual Clauses approved by the European Commission or the UK Information Commissioner's Office; adequacy decisions where applicable; or other legally recognised transfer mechanisms. Copies of applicable transfer mechanisms are available on request."
      },
      {
        heading: "Your Acknowledgement",
        text: "By using the Platform, Business Customers acknowledge and agree that personal information may be transferred to and processed in countries outside their home jurisdiction. Callacy AI will process all data in accordance with this Privacy Policy and applicable contractual obligations regardless of where processing occurs."
      },
    ]
  },
  {
    icon: Database, title: "Data Storage & Retention", color: "from-orange-500 to-amber-500",
    content: [
      {
        heading: "Storage Infrastructure",
        text: "Callacy AI's primary infrastructure is hosted on cloud platforms with SOC 2 Type II certified data centres. Business Customers on Enterprise plans may request specific data residency options. All data is encrypted at rest and in transit."
      },
      {
        heading: "Retention — Business Customer Data",
        text: "Account and billing information is retained for the duration of the subscription and for seven (7) years thereafter, to comply with applicable tax and accounting obligations under the Income Tax Assessment Act 1997 (Cth). Usage logs and platform configuration data are retained for the duration of the subscription plus thirty (30) days following account closure."
      },
      {
        heading: "Retention — Call Data",
        text: "Call recordings and transcripts are retained for ninety (90) days by default. Business Customers may configure shorter retention windows through the Platform settings. Enterprise customers may request extended retention periods. Upon expiry of the configured retention period, recordings are permanently and irreversibly deleted from production systems within five (5) business days and from backup systems within thirty (30) days."
      },
      {
        heading: "Retention — Caller / End User Data",
        text: "Personal information about individual callers that is not stored in the Business Customer's CRM or explicitly retained for call records is processed transiently during the call. Where call summaries or outcomes are generated and stored, they are subject to the Business Customer's configured retention settings."
      },
      {
        heading: "Deletion Requests",
        text: "Business Customers may request deletion of their account data at any time by contacting privacy@callacy.com or through the account dashboard. We will action deletion requests within thirty (30) days and confirm completion in writing. Some data may be retained beyond this period where required by law (e.g., financial records, regulatory obligations) or for legitimate dispute resolution purposes."
      },
    ]
  },
  {
    icon: Shield, title: "Data Security", color: "from-indigo-500 to-blue-600",
    content: [
      {
        heading: "Technical Safeguards",
        text: "Callacy AI implements industry-standard technical and organisational security measures, including: AES-256 encryption for all data at rest; TLS 1.3 encryption for all data in transit; AES-256-GCM encryption for sensitive credentials (API keys, telephony credentials); strict role-based access controls limiting internal access to authorised personnel on a documented need-to-know basis; multi-factor authentication for all internal system access; and automated anomaly detection and alerting."
      },
      {
        heading: "Organisational Safeguards",
        text: "Our security programme includes: annual third-party penetration testing; regular internal security audits; employee security awareness training; vendor security assessments; and an incident response plan tested at least annually."
      },
      {
        heading: "SOC 2 Compliance",
        text: "Callacy AI maintains SOC 2 Type II certification covering the Trust Services Criteria of Security, Availability, and Confidentiality. Business Customers may request a copy of our SOC 2 report under NDA by contacting security@callacy.com."
      },
      {
        heading: "No Absolute Guarantee",
        text: "Despite our security measures, no method of electronic storage or transmission is 100% secure. Callacy AI will notify affected Business Customers and relevant regulatory authorities promptly in the event of a data breach that is likely to result in serious harm, in accordance with the Notifiable Data Breaches (NDB) scheme under Part IIIC of the Privacy Act 1988 (Cth) and, where applicable, GDPR Article 33/34."
      },
    ]
  },
  {
    icon: AlertTriangle, title: "Notifiable Data Breaches", color: "from-red-500 to-orange-500",
    content: [
      {
        heading: "Our Obligations",
        text: "Under the Notifiable Data Breaches scheme (NDB), Callacy AI is required to notify the Australian Information Commissioner and affected individuals where a data breach is likely to result in serious harm. We maintain a documented Incident Response Plan that governs detection, containment, assessment, and notification of data breaches."
      },
      {
        heading: "Notification Timeline",
        text: "Upon becoming aware of an eligible data breach, Callacy AI will: (a) notify affected Business Customers as soon as reasonably practicable and in any case within seventy-two (72) hours of becoming aware of the breach; (b) notify the Office of the Australian Information Commissioner (OAIC) within thirty (30) days of becoming aware of a suspected eligible data breach; and (c) where required under GDPR or other applicable law, notify the relevant supervisory authority within the prescribed timeframe."
      },
      {
        heading: "Business Customer Notification Obligations",
        text: "Business Customers who are notified by Callacy AI of a data breach affecting their callers or end users may themselves have independent notification obligations under the NDB scheme, GDPR, or other applicable law. Business Customers are solely responsible for complying with their own notification obligations."
      },
    ]
  },
  {
    icon: Bell, title: "Your Privacy Rights", color: "from-pink-500 to-rose-500",
    content: [
      {
        heading: "Australian Privacy Principles (All Users)",
        text: "Under the Privacy Act 1988 (Cth), you have the right to: access personal information Callacy AI holds about you (APP 12); request correction of inaccurate, incomplete, or out-of-date information (APP 13); know why a request for access or correction is declined and how to complain about that decision; and make a complaint to the Office of the Australian Information Commissioner (OAIC) if you believe your privacy rights have been breached."
      },
      {
        heading: "GDPR Rights (EEA & UK Users)",
        text: "Where GDPR applies, you additionally have the right to: erasure ('right to be forgotten') of your personal data in certain circumstances; restriction of processing where you contest accuracy or object to processing; data portability in a structured, machine-readable format; object to processing based on legitimate interests or for direct marketing; and not be subject to solely automated decision-making that produces significant legal effects. You also have the right to lodge a complaint with your local supervisory authority."
      },
      {
        heading: "CCPA Rights (California Residents)",
        text: "California residents have the right to: know the categories and specific pieces of personal information collected, disclosed, or 'sold'; delete personal information in certain circumstances; opt out of the 'sale' or 'sharing' of personal information (Callacy AI does not sell personal information); not be discriminated against for exercising CCPA rights; and correct inaccurate personal information. To submit a verifiable consumer request, contact privacy@callacy.com."
      },
      {
        heading: "How to Exercise Your Rights",
        text: "Business Customers may access and update their account information through the Platform dashboard. To exercise any privacy right, contact our Data Protection Officer at privacy@callacy.com with your full name, email address, and a description of your request. We will respond within thirty (30) days (or within the shorter period required under applicable law). We may require identity verification before actioning certain requests."
      },
    ]
  },
  {
    icon: Building2, title: "Agency & White-Label Arrangements", color: "from-teal-500 to-cyan-500",
    content: [
      {
        heading: "Agency Accounts",
        text: "Callacy AI offers white-label agency accounts that allow resellers to operate the Platform under their own brand and manage multiple client accounts. When an agency creates client sub-accounts, the agency is the primary account holder and accepts responsibility for ensuring that each client's use of the Platform complies with this Privacy Policy and all applicable laws."
      },
      {
        heading: "Data Isolation",
        text: "Callacy AI enforces strict logical data isolation between agency and client accounts. Client data is not accessible to other agencies or clients. The Platform implements multi-tenancy controls to ensure that each agency and client can access only their own data."
      },
      {
        heading: "White-Label Privacy Disclosures",
        text: "Agencies that present the Platform under their own brand are responsible for providing their clients and end users with appropriate privacy disclosures that accurately describe the processing performed on their behalf. Agencies must not represent to clients that the Platform is a proprietary technology without appropriate disclosures where required by law."
      },
    ]
  },
  {
    icon: Cookie, title: "Cookies & Tracking Technologies", color: "from-amber-500 to-yellow-500",
    content: [
      {
        heading: "What We Use",
        text: "Our website uses cookies and similar technologies, including: essential/functional cookies required for the website and Platform to operate; analytics cookies to understand how visitors use our website (e.g., page views, session duration) using aggregated, non-personally-identifiable data; and session cookies to maintain your authenticated session in the Platform dashboard."
      },
      {
        heading: "What We Don't Use",
        text: "Callacy AI does not use third-party advertising or behavioural tracking cookies on the Platform dashboard. We do not participate in cross-site advertising networks or sell browsing data to data brokers."
      },
      {
        heading: "Managing Cookies",
        text: "You can control and delete cookies through your browser settings. Disabling essential cookies may affect the functionality of the Platform. Analytics cookies can be disabled without affecting Platform functionality. Where required by applicable law (e.g., the Privacy and Electronic Communications Regulations in the UK/EU), we obtain consent before setting non-essential cookies."
      },
    ]
  },
  {
    icon: Megaphone, title: "Marketing & Communications", color: "from-violet-500 to-purple-600",
    content: [
      {
        heading: "Marketing Emails",
        text: "We send marketing emails only to Business Customers who have opted in to receive them. We comply with the Spam Act 2003 (Cth), which requires that all commercial electronic messages include a functional unsubscribe mechanism. You may opt out at any time by clicking 'Unsubscribe' in any marketing email or contacting privacy@callacy.com."
      },
      {
        heading: "Transactional Communications",
        text: "Regardless of marketing preferences, we may send transactional emails (e.g., invoices, security alerts, data breach notifications, account status notifications) as these are necessary for the provision of the Services. You cannot opt out of transactional communications while your account is active."
      },
      {
        heading: "Telemarketing",
        text: "Callacy AI does not conduct unsolicited telemarketing calls to Business Customers or individuals. Business Customers are responsible for ensuring that any outbound calling campaigns configured on the Platform comply with the Do Not Call Register Act 2006 (Cth), the Telecommunications (Telemarketing and Research Calls) Industry Standard, the US TCPA, and all other applicable telemarketing laws in each jurisdiction where they operate."
      },
    ]
  },
  {
    icon: Users, title: "Children's Privacy", color: "from-green-500 to-emerald-600",
    content: [
      {
        heading: "Age Restriction",
        text: "The Platform is not directed at individuals under the age of 18. Callacy AI does not knowingly collect personal information from minors. Business Customers must not configure AI voice agents to collect personal information from individuals they know or have reason to believe are under 18 without the consent of a parent or legal guardian."
      },
      {
        heading: "If We Become Aware of Minor's Data",
        text: "If Callacy AI becomes aware that it has inadvertently collected personal information from a minor without appropriate consent, we will take steps to delete that information as soon as practicable. Business Customers should notify us immediately at privacy@callacy.com if they become aware of such a situation."
      },
    ]
  },
  {
    icon: AlertTriangle, title: "Changes to This Policy", color: "from-slate-500 to-zinc-600",
    content: [
      {
        heading: "How We Notify You",
        text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or for other operational reasons. When we make material changes, we will: update the 'Last Updated' date at the top of this policy; notify Business Customers by email to the registered account email address at least fourteen (14) days before the change takes effect; and post a notice on the Platform dashboard."
      },
      {
        heading: "Continued Use",
        text: "Your continued use of the Platform after the effective date of an updated Privacy Policy constitutes acceptance of the revised terms. If you do not agree to a material change, you may close your account before the change takes effect."
      },
    ]
  },
];

export default function Privacy() {
  return (
    <PublicPageLayout
      title="Privacy Policy – Callacy AI | Australian Privacy Act Compliant"
      description="Callacy AI's comprehensive Privacy Policy. Compliant with the Australian Privacy Act 1988, GDPR, and CCPA. Learn how we collect, use, store, and protect your data. Last updated April 2026."
    >
      {/* ── Hero ── */}
      <section aria-label="Privacy Policy" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Last updated: 13 April 2026
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Privacy{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Policy</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
              Callacy AI is committed to protecting your privacy. This policy explains how we collect, use, store, and protect personal information in compliance with the Australian Privacy Act 1988 (Cth), the Australian Privacy Principles (APPs), GDPR, and CCPA.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              By using the Callacy AI Platform, you acknowledge that you have read and understood this Privacy Policy.
            </motion.p>
          </motion.div>
        </div>
      </section>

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
                  <span>{s.title}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* ── Sections ── */}
      <section className="py-4 px-4 pb-24">
        <div className="max-w-4xl mx-auto space-y-6">
          {sections.map((section, i) => (
            <motion.div key={section.title} initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
              className="bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 overflow-hidden">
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
                    {Array.isArray(item.text) ? (
                      <ul className="text-sm text-muted-foreground leading-relaxed list-disc list-inside space-y-1">
                        {item.text.map((t, j) => <li key={j}>{t}</li>)}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Complaints */}
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 overflow-hidden">
            <div className="flex items-center gap-4 p-6 border-b border-slate-200/50 dark:border-white/10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-slate-600 flex items-center justify-center shrink-0 shadow-md">
                <AlertTriangle className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold">{sections.length + 1}. Complaints & Dispute Resolution</h2>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <h3 className="font-semibold mb-1.5 text-foreground">Internal Complaints Process</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">If you believe Callacy AI has breached the Australian Privacy Principles or any other applicable privacy law, you may submit a written complaint to our Data Protection Officer at <a href="mailto:privacy@callacy.com" className="text-primary hover:underline">privacy@callacy.com</a>. Please include: your full name and contact details; a clear description of the alleged privacy breach; and any relevant dates or reference numbers. We will acknowledge receipt within five (5) business days and provide a substantive response within thirty (30) days. If we require additional time, we will notify you and explain the delay.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-1.5 text-foreground">External Complaints — OAIC</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">If you are not satisfied with our response to your complaint, you may lodge a complaint with the Office of the Australian Information Commissioner (OAIC) at www.oaic.gov.au or by calling 1300 363 992. EEA and UK users may also contact their local data protection supervisory authority. California residents may contact the California Privacy Protection Agency (CPPA).</p>
              </div>
            </div>
          </motion.div>

          {/* Contact DPO */}
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="bg-gradient-to-br from-red-700/10 to-rose-500/10 rounded-2xl border border-red-200/20 p-6">
            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold mb-1">Contact Our Data Protection Officer</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  For any questions, access requests, deletion requests, or privacy complaints, contact our Data Protection Officer:
                </p>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <p><strong className="text-foreground">Email:</strong> <a href="mailto:privacy@callacy.com" className="text-primary hover:underline">privacy@callacy.com</a></p>
                  <p><strong className="text-foreground">Postal:</strong> Data Protection Officer, Callacy AI, Level 27, 1 O'Connell Street, Sydney NSW 2000, Australia</p>
                  <p><strong className="text-foreground">Response time:</strong> Within 5 business days for acknowledgment; 30 days for substantive response</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Governing Law */}
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="text-center py-4">
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              This Privacy Policy is governed by the laws of New South Wales, Australia. Any dispute arising from this Policy is subject to the exclusive jurisdiction of the courts of New South Wales, without prejudice to your rights to lodge a complaint with a relevant supervisory authority in your jurisdiction. This Privacy Policy was last updated on 13 April 2026 and supersedes all prior versions.
            </p>
          </motion.div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
