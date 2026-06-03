import {
  Bot, Phone, Calendar, DollarSign, Users, Shield, Clock, Gift,
  ChevronRight, Lock, X, Sparkles, Star,
} from "lucide-react";

export function DemoSignupModal({ agentName, isRateLimit, onClose }: {
  agentName?: string | null;
  isRateLimit?: boolean;
  onClose: () => void;
}) {
  const features = [
    { icon: Bot,        label: "Edit & polish your agent's personality" },
    { icon: Phone,      label: "Go live with a real phone number" },
    { icon: Calendar,   label: "Appointment booking & lead capture" },
    { icon: DollarSign, label: "AI-automated quotes & pricing calls" },
    { icon: Users,      label: "Unlimited contacts & call history" },
    { icon: Shield,     label: "Enterprise-grade call security" },
  ];

  return (
    <div
  className="fixed inset-0 z-[9500] flex items-center justify-center p-3 sm:p-4"
  style={{
    background: "rgba(2,2,10,0.2)",
    backdropFilter: "blur(3px)",
  }}
  onClick={(e) => {
    if (e.target === e.currentTarget) onClose();
  }}
>
  <div
    className="relative w-[calc(100vw-24px)] sm:w-full max-w-[440px] rounded-2xl overflow-hidden max-h-[95vh] overflow-y-auto"
    style={{
      background:
        "linear-gradient(170deg, #0e0e1f 0%, #08080f 60%, #0c060e 100%)",
      border: "1px solid rgba(255,255,255,0.07)",
      boxShadow:
        "0 50px 120px -20px rgba(0,0,0,0.95), 0 0 0 1px rgba(220,38,38,0.1), 0 0 80px -10px rgba(220,38,38,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
    }}
  >
    {/* Top accent line */}
    <div
      className="absolute top-0 left-0 right-0 h-[1.5px]"
      style={{
        background:
          "linear-gradient(90deg, transparent, #dc2626 30%, #e11d48 50%, #dc2626 70%, transparent)",
      }}
    />

    {/* Ambient glow */}
    <div
      className="absolute top-0 left-0 right-0 h-48 pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.1) 0%, transparent 70%)",
      }}
    />

    {/* Close button */}
    <button
      onClick={onClose}
      className="absolute top-3 sm:top-4 right-3 sm:right-4 w-8 h-8 rounded-lg flex items-center justify-center text-white/20 hover:text-white/50 hover:bg-white/5 transition-all z-10"
    >
      <X className="w-5 h-5" />
    </button>

    <div className="px-5 sm:px-7 pt-6 sm:pt-7 pb-5 sm:pb-6">
      {/* Badge */}
      <div
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5 text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.14em]"
        style={{
          background:
            "linear-gradient(135deg, rgba(220,38,38,0.18), rgba(225,29,72,0.12))",
          border: "1px solid rgba(220,38,38,0.28)",
          color: "#f87171",
        }}
      >
        <Gift className="w-2.5 h-2.5" />
        Limited offer
      </div>

      {/* Heading */}
      <h2 className="text-xl sm:text-[21px] font-bold text-white leading-snug mb-2">
        {isRateLimit ? (
          <>
            You've seen what
            <br />
            Callacy can do
          </>
        ) : agentName ? (
          <>
            <span className="text-white/70">"</span>
            {agentName}
            <span className="text-white/70">"</span>
            <br />
            is ready to go live
          </>
        ) : (
          <>
            Your agent is
            <br />
            ready to go live
          </>
        )}
      </h2>

      <p className="text-sm sm:text-[12.5px] text-white/90 leading-relaxed mb-5 sm:mb-6">
        {isRateLimit
          ? "You've used your free demo sessions. Sign up now to build and activate your own AI agent — no credit card needed."
          : "Sign up to edit, polish, and activate it on a real phone number. Your first month is on us."}
      </p>

      {/* Hero Offer */}
      <div
        className="rounded-2xl p-4 sm:p-5 mb-5 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(220,38,38,0.14) 0%, rgba(225,29,72,0.08) 60%, rgba(139,0,0,0.06) 100%)",
          border: "1px solid rgba(220,38,38,0.22)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.04), 0 8px 32px -8px rgba(220,38,38,0.2)",
        }}
      >
        <div
          className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 100% 0%, rgba(220,38,38,0.1) 0%, transparent 60%)",
          }}
        />

        <div className="flex items-center gap-3 sm:gap-4">
          <div
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(220,38,38,0.3), rgba(225,29,72,0.2))",
              border: "1px solid rgba(220,38,38,0.25)",
              boxShadow:
                "0 4px 16px -4px rgba(220,38,38,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            <Sparkles className="w-5 h-5 text-red-400" />
          </div>

          <div>
            <p className="text-2xl sm:text-[26px] font-black text-white leading-none tracking-tight">
              1 Month Free
            </p>

            <p className="text-[10px] sm:text-[11px] text-white/40 mt-1 font-medium tracking-wide">
              90 min included · No credit card required
            </p>
          </div>
        </div>

        <div className="absolute bottom-2.5 right-3 flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-2 h-2 fill-red-500/30 text-red-500/30"
            />
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {features.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-start gap-2">
            <div
              className="w-[18px] h-[18px] rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{
                background:
                  "linear-gradient(135deg, rgba(220,38,38,0.18), rgba(225,29,72,0.1))",
                border: "1px solid rgba(220,38,38,0.15)",
              }}
            >
              <Icon className="w-2.5 h-2.5 text-red-400" />
            </div>

            <span className="text-[11px] sm:text-[11.5px] text-white/50 leading-tight">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div
        className="h-px mb-5"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
        }}
      />

      {/* CTA */}
      <button
        onClick={() => {
          onClose();
          window.location.href = "https://app.callacy.com/signup";
        }}
        className="w-full h-12 sm:h-[50px] rounded-xl font-bold text-sm sm:text-[14px] text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98] relative overflow-hidden group"
        style={{
          background:
            "linear-gradient(135deg, #dc2626 0%, #c81d1d 40%, #e11d48 100%)",
          boxShadow:
            "0 8px 28px -6px rgba(220,38,38,0.55), 0 0 0 1px rgba(255,255,255,0.06) inset",
        }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 100%)",
          }}
        />

        <span className="relative">
          Start Free — 1 Month On Us
        </span>

        <ChevronRight className="w-4 h-4 relative" />
      </button>

      <p className="text-center text-[10px] text-white/25 mt-3 flex items-center justify-center gap-1.5">
        <Lock className="w-2.5 h-2.5" />
        No credit card · Cancel anytime
      </p>
    </div>
  </div>
</div>
  );
}
