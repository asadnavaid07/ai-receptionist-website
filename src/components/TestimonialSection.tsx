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
      className="relative w-full overflow-hidden flex-col flex justify-center items-center py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundColor: "#070000",
    backgroundImage: "url('/Testiomonial/bg.webp')",
  }}>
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
      {/* Background radial glow */}
   <div className="relative w-[90%] max-w-7xl min-h-[162px] overflow-visible rounded-[14px] border border-[#c51b1b] bg-[#050100] px-8 py-7 shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.55)]">
  {/* background lines */}
  <div className="absolute inset-0 overflow-hidden rounded-[14px] pointer-events-none">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(255,0,0,0.35),transparent_28%),linear-gradient(135deg,rgba(255,0,0,0.12),transparent_45%)]" />

    <div className="absolute right-0 bottom-0 w-[45%] h-full opacity-40">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          className="absolute right-0 h-px w-full bg-gradient-to-l from-[#ff0000] to-transparent"
          style={{
            bottom: `${i * 12}px`,
            transform: "rotate(-18deg)",
            transformOrigin: "right",
          }}
        />
      ))}
    </div>
  </div>

  {/* quote */}
  <div className="absolute right-7 top-4 text-[#ff1a1a] text-4xl font-black leading-none">
    ”
  </div>

  <div className="relative z-10 flex items-center gap-7">
    {/* avatar */}
    <div className="relative flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full bg-[#130000] border border-[#ff0000] shadow-[inset_0_0_30px_rgba(255,0,0,0.8),0_0_22px_rgba(255,0,0,0.65)]">
      <div className="absolute inset-[5px] rounded-full bg-gradient-to-br from-[#ff1a1a] via-[#5d0000] to-[#050000]" />
      <span className="relative z-10 text-white text-[24px] font-bold">
        SC
      </span>
    </div>

    {/* red divider */}
    <div className="h-[91px] w-px bg-[#ff0000]" />

    {/* content */}
    <div className="flex-1 pr-14">
      <p className="text-white text-[24px]  ">
        Callacy AI has transformed how we handle patient calls. We never miss an appointment
        
        request now, and our staff can focus on in-person care. It's like having a 24/7
        
        receptionist that never takes a break."
      </p>

      <div className="mt-2 flex items-end gap-12">
        <div>
          <h4 className="text-white text-[18px] font-semibold">
            Dr. Sarah Chen
          </h4>
          <p className="text-gray-400 text-[11px]">
            Medical Director, Wellness Medical Group
          </p>
        </div>

        <div className="text-[#ffc400] text-[17px] tracking-[2px]">
          ★★★★★
        </div>
      </div>
    </div>
  </div>

  {/* bottom badge */}
  <div className="absolute left-1/2 bottom-[-16px] z-20 -translate-x-1/2">
    <div className="relative bg-[#140000] border border-[#ff0000] px-10 py-2 text-white text-[12px] font-semibold shadow-[0_0_18px_rgba(255,0,0,0.45)] [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]">
      ↗&nbsp;&nbsp;40% increase in bookings
    </div>
  </div>

</div>
  <div className="grid grid-cols-1 mt-10 mx-auto max-w-7xl md:grid-cols-2 gap-5">
<div className="relative w-[100%] overflow-hidden rounded-[10px] border border-[#c51b1b] bg-[#050100] px-4 py-5 shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.45)]">
  {/* background diagonal lines */}
  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[10px]">
    <div className="absolute left-[-40px] top-[-20px] h-[110px] w-[220px] rotate-[-35deg] border-t border-[#5e0000]" />
    <div className="absolute right-[-20px] bottom-[-10px] h-[80px] w-[140px] opacity-70">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-px w-[120px] bg-gradient-to-r from-[#ff0000] to-transparent"
          style={{
            bottom: `${i * 8}px`,
            right: 0,
            transform: "rotate(-45deg)",
          }}
        />
      ))}
    </div>
  </div>

  <div className="relative z-10 flex items-start justify-between">
    <div className="flex items-center gap-3">
      {/* avatar */}
      <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff2020] to-[#520000] text-white text-[13px] font-bold shadow-[0_0_18px_rgba(255,0,0,0.65)]">
        MJ
      </div>

      <div>
        <h4 className="text-white text-[16px] font-bold leading-tight">
          Marcus Johnson
        </h4>
        <p className="text-gray-400 text-[14px] leading-tight">
          Broker, Premier Realty
        </p>
      </div>
    </div>

    <div className="text-[#ffc400] text-[15px] tracking-[1px]">
      ★★★★★
    </div>
  </div>

  <p className="relative z-10 mt-6 text-white/90 text-[18px] leading-[18px] ">
    Our lead response time went from hours to seconds. We've seen a 40%
    increase in booked showings since implementing Callacy AI.
  </p>

  {/* bottom badge */}
  <div className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full border border-[#ff0000] bg-[#260000] px-4 py-2 text-white text-[14px] font-semibold shadow-[0_0_14px_rgba(255,0,0,0.75),inset_0_0_16px_rgba(255,0,0,0.35)]">
    <span className="text-[#ff3b3b]">↗</span>
    40% more showings
  </div>
</div>
<div className="relative w-[100%] overflow-hidden rounded-[10px] border border-[#c51b1b] bg-[#050100] px-4 py-5 shadow-[0_0_28px_4px_rgba(103,0,0,0.45),inset_12px_19px_70px_4px_rgba(121,19,19,0.45)]">
  {/* background diagonal lines */}
  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[10px]">
    <div className="absolute left-[-40px] top-[-20px] h-[110px] w-[220px] rotate-[-35deg] border-t border-[#5e0000]" />
    <div className="absolute right-[-20px] bottom-[-10px] h-[80px] w-[140px] opacity-70">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-px w-[120px] bg-gradient-to-r from-[#ff0000] to-transparent"
          style={{
            bottom: `${i * 8}px`,
            right: 0,
            transform: "rotate(-45deg)",
          }}
        />
      ))}
    </div>
  </div>

  <div className="relative z-10 flex items-start justify-between">
    <div className="flex items-center gap-3">
      {/* avatar */}
      <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff2020] to-[#520000] text-white text-[13px] font-bold shadow-[0_0_18px_rgba(255,0,0,0.65)]">
        MJ
      </div>

      <div>
        <h4 className="text-white text-[16px] font-bold leading-tight">
          Marcus Johnson
        </h4>
        <p className="text-gray-400 text-[14px] leading-tight">
          Broker, Premier Realty
        </p>
      </div>
    </div>

    <div className="text-[#ffc400] text-[15px] tracking-[1px]">
      ★★★★★
    </div>
  </div>

  <p className="relative z-10 mt-6 text-white/90 text-[18px] leading-[18px] ">
    Our lead response time went from hours to seconds. We've seen a 40%
    increase in booked showings since implementing Callacy AI.
  </p>

  {/* bottom badge */}
  <div className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full border border-[#ff0000] bg-[#260000] px-4 py-2 text-white text-[14px] font-semibold shadow-[0_0_14px_rgba(255,0,0,0.75),inset_0_0_16px_rgba(255,0,0,0.35)]">
    <span className="text-[#ff3b3b]">↗</span>
    40% more showings
  </div>
</div>
  </div>
    </section>
  );
}
