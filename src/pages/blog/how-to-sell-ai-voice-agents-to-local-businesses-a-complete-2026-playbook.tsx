import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Phone, Mic } from "lucide-react";
import PublicHeader from "@/components/layout/public-header";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to Sell AI Voice Agents to Local Businesses in 2026",
  "description": "Learn how to sell AI voice agents to local businesses in 2026. A practical playbook covering pricing, pitching, demos, objections, and white label voice AI strategies that close deals.",
  "url": "https://callacy.com/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook",
  "datePublished": "2026-05-09",
  "dateModified": "2026-05-09",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.png" } },
  "image": "https://callacy.com/logo.png"
};

export default function HowToSellAIVoiceAgents() {
  return (
    <>
      <title>How to Sell AI Voice Agents to Local Businesses in 2026</title>
      <meta name="description" content="Learn how to sell AI voice agents to local businesses in 2026. A practical playbook covering pricing, pitching, demos, objections, and white label voice AI strategies that close deals." />
      <link rel="canonical" href="https://callacy.com/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook" />
      <meta property="og:title" content="How to Sell AI Voice Agents to Local Businesses in 2026" />
      <meta property="og:description" content="Learn how to sell AI voice agents to local businesses in 2026. A practical playbook covering pricing, pitching, demos, objections, and white label voice AI strategies that close deals." />
      <meta property="og:url" content="https://callacy.com/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="How to Sell AI Voice Agents to Local Businesses in 2026" />
      <meta name="twitter:description" content="Learn how to sell AI voice agents to local businesses in 2026. A practical playbook covering pricing, pitching, demos, objections, and white label voice AI strategies that close deals." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-28 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
                <ArrowRight className="w-4 h-4 rotate-180" />
                Back to Blog
              </Link>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-medium">
                    Guide
                  </span>
                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    18 min read
                  </div>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                How to Sell AI Voice Agents to Local Businesses:{" "}
                <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                  A Complete 2026 Playbook
                </span>
              </h1>
            </motion.div>
            <img 
                    src="/BlogPictures/ai-phone-agents-ultimate-guide-scaling-business-calls.png" 
                    alt="how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook"
                  title="how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook"
                  className="w-full rounded-2xl shadow-xl"
                />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="prose prose-lg max-w-none dark:prose-invert"
            >
              <p>Selling <strong>AI voice agents</strong> to local businesses sounds simple on paper. Build a smart phone agent, demo it to a dentist or a real estate broker, and watch the contracts roll in. In reality, most agencies and resellers struggle to move past the first three calls. The technology is ready. The market is hungry. But the sales motion is different from anything you've sold before.</p>

              <p>This 2026 playbook is built for agencies, freelancers, SaaS founders, and consultants who want to sell <strong>AI voice agents</strong> to local businesses and actually close deals. It covers what's working right now, what local owners care about, how to price, how to demo, and how to handle the objections that kill most pitches before they start.</p>

              <p>If you're learning how to sell <strong>AI voice agents</strong> to local businesses, the goal isn't to sound like a tech vendor. It's to sound like someone who solves a problem the owner has been bleeding money on for years: missed calls.</p>

              <h2>Why Local Businesses Are Finally Ready for AI Voice Agents in 2026</h2>

              <p>Three years ago, an <strong> <Link href="/blog/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link></strong> felt experimental. Owners worried it would sound robotic, frustrate customers, or hang up on emergencies. Today, those fears have softened. Voice models handle interruptions, accents, and natural pauses well enough that the average caller often doesn't notice they're speaking to AI.</p>

              <p>What changed for local owners is mostly economic. Labor costs for front-desk staff have climbed. Hiring is harder. Phones still ring, but smaller teams pick up fewer of them. A single missed call at a med spa or a roofing company can be a $400 to $4,000 lost lead. Multiply that by a few dozen missed calls a month and the math becomes painful.</p>

              <p>This is the wedge. You're not selling AI. You're selling captured revenue.</p>

              <h2>Understand the Buyer Before You Build the Pitch</h2>

              <p>Local business owners are not enterprise buyers. They are not impressed by model names, latency benchmarks, or LLM comparisons. They are tired, busy, and skeptical of anyone who sounds like they're reading from a script.</p>

              <p>Before you sell, build a picture of the person across the table.</p>

              <p>A dental practice owner cares about new-patient bookings, insurance verification questions, and after-hours emergencies. A real estate broker cares about lead qualification, tour scheduling, and not letting a hot buyer slip to a competitor while their agent is showing another property. A small clinic owner cares about HIPAA-aware conversations, refill requests, and front-desk burnout. A mortgage broker cares about pre-qualification questions and routing serious leads to loan officers fast.</p>

              <p>When you understand the daily friction inside their business, your pitch stops sounding like software and starts sounding like relief.</p>

              <h2>The Core Offer: What You're Actually Selling</h2>

              <p>The phrase "<strong>AI voice agent</strong>" means different things in different rooms. Be clear inside your own offer.</p>

              <p>Most successful resellers package their service into one of these shapes:</p>

              <ul>
                <li>An <strong> <Link href="/blog/ai-phone-agents-ultimate-guide-scaling-business-calls" className="text-primary hover:underline">AI phone agent</Link></strong> that answers inbound calls, qualifies leads, books appointments, and routes urgent issues to a human. This is the most common entry point for local businesses.</li>
                <li>An <strong> <Link href="/blog/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link></strong> that replaces or supports a front-desk role, handling FAQs, intake forms, and scheduling across business hours and after hours.</li>
                <li>An <strong>AI answering service</strong> that takes over from traditional call centers. Owners already pay $200 to $1,500 a month for human answering services that often deliver mediocre results. Replacing that line item is one of the easiest sales you'll make.</li>
                <li>An <strong>AI virtual receptionist</strong> for service businesses that need a friendly, branded voice without hiring another employee.</li>
                <li>A <strong>voice-workflow-automation</strong> layer that connects calls to CRMs, calendars, payment links, and follow-up SMS, turning a phone call into a complete revenue workflow.</li>
              </ul>

              <p>Pick one or two shapes and lead with them. Owners get confused when you offer everything. Clarity closes.</p>

              <h2>The 2026 Sales Process That Actually Works</h2>

              <p>There's no single perfect funnel, but the agencies winning right now follow a recognizable rhythm. Here's the structure that consistently produces signed contracts.</p>

              <h3>Step 1: Pick a Vertical and Stay There for 90 Days</h3>

              <p>Generalists struggle. Specialists win. If you sell to dentists, roofers, real estate brokerages, and law firms in the same week, your messaging becomes vague and your demos become slow.</p>

              <p>Pick one vertical for the first quarter. Healthcare clinics, real estate teams, financial services offices, and home-service companies are all strong starting points because they have high call volume, clear missed-call pain, and predictable workflows. If you want a head start, study how voice AI is being applied inside specific verticals like real estate intake, healthcare appointment booking, or financial lead qualification, and let that depth become your edge.</p>

              <p>When you specialize, three things improve fast: your demo scripts get sharper, your objection handling gets tighter, and your referrals start compounding because owners talk to other owners in the same industry.</p>

              <h3>Step 2: Build a Demo That Sells in 90 Seconds</h3>

              <p>Most pitches die because the demo takes too long. Owners give you their attention in short bursts. If you spend ten minutes explaining architecture, you've already lost.</p>

              <p>Build a live demo that does the following inside ninety seconds:</p>

              <p>The agent answers as if it works for a business in their exact niche. It greets the caller, asks two qualifying questions, books an appointment on a real calendar, sends a confirmation SMS, and logs the lead in a CRM. That's it.</p>

              <p>The owner doesn't need to see the dashboard. They need to feel the moment a missed call becomes a booked appointment. Once they feel it, the pitch changes from "what is this" to "how soon can we start."</p>

              <p>A common mistake is showing the AI handling complex edge cases first. Don't. Lead with the simple, repeatable, money-making path. Edge cases come up in the second meeting.</p>

              <h3>Step 3: Price for the Owner, Not for Yourself</h3>

              <p>Pricing is where most resellers either undercharge or overcomplicate. Local owners want predictable monthly bills. They are not buying tokens, minutes, or API credits. They are buying a working solution.</p>

              <p>A clean pricing structure usually looks like a one-time setup fee plus a monthly subscription. Setup covers discovery, scripting, integrations, and voice tuning. The monthly fee covers usage, monitoring, and improvements.</p>

              <p>Three pricing tiers tend to work better than one flat price. A starter tier for solo operators and small teams. A growth tier for multi-location or higher call volume. A premium tier for businesses that need deep CRM integrations, multilingual support, or compliance-aware conversations.</p>

              <p>Avoid pricing purely by call minutes when selling to local owners. They hate variable bills. They love knowing exactly what hits their card on the first of the month.</p>

              <h3>Step 4: Run the Discovery Call Like a Doctor, Not a Salesperson</h3>

              <p>The best discovery calls feel like diagnosis. You ask, they talk, you listen. By the end, the owner has talked themselves into needing what you offer.</p>

              <p>Useful questions include how many calls they receive a week, how many they actually answer, what happens after hours, what a new customer is worth on average, and how long it takes for someone on their team to call a lead back. The numbers do the selling. If a clinic gets 200 calls a month, misses 30 percent, and a new patient is worth $600, the math is brutal and obvious.</p>

              <p>Don't pitch in discovery. Just take notes, repeat their pain back to them, and book the demo.</p>

              <h3>Step 5: Close With a Pilot, Not a Contract</h3>

              <p>Long contracts scare local owners. Pilots don't. Offer a 30-day or 60-day pilot with a clear success metric: number of calls answered, appointments booked, or leads captured.</p>

              <p>When the pilot delivers, the upgrade conversation becomes easy. When it doesn't, you learn faster than your competitors and improve your offer. Either way, you win.</p>

              <h2>White Label Voice AI: The Hidden Lever Most Resellers Miss</h2>
              <img 
                  src="/BlogPictures/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook-2.png" 
                  alt="how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook"
                  title="how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook"
                  className="w-full rounded-2xl shadow-xl"
                />
              <p>If you want to scale beyond a handful of clients, white-labeling is where the real margin lives. Building a voice AI stack from scratch in 2026 is expensive, slow, and unnecessary. The smarter move is to use a platform that lets you brand the entire experience as your own.</p>

              <p>A solid <strong>White Label AI Calling</strong> setup gives you control over the agent's voice, branding, dashboard, billing, and reporting. Your clients see your logo, your support, and your workflows. They never see the platform underneath. This matters for two reasons. First, it protects your relationship with the client. Second, it lets you move from one-off projects into a recurring revenue agency model.</p>

              <p>Many agencies starting in 2026 are leaning into <strong>white label voice AI</strong> because it lets them sell into industries they don't have to engineer for. A reseller can package the same core stack as a healthcare <strong> <Link href="/blog/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link></strong> for clinics, a real estate <strong> <Link href="/blog/ai-phone-agents-ultimate-guide-scaling-business-calls" className="text-primary hover:underline">AI phone agent</Link></strong> for brokerages, and a financial <strong>AI virtual receptionist</strong> for advisory firms, with different scripts, integrations, and branding for each.</p>

              <p>If you're serious about building a long-term agency, study how leading providers structure their reseller and partner programs, and pick one that gives you margin, control, and room to grow.</p>

              <h2>Building a Demo Library That Closes Faster</h2>

              <p>After your first ten calls, you'll notice something: owners want proof, not promises. They don't trust slides. They trust audio.</p>

              <p>Build a small library of recorded demo calls for each vertical you serve. A dentist hearing a real <strong> <Link href="/blog/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link></strong> book a cleaning, verify insurance, and handle a rescheduling request is more convincing than any deck. A real estate broker hearing a voice agent qualify a buyer, confirm budget and timeline, and route the lead to a top agent will lean forward in their chair.</p>

              <p>Keep each demo short. Under two minutes. Label them clearly by industry. Send them before the meeting so the owner walks in already half-sold.</p>

              <h2>How to Handle the Five Objections That Kill Most Deals</h2>

              <p>Every local owner will raise some version of the same objections. Prepare for them and your close rate climbs sharply.</p>

              <p><strong>"It will sound robotic and annoy my customers."</strong> Show, don't tell. Play a recording of a natural conversation. Acknowledge that early voice AI was rough. Make it clear that 2026 voice models have changed the game.</p>

              <p><strong>"My business is too unique for AI."</strong> Every owner believes this. Agree with them, then explain that the AI isn't replacing their judgment. It's handling the predictable 80 percent of calls so their team can focus on the 20 percent that needs a human.</p>

              <p><strong>"What if it makes a mistake on a medical or legal question?"</strong> Set boundaries inside the agent. The AI should know what it can answer and what it must escalate. For healthcare, financial, and legal verticals, configure clear handoff rules. Owners feel safe when they hear "the AI never gives medical advice; it books the appointment and routes urgent cases to your on-call line."</p>

              <p><strong>"I already have a receptionist."</strong> You're not replacing her. You're giving her superpowers. The <strong>AI answering service</strong> handles overflow, after-hours, and repetitive questions. She handles the high-value moments. Most receptionists end up loving it.</p>

              <p><strong>"It's too expensive."</strong> Reframe the math. If the agent captures even three extra appointments a month, it pays for itself many times over. Walk through their numbers, not generic ones.</p>

              <h2>Mistakes That Quietly Kill Reseller Businesses</h2>

              <p>A few patterns show up again and again in agencies that struggle.</p>

              <ul>
                <li><strong>Selling without a niche.</strong> Generic messaging produces generic results. Pick a vertical and dominate it.</li>
                <li><strong>Overpromising on integrations.</strong> If you say the agent will integrate with their twenty-year-old practice management system, you'd better know that's true. Underpromise here.</li>
                <li><strong>Skipping onboarding.</strong> The first two weeks after signing are critical. Owners who feel supported renew. Owners who feel abandoned churn fast and tell their network.</li>
                <li><strong>Ignoring call quality reviews.</strong> Listen to recordings every week. Tune the agent. Send the owner a short report showing what's improving. This single habit separates serious agencies from hobbyists.</li>
                <li><strong>Treating it as a one-time project.</strong> The real money is recurring. Build your offer, your contracts, and your delivery around long-term partnership, not one-and-done deployments.</li>
              </ul>

              <h2>Picking Verticals That Pay Well and Renew</h2>

              <p>Not all local businesses are equal buyers. Some pay well, renew quickly, and refer often. Others negotiate hard and churn fast.</p>

              <p>Healthcare practices, including dental offices, med spas, chiropractic clinics, and specialty practices, are strong because they have steady call volume and clear ROI per booked patient. Real estate teams and brokerages are strong because every missed lead is a real, painful loss. Financial services firms, including mortgage brokers, insurance agencies, and advisory practices, are strong because they understand lead value better than almost any other industry. Home-service companies, like HVAC, plumbing, roofing, and pest control, are strong because they live or die by phone response time.</p>

              <p>Restaurants, salons, and very small solo operators can work, but margins are tighter and churn risk is higher. Start where the money is and expand later.</p>

              <h2>How to Find Your First 10 Clients Without a Big Ad Budget</h2>

              <p>You don't need paid traffic to land your first batch of clients. You need ten focused conversations a day with the right kind of owner.</p>

              <p>Cold outreach still works in 2026 if it's specific. A short message that mentions the owner's business by name, references something real about their industry, and offers a sixty-second audio sample of an <strong>AI voice agent</strong> built for their niche will outperform any generic email blast.</p>

              <p>Local networking remains underrated. Chambers of commerce, BNI groups, and industry associations are full of owners who feel the missed-call problem every single day. Show up, demo live from your phone, and let the technology do the talking.</p>

              <p>Referrals compound faster than any other channel. After every successful onboarding, ask for two introductions inside the same vertical. Owners trust other owners. One happy dental client can quietly hand you the next five.</p>

              <h2>Setting Up the Backend So You Don't Drown in Operations</h2>

              <p>By the time you have five to ten clients, operations become the real bottleneck. Plan ahead.</p>

              <p>Use a single dashboard to monitor calls, transcripts, and performance across all clients. Document your onboarding process so any team member can run it. Build standard scripts and prompt templates per vertical so you're not rebuilding from scratch every time. Set up automated weekly reports for clients showing calls handled, appointments booked, and leads captured.</p>

              <p>The agencies that scale past twenty clients do it on the back of clean systems, not heroic effort.</p>

              <h2>Where the Market Is Heading Next</h2>

              <p>Looking past 2026, two shifts are worth watching closely.</p>

              <p><strong>AI voice agents</strong> are becoming multilingual by default. Local businesses in border regions, tourist economies, and immigrant communities are starting to expect agents that switch languages mid-call. If you can offer this naturally, you stand out fast.</p>

              <p><strong>AI voice agents</strong> are also moving from inbound-only to full <strong>voice-workflow-automation</strong>. The same agent that answers a call can follow up with an SMS, send a payment link, reschedule a no-show, and re-engage cold leads weeks later. Owners who try this once rarely go back. If you build this into your standard offer, your retention will outpace competitors stuck on inbound-only setups.</p>

              <h2>Conclusion</h2>

              <p>The best resellers in this space don't behave like tech vendors. They behave like trusted operators who understand the rhythm of a small business. They listen more than they pitch. They show real audio, real numbers, and real outcomes. They price simply. They support deeply. They specialize.</p>

              <p>If you're building this kind of agency, the playbook above should give you a clear path from your first cold call to your first ten paying clients, and from there to a stable, recurring revenue business.</p>

              <p>When you're ready to move from learning to launching, the next logical step is to test the technology with a real script in a real vertical. Pick one industry, build one demo, and book five discovery calls this week. Momentum in this market belongs to the people who start before they feel ready.</p>

              <p>If you'd like a deeper walkthrough of how to set up your first <strong>AI voice agent</strong>, structure your pricing, or launch a <strong>white label voice AI</strong> offering, our team is happy to help you map the right path for your agency.</p>

              <h2>FAQs</h2>

              <p><strong>1. How much should I charge local businesses for an AI voice agent?</strong> Most resellers charge a one-time setup fee plus a monthly subscription, with tiered pricing based on call volume and integrations.</p>

              <p><strong>2. Which industries are easiest to sell AI voice agents to?</strong> Healthcare, real estate, financial services, and home-service businesses convert fastest because missed calls cost them real, measurable revenue.</p>

              <p><strong>3. Do I need to build my own voice AI to resell it?</strong> No, most successful agencies use a <strong>white label voice AI</strong> platform so they can focus on sales, branding, and client support instead of engineering.</p>

              <p><strong>4. How long does it take to onboard a new local business client?</strong> A standard onboarding usually takes one to two weeks, covering discovery, scripting, voice tuning, and CRM or calendar integration.</p>

              <p><strong>5. Will an  <Link href="/blog/ai-receptionist" className="text-primary hover:underline">AI receptionist</Link> replace a human front-desk employee?</strong> Usually not. It handles overflow, after-hours calls, and repetitive questions, which lets human staff focus on higher-value conversations.</p>

              <p><strong>6. What's the best way to demo an <strong>AI phone agent</strong> to a skeptical owner?</strong> Run a live ninety-second call that mirrors their exact business scenario, then share a short recording afterward so they can replay the experience.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-16 relative overflow-hidden rounded-3xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-rose-500 to-pink-600" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNC0yIDQtMiA0LTItMi0yLTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
              <div className="relative px-8 py-16 md:py-20 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
                  <Mic className="w-4 h-4" />
                  Ready to start selling?
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Launch Your AI Voice Agent Business Today
                </h2>
                <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                  Get the white label voice AI platform trusted by agencies closing deals with local businesses every day.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl">
                      Start Free Trial
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </a>
                  <Link href="/blog">
                    <Button size="lg" variant="outline" className="border-white/50 bg-white/20 !text-black hover:bg-white/30 backdrop-blur-sm">
                      Read More Articles
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <footer className="relative border-t border-slate-200 dark:border-slate-800 py-12 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-rose-600 flex items-center justify-center">
                  <Phone className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  &copy; {new Date().getFullYear()} Callacy AI. All rights reserved.
                </span>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <Link href="/docs" className="hover:text-foreground transition-colors">Documentation</Link>
                <Link href="/#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
                <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
