import { motion } from "framer-motion";
import { Star } from "lucide-react";

const CLIP = "polygon(12px 0%,calc(100% - 12px) 0%,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,0% calc(100% - 12px),0% 12px)";
const GLOW_OUTER = "drop-shadow(0 0 1.5px rgba(220,38,38,0.7)) drop-shadow(0 0 14px rgba(220,38,38,0.3))";

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-10 h-10 text-sm",
    md: "w-12 h-12 text-base",
    lg: "w-16 h-16 text-xl",
  };
  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-black text-white shrink-0`}
      style={{
        background: "radial-gradient(circle, #b91c1c 0%, #7f1d1d 100%)",
        boxShadow: "0 0 16px rgba(220,38,38,0.6), inset 0 0 10px rgba(255,255,255,0.1)",
      }}
    >
      {initials}
    </div>
  );
}

function ChamferedCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div style={{ filter: GLOW_OUTER }}>
      <div
        style={{
          clipPath: CLIP,
          background: "linear-gradient(135deg, #1a0000 0%, #0d0000 50%, #120000 100%)",
        }}
        className={`relative overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-transparent to-red-950/10 pointer-events-none" />
        {children}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundColor: "#070000",
    backgroundImage: "url('/bg6.png')",
  }}>
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(220,38,38,0.11) 0%, rgba(220,38,38,0.04) 45%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-800/50 bg-red-950/30 text-red-400 text-sm font-medium mb-5">
            ⭐ Trusted by 500+ Businesses
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Real Results from{" "}
            <span className="text-red-500">Real Businesses</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base max-w-xl mx-auto">
            Join hundreds of businesses already transforming their customer communications.
          </p>
        </motion.div>

        {/* Large featured card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-6"
        >
          <ChamferedCard className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Left: avatar + info */}
              <div className="flex flex-col items-center md:items-start gap-3 md:w-48 shrink-0">
                <Avatar initials="SC" size="lg" />
                <div className="text-center md:text-left">
                  <p className="text-white font-bold text-sm">Dr. Sarah Chen</p>
                  <p className="text-gray-500 text-xs leading-snug">Medical Director</p>
                  <p className="text-red-400 text-xs">Wellness Medical Group</p>
                </div>
                <Stars />
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px bg-red-900/40 self-stretch" />

              {/* Right: quote + badge */}
              <div className="flex-1">
                <div className="text-red-800/40 text-6xl leading-none font-serif mb-2 select-none">"</div>
                <p className="text-gray-200 text-lg leading-relaxed font-medium">
                  Callacy AI has transformed how we handle patient calls. We never miss an appointment request now,
                  and our staff can focus on in-person care. It's like having a 24/7 receptionist that never takes
                  a break.
                </p>
                <div className="mt-5">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-800/50 bg-red-950/40 text-red-300 text-sm font-semibold">
                    📈 40% increase in bookings
                  </span>
                </div>
              </div>
            </div>
          </ChamferedCard>
        </motion.div>

        {/* Two smaller cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 — Marcus Johnson */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ChamferedCard className="p-7 h-full flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <Avatar initials="MJ" size="md" />
                <div>
                  <p className="text-white font-bold text-sm">Marcus Johnson</p>
                  <p className="text-gray-500 text-xs">Broker, Premier Realty</p>
                </div>
                <Stars />
              </div>
              <div className="text-red-800/40 text-4xl leading-none font-serif mb-1 select-none">"</div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">
                Our lead response time went from hours to seconds. We've seen a 40% increase in booked showings
                since implementing Callacy AI.
              </p>
              <div className="mt-4">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-800/50 bg-red-950/40 text-red-300 text-xs font-semibold">
                  📈 40% more showings
                </span>
              </div>
            </ChamferedCard>
          </motion.div>

          {/* Card 2 — Linda Martinez */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ChamferedCard className="p-7 h-full flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <Avatar initials="LM" size="md" />
                <div>
                  <p className="text-white font-bold text-sm">Linda Martinez</p>
                  <p className="text-gray-500 text-xs">Owner, QuickFix Plumbing</p>
                </div>
                <Stars />
              </div>
              <div className="text-red-800/40 text-4xl leading-none font-serif mb-1 select-none">"</div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">
                The AI handles our after-hours calls perfectly. Emergency calls get routed immediately, and routine
                inquiries are handled without waking anyone up.
              </p>
              <div className="mt-4">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-800/50 bg-red-950/40 text-red-300 text-xs font-semibold">
                  🕐 24/7 coverage
                </span>
              </div>
            </ChamferedCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
