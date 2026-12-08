import { m } from "framer-motion";
import { ArrowRight, Check, PhoneCall, CalendarCheck, FileText } from "lucide-react";
import { getAnimation, fadeInUp } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";
import { withReferral } from "@/lib/referral";

interface Props {
  isUS: boolean;
  isCA?: boolean;
  email: string;
  setEmail: (v: string) => void;
}

/* The three beats of a single answered call, shown as a timeline beside the
   form. It is the product's whole promise in nine words. */
const CALL_STEPS = [
  { icon: PhoneCall, label: "Incoming call answered", meta: "Ring 1" },
  { icon: CalendarCheck, label: "Caller qualified and booked", meta: "0:48" },
  { icon: FileText, label: "Summary sent to your inbox", meta: "Done" },
];

export default function CTASection({ isUS, isCA = false, email, setEmail }: Props) {
  const shouldReduce = useShouldReduceAnimations();

  const go = () => {
    window.location.href = withReferral(email
      ? `https://app.callacy.com/signup?email=${encodeURIComponent(email)}`
      : "https://app.callacy.com/signup");
  };

  const headingLead = isCA
    ? "Give Your Business the Front Desk"
    : isUS
      ? "Ready to Stop Missing Calls?"
      : "Every Missed Call Is a Customer";

  const headingAccent = isCA
    ? "It Has Always Deserved"
    : isUS
      ? "Get Your Free Month"
      : "Ringing Someone Else";

  const body = isCA
    ? "A complete front desk, running day and night, at a price that makes sense for any Canadian business. Start your free month and see what changes."
    : isUS
      ? "Set up your AI receptionist in the time it takes to make a coffee. Hear the voice before you commit to anything, and go live the same day."
      : "Callacy answers before that decision gets made. Hear the voice before you commit to anything, and be live by lunch.";

  const assurances = isCA
    ? ["No credit card", "Every province and territory", "Cancel anytime"]
    : ["No credit card", "Live the same day", "Cancel anytime"];

  return (
    <section
      id="cta"
      aria-label="Get started with Callacy AI for free"
      className="py-16 cv-auto relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <m.div {...getAnimation(shouldReduce, fadeInUp)} viewport={{ once: true }}>
          {/* A single dark spotlight panel in both themes. The section around
              it stays the page colour, so the CTA reads as an object sitting
              on the page rather than one more full-width band. */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#140406] px-6 py-12 shadow-2xl shadow-red-950/30 ring-1 ring-white/10 sm:px-10 lg:px-14 lg:py-16">
            {/* Aurora, dot grid and a lit top edge - all decorative. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(220,38,38,0.45),transparent_70%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-rose-600/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [-webkit-mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-red-400/60 to-transparent"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
              {/* ── Left: the pitch and the form ── */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-red-300 backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                  </span>
                  1 month free · capped at 90 min
                </span>

                <h3 className="mt-5 text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[2.6rem]">
                  {headingLead}{" "}
                  <span className="bg-gradient-to-r from-red-400 to-rose-500 bg-clip-text text-transparent">
                    {headingAccent}
                  </span>
                </h3>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60">{body}</p>

                {/* One pill holding both fields on desktop, stacked on mobile.
                    A real <form>, so Enter submits - the old markup was a bare
                    input next to a button and the return key did nothing. */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    go();
                  }}
                  className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:border sm:border-white/15 sm:bg-white/[0.06] sm:p-1.5 sm:backdrop-blur"
                >
                  <label htmlFor="cta-email" className="sr-only">
                    Work email
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-testid="input-cta-email"
                    className="w-full flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-red-400/60 sm:border-transparent sm:bg-transparent sm:py-2.5 sm:focus:border-transparent"
                  />
                  <button
                    type="submit"
                    data-testid="button-get-started"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-red-500 to-red-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(220,38,38,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-300 hover:from-red-400 hover:to-red-600 active:translate-y-px sm:py-2.5"
                  >
                    {isCA ? "Get My Free Month" : "Get Started Free"}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </form>

                <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {assurances.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-xs text-white/55">
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Right: what one call actually looks like ── */}
              <div className="relative" aria-hidden>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="flex items-center gap-2 text-xs font-semibold text-white/70">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Callacy is answering
                    </span>
                    <span className="text-[11px] font-medium text-white/35">24/7</span>
                  </div>

                  <ol className="mt-4 space-y-3">
                    {CALL_STEPS.map((step) => (
                      <li
                        key={step.label}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-500/25 to-rose-500/10 ring-1 ring-white/10">
                          <step.icon className="h-4 w-4 text-red-300" />
                        </span>
                        <span className="flex-1 text-[13px] font-medium text-white/80">
                          {step.label}
                        </span>
                        <span className="text-[11px] font-semibold text-white/35">{step.meta}</span>
                      </li>
                    ))}
                  </ol>

                  <p className="mt-4 text-center text-[11px] text-white/35">
                    Every call. Every hour. No voicemail.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
