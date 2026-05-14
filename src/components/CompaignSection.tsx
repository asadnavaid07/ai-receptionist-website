import { motion } from "framer-motion";
import {
  PhoneIncoming,
  PhoneOutgoing,
  Plug,
  ShieldCheck,
  Zap,
  Lock,
  Code2,
  ArrowRight,
  Star,
} from "lucide-react";

const cards = [
  {
    num: "01",
    icon: PhoneIncoming,
    title: "Inbound Campaigns",
    desc: "Seamlessly integrate Knowledgebase Q&A customer support with specific processes, eliminating queue time and achieving partial or complete automation of your most voluminous use cases.",
    popular: false,
  },
  {
    num: "02",
    icon: PhoneOutgoing,
    title: "Outbound Campaigns",
    desc: "End Robocalls. Take an automated, yet humanized and intelligent approach for SMS, chat and phone calling for always-on or specific campaigns.",
    popular: true,
  },
  {
    num: "03",
    icon: Plug,
    title: "Integrations",
    desc: "APIs are available to connect your IVR with our Virtual PBX, supporting any carrier, as well as text for SMS and WhatsApp.",
    popular: false,
  },
];

const bottomFeatures = [
  { icon: ShieldCheck, title: "Enterprise Ready",     desc: "Built for scale and mission-critical use." },
  { icon: Zap,         title: "Fast & Reliable",      desc: "High performance you can count on." },
  { icon: Lock,        title: "Secure & Compliant",   desc: "Bank-grade security and full compliance." },
  { icon: Code2,       title: "Developer Friendly",   desc: "APIs and tools that developers love." },
];

/* ── Concentric glow rings + icon core ── */
function IconRings({
  icon: Icon,
  featured = false,
}: {
  icon: React.ElementType;
  featured?: boolean;
}) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 148, height: 148 }}>
      {/* Ring 4 – outermost */}

      {/* Ring 3 */}

      {/* Core */}

        <Icon className="w-14 h-14 text-red-300" />

    </div>
  );
}

/* ── L-shaped corner accent ── */
function CornerAccents({ opacity = 0.45 }: { opacity?: number }) {
  const style = `rgba(220,38,38,${opacity})`;
  const corners = [
    { top: 10, left: 10,  borderTop: true,    borderLeft: true,  borderRight: false, borderBottom: false },
    { top: 10, right: 10, borderTop: true,    borderRight: true,  borderLeft: false, borderBottom: false },
    { bottom: 10, left: 10,  borderBottom: true, borderLeft: true,  borderTop: false, borderRight: false },
    { bottom: 10, right: 10, borderBottom: true, borderRight: true, borderTop: false, borderLeft: false },
  ];

  return (
    <>
      {corners.map((c, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            width: 18, height: 18,
            top: c.top, left: c.left, right: c.right, bottom: c.bottom,
            borderTop:    c.borderTop    ? `1.5px solid ${style}` : undefined,
            borderLeft:   c.borderLeft   ? `1.5px solid ${style}` : undefined,
            borderRight:  c.borderRight  ? `1.5px solid ${style}` : undefined,
            borderBottom: c.borderBottom ? `1.5px solid ${style}` : undefined,
          }}
        />
      ))}
    </>
  );
}

/* ── Single campaign card ── */
function CampaignCard({
  card,
  index,
}: {
  card: (typeof cards)[0];
  index: number;
}) {
  const Icon = card.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex flex-col"
    >
      {/* Card */}
      <div
        className="relative"
        style={{
          width: card.popular ? "110%" : "100%",
          height: card.popular ? 550 : 500,
          marginLeft: card.popular ? "-7.5%" : "0",
          backgroundImage:card.popular?"url('/glowcard2.png')": "url('/card2.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Concentric glow rings + icon core */}
        <p className="text-3xl ml-7 mt-2">{card.num}</p>
        {card.popular && <div className="absolute top-[3.5rem] left-[110px]">
          <IconRings icon={Icon} featured={card.popular} />
        </div>
        }
        {!card.popular &&
          <div className="absolute top-[3rem] left-[86px]">
          <IconRings icon={Icon} featured={card.popular} />
        </div>
        }

        {/* Card text content */}
     <div
  style={{ height: card.popular ? "316px" : "286px" }}
  className="absolute bottom-0 left-0 right-0 px-6 pb-8 flex justify-between p-2 flex-col gap-3"
>
         <div >
          <h3 className="text-white text-3xl font-bold">{card.title}</h3>
          <p className="text-gray-300 text-sm  mt-3 leading-relaxed">{card.desc}</p></div>
          <a href="#" className="inline-flex items-center gap-2 text-red-400 font-semibold text-md mt-1 hover:text-red-300 transition-colors">
            Explore Now <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Most Popular badge — inside card, bottom center */}
        {card.popular && (
          <div className="absolute bottom-[-18px] left-0 right-0 flex justify-center z-10">
            <div
              className="inline-flex items-center gap-2 rounded-full px-5 py-2"
              style={{
                background: "linear-gradient(90deg, #1a0000 0%, #3d0000 50%, #1a0000 100%)",
                border: "1.5px solid rgba(220,38,38,0.8)",
                boxShadow: "0 0 24px rgba(220,38,38,0.6), 0 0 50px rgba(180,0,0,0.3)",
              }}
            >
              <Star className="w-4 h-4 text-red-500 fill-red-500" />
              <span className="text-white text-sm font-black tracking-wide">Most Popular</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ── Main export ── */
export default function CampaignsSection() {
  return (
    <section
      className="relative w-full overflow-hidden text-white"
      style={{
        backgroundImage: "url('/background11.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay */}
      {/* <div className="absolute inset-0 bg-black/65 pointer-events-none" /> */}

      {/* Strong red radial glow – bottom center */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 900,
          height: 500,
          background:
            "radial-gradient(ellipse at center bottom, rgba(200,0,0,0.45) 0%, rgba(180,0,0,0.18) 40%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-0">
        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {cards.map((card, i) => (
            <CampaignCard key={card.num} card={card} index={i} />
          ))}
        </div>
      </div>

      {/* ── Bottom feature bar – full width ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative z-10 mt-10 w-full pb-10 px-6"
      >
        <div className="max-w-5xl mx-auto">
          <div
            className="flex items-center rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(20,0,0,0.95) 0%, rgba(10,0,0,0.98) 100%)",
              border: "1px solid rgba(180,0,0,0.35)",
            }}
          >
            {bottomFeatures.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="flex-1 flex items-center gap-4 py-5 px-6 relative"
                style={i < bottomFeatures.length - 1 ? { borderRight: "1px solid rgba(180,0,0,0.25)" } : {}}
              >
                {/* Icon with concentric ring glow */}
                <div className="relative flex-shrink-0 flex items-center justify-center" style={{ width: 52, height: 52 }}>
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full" style={{ border: "1px solid rgba(180,0,0,0.35)" }} />
                  {/* Mid ring */}
                  <div className="absolute rounded-full" style={{ inset: 7, border: "1px solid rgba(200,0,0,0.45)" }} />
                  {/* Core */}
                  <div
                    className="absolute rounded-full flex items-center justify-center"
                    style={{
                      inset: 14,
                      background: "rgba(140,0,0,0.5)",
                      boxShadow: "0 0 12px rgba(200,0,0,0.5)",
                    }}
                  />
                  <Icon className="relative z-10 w-5 h-5 text-red-400" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{title}</p>
                  <p className="text-gray-400 text-xs mt-0.5 leading-snug">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
