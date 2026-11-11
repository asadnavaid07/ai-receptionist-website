import { motion } from "framer-motion";
import {
  FileText, AlertCircle, CreditCard, Ban, Scale, Mail,
  Shield, Phone, Cpu, Building2, Globe, Zap, Users, Lock, RefreshCw, UserX
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

type TermItem = { heading: string; text: string };
type TermSection = { icon: React.ElementType; title: string; color: string; content: TermItem[] };

const sections: TermSection[] = [
  {
    icon: FileText, title: "Agreement to Terms & Definitions", color: "from-slate-500 to-slate-600",
    content: [
      {
        heading: "Legally Binding Agreement",
        text: "These Terms of Service ('Terms') constitute a legally binding contract between you ('Customer', 'you', or 'your') and Callacy AI ('Callacy AI', 'we', 'us', or 'our'), an Australian company headquartered at Level 27, 1 O'Connell Street, Sydney NSW 2000, Australia. By accessing or using the Callacy AI platform, website, APIs, or any related services (collectively, the 'Platform' or 'Services'), you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you do not agree, you must not access or use the Services."
      },
      {
        heading: "Authority to Bind",
        text: "If you are accepting these Terms on behalf of a company or other legal entity, you represent and warrant that you have the legal authority to bind that entity to these Terms. In that case, 'you' and 'your' will refer to that entity. You must be at least 18 years of age to use the Services."
      },
      {
        heading: "Key Definitions",
        text: "In these Terms: 'Business Customer' means any organisation or individual who subscribes to or uses the Platform to deploy AI voice agents; 'End User' or 'Caller' means an individual who interacts with an AI voice agent deployed by a Business Customer; 'Agency' means a Business Customer that manages multiple client sub-accounts under a white-label arrangement; 'Content' means all data, text, audio, transcripts, and information uploaded to or processed by the Platform; 'AI Agent' means an artificial-intelligence-powered voice agent configured and deployed through the Platform; 'Subscription' means the recurring plan you select to access the Platform; 'Metered Services' means features billed on a usage basis (e.g., call minutes, AI workflow compiles); and 'Australian Consumer Law' or 'ACL' means Schedule 2 to the Competition and Consumer Act 2010 (Cth)."
      },
      {
        heading: "Modifications to Terms",
        text: "We may update these Terms from time to time to reflect changes in law, technology, or our services. We will provide at least fourteen (14) days' written notice of material changes by email to your registered address and by in-platform notice before they take effect. Your continued use of the Platform after the effective date of the updated Terms constitutes acceptance of those changes. If you do not agree to the updated Terms, you must stop using the Platform and may cancel your Subscription before the changes take effect."
      },
    ]
  },
  {
    icon: Cpu, title: "Description of Services & AI Limitations", color: "from-blue-500 to-indigo-500",
    content: [
      {
        heading: "What We Provide",
        text: "Callacy AI is a multi-tenant SaaS platform that enables Business Customers to deploy AI-powered voice agents for inbound and outbound telephone call management. Services include: AI voice agent configuration and deployment; inbound call answering, qualification, and routing; outbound call campaigns; appointment booking and CRM integrations; natural language workflow automation; real-time call transcription and summarisation; call analytics and reporting; and API access for custom integrations."
      },
      {
        heading: "AI Technology — Important Limitations",
        text: "The Platform uses artificial intelligence and machine learning technologies. You acknowledge and agree that: (a) AI responses may occasionally be inaccurate, incomplete, inappropriate, or unsuitable for your specific use case ('AI Errors'); (b) the Platform is not a substitute for professional judgement, legal advice, medical advice, financial advice, or any other regulated professional service; (c) AI voice agents may misunderstand caller intent or fail to handle complex or novel situations; (d) Callacy AI does not guarantee that AI Agents will perform to any specific standard of accuracy or completeness; and (e) you are solely responsible for monitoring, reviewing, and correcting AI-generated outputs and for any consequences arising from reliance on those outputs."
      },
      {
        heading: "Service Availability",
        text: "Callacy AI targets a platform uptime of 99.9% measured on a rolling monthly basis, excluding scheduled maintenance windows (announced at least 48 hours in advance) and downtime caused by factors outside our reasonable control. Where we offer a formal Service Level Agreement ('SLA') under your Subscription plan, the terms of that SLA govern your remedies for uptime failures. Uptime commitments do not apply to Metered Services, third-party integrations, or services offered during a free trial."
      },
      {
        heading: "Platform Changes",
        text: "We reserve the right to modify, update, or discontinue any feature of the Platform at any time, provided that we will not materially reduce the core functionality of your active Subscription plan without providing at least thirty (30) days' notice. We may add features, change functionality, or introduce new pricing tiers at any time."
      },
    ]
  },
  {
    icon: Lock, title: "Account Registration & Security", color: "from-cyan-500 to-blue-500",
    content: [
      {
        heading: "Account Requirements",
        text: "To access the Platform, you must register for an account by providing accurate, current, and complete information, including a valid business email address, business name, and billing details. You agree to maintain and promptly update your account information. Providing false or misleading information is grounds for immediate account termination."
      },
      {
        heading: "Account Security",
        text: "You are solely responsible for maintaining the confidentiality and security of your account credentials, including passwords and API keys. You are responsible for all activity that occurs under your account, whether or not authorised by you. You must notify us immediately at security@callacy.com if you become aware of any unauthorised access to or use of your account. We will not be liable for any loss or damage arising from your failure to maintain the security of your credentials."
      },
      {
        heading: "One Account Per Entity",
        text: "Each organisation may maintain one primary account unless separately agreed in writing (e.g., Agency accounts with multi-client access). Creating multiple accounts to circumvent usage limits, free trial restrictions, or pricing is prohibited and may result in termination of all associated accounts."
      },
    ]
  },
  {
    icon: CreditCard, title: "Subscriptions, Billing & Payment", color: "from-emerald-500 to-teal-500",
    content: [
      {
        heading: "Subscription Plans",
        text: "The Platform is offered on subscription plans billed monthly or annually, as described on the pricing page at callacy.com/pricing. All prices are quoted in Australian Dollars (AUD) inclusive of GST unless otherwise stated. Annual plans are billed in advance and are subject to the refund terms set out below."
      },
      {
        heading: "Free Trial",
        text: "We may offer a free trial period for new Business Customers. During the trial, certain features or usage caps may apply. We reserve the right to require a valid payment method before the trial commences. Unless you cancel before the end of the trial period, your Subscription will automatically commence and your payment method will be charged. Trial periods are available once per organisation; creating multiple accounts to exploit trial periods is prohibited."
      },
      {
        heading: "Automatic Renewal",
        text: "Subscriptions automatically renew at the end of each billing period (monthly or annual) at the then-current plan price unless you cancel before the renewal date via your account dashboard or by contacting support@callacy.com. You authorise Callacy AI to charge your payment method on file for each renewal period."
      },
      {
        heading: "Metered & Usage-Based Billing",
        text: "Certain features are billed on a metered basis in addition to your base Subscription, including: call minutes beyond your plan's included allowance; AI natural language workflow compiles beyond your free or pack balance; and additional phone number provisioning. Metered charges are calculated at the rates published on the pricing page and deducted from your Callacy Wallet balance or charged to your payment method at the end of each billing cycle."
      },
      {
        heading: "Callacy Wallet & Credits",
        text: "The Platform may include a prepaid wallet ('Callacy Wallet') for funding metered usage. Credits purchased for the Wallet are non-refundable and are not transferable between accounts. Credits have no cash value and may not be exchanged for currency. Unused credits expire upon account termination."
      },
      {
        heading: "Payment Processing",
        text: "All payments are processed by Stripe. By providing your payment details, you agree to Stripe's terms of service available at stripe.com. Callacy AI does not store raw credit card or bank account details. In the event of a failed payment, we will attempt to re-process the payment and will notify you by email. If a payment remains outstanding for more than seven (7) days, we may suspend your access to the Platform."
      },
      {
        heading: "Price Changes",
        text: "We may change Subscription prices or Metered Service rates with at least thirty (30) days' written notice. Price changes take effect at the start of your next billing cycle following the notice period. Your continued use of the Platform after a price change constitutes acceptance of the new pricing."
      },
      {
        heading: "Refunds & Cancellations",
        text: "Monthly Subscriptions are non-refundable. Annual Subscriptions may be eligible for a pro-rated refund of unused months if cancelled within fourteen (14) days of purchase, provided that no material usage of the Platform has occurred during that period (determined at our reasonable discretion). Metered charges, wallet credits, and one-time purchases (including AI workflow packs and phone numbers) are non-refundable. Nothing in this clause limits any rights you may have under the Australian Consumer Law."
      },
      {
        heading: "Taxes & GST",
        text: "All prices are quoted inclusive of Australian GST where applicable. If you are located outside Australia, prices may be displayed exclusive of applicable local taxes, which may be added at checkout. You are responsible for all applicable taxes in your jurisdiction except for taxes levied on Callacy AI's income."
      },
    ]
  },
  {
    icon: AlertCircle, title: "Acceptable Use Policy", color: "from-orange-500 to-amber-500",
    content: [
      {
        heading: "Permitted Use",
        text: "You may use the Platform solely for legitimate business purposes in accordance with these Terms and all applicable laws. Permitted uses include: automating inbound customer enquiries; outbound appointment reminders and follow-ups; lead qualification; customer support; internal business process automation; and related voice workflow use cases."
      },
      {
        heading: "Prohibited Activities",
        text: "You must not use the Platform to: (a) make unsolicited commercial calls to individuals who have not consented ('spam calls'); (b) engage in deceptive, misleading, or fraudulent conduct; (c) harass, threaten, intimidate, or abuse any person; (d) collect personal information from callers without their knowledge or consent; (e) impersonate any person, business, or government authority deceptively; (f) conduct illegal telemarketing or violate any applicable telemarketing law; (g) transmit viruses, malware, or malicious code; (h) attempt to circumvent or disable any security feature of the Platform; (i) reverse engineer, decompile, or disassemble any component of the Platform; (j) resell or sublicense access to the Platform except as permitted under an Agency agreement; (k) exceed fair use limits or abuse metered allocations; or (l) use the Platform in any way that violates applicable law."
      },
      {
        heading: "AI Agent Conduct",
        text: "You are solely responsible for all AI Agent configurations, scripts, knowledge base content, and workflow automations you create on the Platform. You must ensure that your AI Agents: disclose to callers that they are interacting with an AI voice agent where required by law or where reasonably expected by the caller; do not make false, misleading, or deceptive representations; do not collect sensitive personal information (health, financial, government identifiers) without appropriate legal authority; and comply with all laws applicable to your industry and jurisdiction."
      },
      {
        heading: "Enforcement",
        text: "Violation of this Acceptable Use Policy may result in immediate suspension or termination of your account without refund, and may be reported to the Australian Communications and Media Authority (ACMA), the Australian Competition and Consumer Commission (ACCC), or other relevant law enforcement authorities. We reserve the right to investigate suspected violations and cooperate fully with any such authority."
      },
    ]
  },
  {
    icon: Phone, title: "Call Recording, Telemarketing & Legal Compliance", color: "from-red-600 to-rose-600",
    content: [
      {
        heading: "Your Legal Responsibility",
        text: "You are solely and exclusively responsible for ensuring that your use of the Platform — including all AI Agent calls, outbound campaigns, call recordings, SMS messages, and automated communications — complies with all applicable laws in every jurisdiction in which you operate or where your callers are located. This includes, without limitation: the Telecommunications (Interception and Access) Act 1979 (Cth); the Surveillance Devices Act 2004 (Cth) and equivalent state/territory legislation; the Do Not Call Register Act 2006 (Cth) and the Telecommunications (Telemarketing and Research Calls) Industry Standard; the Spam Act 2003 (Cth); the Privacy Act 1988 (Cth) and Australian Privacy Principles; the US Telephone Consumer Protection Act (TCPA); the EU/UK General Data Protection Regulation (GDPR) where applicable; and all other applicable consumer protection, privacy, and communications laws."
      },
      {
        heading: "Call Recording — Consent Obligation",
        text: "Where you enable call recording features, you are solely responsible for obtaining all legally required consents from all parties to each recorded call before or at the commencement of recording. This includes providing any legally required disclosures. Callacy AI processes call audio exclusively as a data processor acting on your instructions. Callacy AI has no responsibility or liability for your failure to obtain proper recording consent, and you agree to indemnify and hold Callacy AI harmless from any claim, penalty, or liability arising from your failure to comply with recording laws."
      },
      {
        heading: "Outbound Calling Compliance",
        text: "If you use the Platform to make outbound calls or run campaigns, you must: maintain and respect a current Do Not Call list; honour any consumer opt-out or revocation of consent immediately; comply with permitted calling hours in all relevant jurisdictions; not use automated or pre-recorded messages to residential numbers without lawful prior express written consent; and ensure all campaign content is truthful, not misleading, and compliant with applicable advertising standards."
      },
      {
        heading: "SMS & Electronic Messaging",
        text: "If you use the Platform to send SMS or other electronic messages, you must comply with the Spam Act 2003 (Cth), the TCPA (for US recipients), and all applicable electronic messaging laws. You must have obtained the recipient's express or inferred consent (as applicable under law), include a functional opt-out mechanism in all commercial messages, and honour opt-out requests promptly."
      },
      {
        heading: "Indemnity for Compliance Failures",
        text: "You agree to indemnify, defend, and hold harmless Callacy AI and its officers, directors, employees, agents, and sub-contractors from and against any claim, demand, proceeding, penalty, fine, liability, loss, damage, or expense (including reasonable legal fees) arising from or relating to: your failure to comply with any applicable law; your use of call recording, outbound calling, or messaging features; any AI Agent content you configure; or any third-party claim arising from your use of the Platform."
      },
    ]
  },
  {
    icon: Shield, title: "Intellectual Property", color: "from-violet-500 to-purple-600",
    content: [
      {
        heading: "Our Intellectual Property",
        text: "The Platform, including all software, source code, algorithms, AI models, user interfaces, designs, documentation, trademarks, and all related intellectual property rights, are and remain the exclusive property of Callacy AI and its licensors. These Terms do not transfer any ownership rights to you. All rights not expressly granted herein are reserved."
      },
      {
        heading: "Licence to You",
        text: "Subject to your compliance with these Terms and payment of applicable fees, Callacy AI grants you a limited, non-exclusive, non-transferable, non-sublicensable, revocable licence to access and use the Platform solely for your internal business purposes during your active Subscription. This licence does not permit you to copy, modify, distribute, sell, create derivative works of, or otherwise exploit any part of the Platform."
      },
      {
        heading: "Your Content",
        text: "You retain ownership of all Content you upload to or create on the Platform (including AI Agent configurations, knowledge base content, scripts, and call data). By submitting Content to the Platform, you grant Callacy AI a limited, non-exclusive, worldwide, royalty-free licence to store, process, and use your Content solely to deliver and improve the Services as described in these Terms and our Privacy Policy."
      },
      {
        heading: "Feedback",
        text: "If you provide Callacy AI with suggestions, feedback, or ideas regarding the Platform ('Feedback'), you grant Callacy AI an irrevocable, perpetual, royalty-free, worldwide licence to use that Feedback without restriction or obligation to you. Feedback does not constitute confidential information unless separately agreed in writing."
      },
      {
        heading: "No AI Model Training on Your Data",
        text: "Callacy AI does not use your Content, call audio, transcripts, or caller data to train general-purpose or third-party AI models without your explicit consent. Aggregated, anonymised, and de-identified usage statistics may be used for internal product improvement purposes."
      },
    ]
  },
  {
    icon: Building2, title: "Agency & White-Label Terms", color: "from-teal-500 to-cyan-500",
    content: [
      {
        heading: "Agency Accounts",
        text: "Callacy AI may permit approved Business Customers ('Agencies') to create and manage multiple client sub-accounts under a white-label arrangement. By operating as an Agency, you accept full responsibility for: ensuring each client sub-account complies with these Terms and all applicable laws; providing appropriate privacy disclosures and obtaining necessary consents from your clients and their callers; managing billing and payment obligations for all sub-accounts; and any breach of these Terms by any client sub-account you manage."
      },
      {
        heading: "White-Label Restrictions",
        text: "Agencies may brand the Platform under their own name but must not: represent to clients that the underlying technology is proprietary technology developed by the Agency, where doing so would be misleading; remove or obscure any mandatory legal notices required by Callacy AI; or configure client sub-accounts in violation of these Terms."
      },
      {
        heading: "Agency Liability",
        text: "Agencies are jointly and severally liable with their client sub-accounts for any breach of these Terms, any applicable law, or any obligation owed to Callacy AI. Callacy AI may terminate Agency access and all associated client sub-accounts where any material breach by the Agency or any client account is not remedied within seven (7) days of written notice."
      },
    ]
  },
  {
    icon: Globe, title: "Third-Party Services & Integrations", color: "from-amber-500 to-yellow-500",
    content: [
      {
        heading: "Third-Party Services",
        text: "The Platform may integrate with or link to third-party services, including telephony providers, CRM platforms, calendar systems, payment processors, and AI service providers ('Third-Party Services'). Your use of Third-Party Services is governed by the terms of service and privacy policies of those third parties. Callacy AI is not responsible for the availability, accuracy, content, or legality of any Third-Party Service."
      },
      {
        heading: "No Endorsement",
        text: "Reference to any Third-Party Service does not constitute an endorsement, sponsorship, or recommendation by Callacy AI. You access and use Third-Party Services at your own risk."
      },
      {
        heading: "Telephony Providers",
        text: "Telephone calls made through the Platform are routed via third-party telephony providers. Call quality, routing, and availability may be affected by factors outside Callacy AI's control, including telecommunications network conditions. Callacy AI is not liable for any failure, degradation, or interruption in telephony services caused by third-party providers."
      },
    ]
  },
  {
    icon: Zap, title: "Disclaimers & No Warranties", color: "from-yellow-500 to-orange-500",
    content: [
      {
        heading: "Services Provided 'As Is'",
        text: "To the maximum extent permitted by law, the Platform is provided on an 'AS IS' and 'AS AVAILABLE' basis without any representation or warranty of any kind, whether express, implied, or statutory. Callacy AI expressly disclaims all implied warranties, including implied warranties of merchantability, fitness for a particular purpose, accuracy, completeness, non-infringement, and any warranties arising from course of dealing or usage of trade."
      },
      {
        heading: "AI Accuracy Disclaimer",
        text: "Callacy AI does not warrant that AI Agent responses will be accurate, complete, appropriate, or free from error. AI technology is probabilistic in nature and may produce unexpected outputs. You assume all risk associated with reliance on AI-generated content, transcripts, summaries, and recommendations produced by the Platform."
      },
      {
        heading: "Australian Consumer Law",
        text: "Nothing in these Terms excludes, restricts, or modifies any right or remedy, or any guarantee, warranty, or other term or condition, implied or imposed by the Australian Consumer Law that cannot lawfully be excluded or limited ('Non-Excludable Guarantees'). Where Callacy AI is in breach of a Non-Excludable Guarantee and the relevant law permits Callacy AI to limit its liability, Callacy AI's liability is limited — at Callacy AI's election — to: (a) supplying the Services again; or (b) paying the cost of having the Services supplied again."
      },
    ]
  },
  {
    icon: Scale, title: "Limitation of Liability", color: "from-purple-500 to-violet-600",
    content: [
      {
        heading: "Exclusion of Consequential Loss",
        text: "To the maximum extent permitted by law, Callacy AI, its affiliates, officers, directors, employees, agents, and licensors shall not be liable to you for any indirect, incidental, special, consequential, punitive, or exemplary loss or damage of any kind, including: loss of revenue or profits; loss of data or business information; loss of business opportunity; loss of goodwill or reputation; business interruption; or any other economic or intangible loss, even if Callacy AI has been advised of the possibility of such damages."
      },
      {
        heading: "Aggregate Liability Cap",
        text: "Subject to the Non-Excludable Guarantees, Callacy AI's total aggregate liability to you under or in connection with these Terms (whether in contract, tort including negligence, statute, or otherwise) shall not exceed the greater of: (a) the total fees paid by you to Callacy AI in the twelve (12) months immediately preceding the event giving rise to the claim; or (b) AUD $500."
      },
      {
        heading: "Essential Basis",
        text: "You acknowledge that the limitations of liability in these Terms are an essential element of the basis on which Callacy AI makes the Platform available to you. Callacy AI would not be able to offer the Platform on the terms set out in these Terms without these limitations."
      },
      {
        heading: "Exclusions from Liability Cap",
        text: "The aggregate liability cap does not apply to: (a) death or personal injury caused by Callacy AI's negligence; (b) fraud or fraudulent misrepresentation by Callacy AI; (c) any liability that cannot be excluded or limited under Australian law; or (d) your obligation to pay fees due under these Terms."
      },
    ]
  },
  {
    icon: Users, title: "Indemnification", color: "from-rose-500 to-pink-600",
    content: [
      {
        heading: "Your Indemnity",
        text: "You agree to indemnify, defend (at Callacy AI's option), and hold harmless Callacy AI and its affiliates, officers, directors, employees, agents, and licensors from and against any and all claims, demands, proceedings, liabilities, losses, damages, penalties, fines, costs, and expenses (including reasonable legal fees) arising out of or relating to: (a) your breach of these Terms or any applicable law; (b) your Content or any AI Agent configuration you create; (c) your failure to obtain required consents for call recording or electronic messaging; (d) any claim by a third party (including a Caller or client) arising from your use of the Platform; (e) infringement of any intellectual property or other right of any person by you; or (f) any wilful misconduct or fraud by you or your personnel."
      },
      {
        heading: "Indemnity Process",
        text: "Callacy AI will notify you promptly of any claim for which indemnification is sought and will provide reasonable cooperation in the defence of that claim (at your cost). You may not settle any claim that imposes any obligation or liability on Callacy AI without Callacy AI's prior written consent, not to be unreasonably withheld."
      },
    ]
  },
  {
    icon: RefreshCw, title: "Suspension & Termination", color: "from-slate-500 to-zinc-600",
    content: [
      {
        heading: "Termination by You",
        text: "You may cancel your Subscription at any time via your account dashboard. Cancellation takes effect at the end of your current billing period. You will retain access to the Platform until the end of that period. Except as provided in the Refunds section, no refunds are payable for unused portions of a billing period."
      },
      {
        heading: "Suspension or Termination by Callacy AI",
        text: "Callacy AI may suspend or terminate your access to the Platform immediately and without notice if: (a) you materially breach these Terms (including the Acceptable Use Policy) and, where the breach is capable of remedy, fail to remedy it within seven (7) days of written notice; (b) you fail to pay any amount due for more than fourteen (14) days after the due date; (c) you become insolvent, enter administration, liquidation, or any form of insolvency administration; (d) your use of the Platform creates a security risk or legal liability for Callacy AI; or (e) we are required to do so by law or court order. Callacy AI may also terminate your Subscription for any other reason by giving thirty (30) days' written notice."
      },
      {
        heading: "Effect of Termination",
        text: "Upon termination: (a) all licences granted under these Terms immediately cease; (b) you must cease all use of the Platform; (c) any outstanding fees become immediately due and payable; (d) Callacy AI will retain your data for thirty (30) days following termination (or such longer period as required by law), after which it will be permanently deleted; and (e) where termination is caused by your breach, you forfeit any right to a refund. Sections of these Terms that by their nature should survive termination will survive, including Intellectual Property, Limitation of Liability, Indemnification, and Governing Law."
      },
    ]
  },
  {
    icon: AlertCircle, title: "Force Majeure", color: "from-gray-500 to-slate-600",
    content: [
      {
        heading: "Force Majeure Events",
        text: "Callacy AI will not be in breach of these Terms and will not be liable for any failure or delay in performing its obligations where such failure or delay is caused by circumstances beyond Callacy AI's reasonable control, including: acts of God; natural disasters; pandemic or epidemic; war; terrorism; government action or regulation; industrial action; failure of telecommunications or internet infrastructure; or failure of third-party service providers ('Force Majeure Event'). Callacy AI will use reasonable endeavours to minimise the impact of a Force Majeure Event and to resume performance as soon as practicable."
      },
    ]
  },
  {
    icon: Globe, title: "Governing Law & Dispute Resolution", color: "from-indigo-500 to-blue-600",
    content: [
      {
        heading: "Governing Law",
        text: "These Terms and any dispute arising from or in connection with them (including non-contractual disputes) are governed by the laws of New South Wales, Australia, without regard to its conflict of law principles."
      },
      {
        heading: "Dispute Resolution Process",
        text: "If a dispute arises in connection with these Terms, the parties must: (a) within ten (10) business days of a party notifying the other of a dispute in writing, attempt in good faith to resolve the dispute through direct negotiations between senior representatives of each party; (b) if the dispute is not resolved within twenty (20) business days of the initial notice (or such longer period as the parties agree), either party may refer the dispute to mediation administered by the Resolution Institute (or a mediator agreed between the parties); and (c) if the dispute is not resolved through mediation within forty-five (45) days of appointment of the mediator, either party may commence legal proceedings."
      },
      {
        heading: "Jurisdiction",
        text: "Subject to the dispute resolution process above, each party irrevocably submits to the exclusive jurisdiction of the courts of New South Wales, Australia. Nothing prevents Callacy AI from seeking urgent injunctive or equitable relief in any court of competent jurisdiction."
      },
      {
        heading: "International Users",
        text: "If you access the Platform from outside Australia, you do so at your own initiative and are responsible for compliance with local laws. These Terms do not limit any rights that cannot be excluded under the laws of your jurisdiction."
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
    icon: FileText, title: "General Provisions", color: "from-slate-400 to-slate-500",
    content: [
      {
        heading: "Entire Agreement",
        text: "These Terms, together with the Privacy Policy and any additional terms applicable to specific features or plans (including any executed order forms or Service Level Agreements), constitute the entire agreement between you and Callacy AI in relation to the Platform and supersede all prior agreements, representations, and understandings."
      },
      {
        heading: "Severability",
        text: "If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, that provision will be modified to the minimum extent necessary to make it enforceable, or severed if modification is not possible, without affecting the remaining provisions."
      },
      {
        heading: "Waiver",
        text: "Failure by Callacy AI to enforce any provision of these Terms on any occasion does not constitute a waiver of Callacy AI's right to enforce that provision on any other occasion or any other provision at any time."
      },
      {
        heading: "Assignment",
        text: "You may not assign, novate, or otherwise transfer your rights or obligations under these Terms without Callacy AI's prior written consent. Callacy AI may assign its rights and obligations under these Terms to an affiliate or in connection with a merger, acquisition, or sale of assets, with written notice to you. These Terms bind and benefit the parties' respective successors and permitted assigns."
      },
      {
        heading: "Notices",
        text: "Notices to Callacy AI under these Terms must be sent to legal@callacy.com or by post to Level 27, 1 O'Connell Street, Sydney NSW 2000, Australia. Notices to you will be sent to your registered email address. Notices are effective when received."
      },
      {
        heading: "No Partnership or Agency",
        text: "Nothing in these Terms creates or implies any partnership, joint venture, agency, employment, or franchise relationship between you and Callacy AI."
      },
    ]
  },
];

export default function Terms() {
  return (
    <PublicPageLayout
      title="Terms of Service – Callacy AI | Governed by NSW Law"
      description="Callacy AI Terms of Service — the legally binding agreement governing your use of the Callacy AI platform. Governed by the laws of New South Wales, Australia. Last updated April 2026."
    >
      {/* ── Hero ── */}
      <section aria-label="Terms of Service" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <FileText className="w-4 h-4" />
              Last updated: 13 April 2026
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Terms of{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Service</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
              These Terms constitute a legally binding agreement between you and Callacy AI. Please read them carefully before using the Platform.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Governed by the laws of New South Wales, Australia. By using the Platform, you agree to these Terms.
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
                <h3 className="font-semibold mb-1">Legal Questions?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  For legal enquiries regarding these Terms, contact our legal team:
                </p>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <p><strong className="text-foreground">Email:</strong> <a href="mailto:legal@callacy.com" className="text-primary hover:underline">legal@callacy.com</a></p>
                  <p><strong className="text-foreground">Postal:</strong> Legal Team, Callacy AI, Level 27, 1 O'Connell Street, Sydney NSW 2000, Australia</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Governing law footer */}
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}
            className="text-center py-4">
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              These Terms of Service are governed by the laws of New South Wales, Australia. Last updated 13 April 2026. These Terms supersede all prior versions. If you have any questions, contact <a href="mailto:legal@callacy.com" className="text-primary hover:underline">legal@callacy.com</a>.
            </p>
          </motion.div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
