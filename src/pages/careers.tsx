import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Briefcase, Zap, Heart, Users, Globe, TrendingUp, Upload, CheckCircle2, X, FileText, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PublicPageLayout from "@/components/public-page-layout";
import { useToast } from "@/hooks/use-toast";

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const perks = [
  { icon: Globe, title: "100% Remote-First", desc: "Work from anywhere in the world. We're fully async-compatible and globally distributed." },
  { icon: TrendingUp, title: "Equity for Everyone", desc: "Meaningful equity stake from day one. When Callacy wins, you win." },
  { icon: Heart, title: "Premium Healthcare", desc: "Full medical, dental, and vision coverage for you and your dependents." },
  { icon: Zap, title: "Learning Budget", desc: "$2,000/year for courses, conferences, books, and professional development." },
  { icon: Users, title: "Small & Mighty Team", desc: "Work directly with founders and have real impact on the product and company direction." },
  { icon: Briefcase, title: "Home Office Stipend", desc: "$1,500 to set up your perfect work-from-home environment." },
];

const specialties = [
  "Software Engineering",
  "AI / Machine Learning",
  "Product Management",
  "Design / UX",
  "Growth & Marketing",
  "Sales",
  "Customer Success",
  "Operations",
  "Finance",
  "Legal",
  "Other",
];

const experienceOptions = [
  "Less than 1 year",
  "1–2 years",
  "3–5 years",
  "6–10 years",
  "10+ years",
];

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export default function Careers() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    yearsExperience: "",
    role: "",
    whyCallacy: "",
    excitesYou: "",
    linkedin: "",
    portfolio: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>("");

  const initTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      callback: (token: string) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, []);

  useEffect(() => {
    if (window.turnstile) {
      initTurnstile();
    } else {
      const interval = setInterval(() => {
        if (window.turnstile) { clearInterval(interval); initTurnstile(); }
      }, 200);
      return () => clearInterval(interval);
    }
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = "";
      }
    };
  }, [initTurnstile]);

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setResumeError("Only PDF, DOC, or DOCX files are accepted.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setResumeError("File size must be under 10 MB.");
      return;
    }
    setResumeError("");
    setResumeFile(file);
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "A valid email is required.";
    if (!form.specialty) errs.specialty = "Please select your specialty.";
    if (!form.whyCallacy.trim() || form.whyCallacy.trim().length < 30) errs.whyCallacy = "Please write at least 30 characters.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (!turnstileToken) errs.turnstile = "Please complete the bot check below.";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      data.append("turnstileToken", turnstileToken);
      if (resumeFile) data.append("resume", resumeFile);
      const res = await fetch("https://app.callacy.com/api/careers/apply", { method: "POST", body: data });
      if (res.status === 403) {
        toast({ title: "Bot check failed", description: "Please complete the verification and try again.", variant: "destructive" });
        if (widgetIdRef.current && window.turnstile) window.turnstile.reset(widgetIdRef.current);
        setTurnstileToken("");
        return;
      }
      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch {
      toast({ title: "Submission failed", description: "Something went wrong. Please try again or email us directly at support@callacy.com.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PublicPageLayout
      title="Careers at Callacy AI – Join the Team Building the Future of AI Voice"
      description="We're always looking for exceptional people who want to build the next generation of AI voice agents. Apply directly — no open positions required. Tell us how you'll make Callacy better."
    >
      {/* ── Hero ── */}
      <section aria-label="Callacy AI careers" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Briefcase className="w-4 h-4" />
              Join the Team
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Build the Future of{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                AI Voice
              </span>{" "}With Us
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're a small, high-impact team shipping technology that transforms how businesses communicate. We don't wait for the right job listing — if you're exceptional, we want to hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Perks ── */}
      <section aria-label="Callacy AI benefits and perks" className="py-16 px-4 bg-slate-50/50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">Why Callacy AI</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">Perks and benefits designed for the way you actually want to work.</motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-6">
            {perks.map((perk) => (
              <motion.div key={perk.title} variants={fadeInUp} className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center mb-4">
                  <perk.icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2">{perk.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Application Form ── */}
      <section aria-label="Apply to work at Callacy AI" className="py-24 px-4" id="apply">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Briefcase className="w-4 h-4" />
              Apply Now
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Tell Us Who You Are
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              We review every application personally. No open position required — if you're the right person, we'll find a place for you.
            </motion.p>
          </motion.div>

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 px-8 bg-white/60 dark:bg-white/5 rounded-3xl border border-slate-200/50 dark:border-white/10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Application Received!</h3>
              <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
                Thanks for reaching out. Our team personally reviews every submission and we'll get back to you within 5 business days if there's a strong match.
              </p>
            </motion.div>
          ) : (
            <motion.form initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
              onSubmit={handleSubmit}
              className="bg-white/60 dark:bg-white/5 rounded-3xl border border-slate-200/50 dark:border-white/10 p-8 sm:p-10 space-y-8"
              encType="multipart/form-data"
              noValidate
            >
              {/* Personal Details */}
              <motion.div variants={fadeInUp}>
                <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-red-700 to-red-800 text-white text-xs flex items-center justify-center font-bold">1</span>
                  Personal Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name <span className="text-red-500">*</span></Label>
                    <Input id="name" placeholder="Jane Doe" value={form.name} onChange={(e) => set("name", e.target.value)}
                      className={errors.name ? "border-red-500" : ""} />
                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address <span className="text-red-500">*</span></Label>
                    <Input id="email" type="email" placeholder="jane@example.com" value={form.email} onChange={(e) => set("email", e.target.value)}
                      className={errors.email ? "border-red-500" : ""} />
                    {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number <span className="text-muted-foreground text-xs">(optional)</span></Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn Profile <span className="text-muted-foreground text-xs">(optional)</span></Label>
                    <Input id="linkedin" type="url" placeholder="https://linkedin.com/in/yourname" value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} />
                  </div>
                </div>
              </motion.div>

              {/* Expertise */}
              <motion.div variants={fadeInUp}>
                <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-red-700 to-red-800 text-white text-xs flex items-center justify-center font-bold">2</span>
                  Your Expertise
                </h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Area of Specialty <span className="text-red-500">*</span></Label>
                    <Select value={form.specialty} onValueChange={(v) => set("specialty", v)}>
                      <SelectTrigger id="specialty" className={errors.specialty ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select your specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.specialty && <p className="text-xs text-red-500">{errors.specialty}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yearsExperience">Years of Experience</Label>
                    <Select value={form.yearsExperience} onValueChange={(v) => set("yearsExperience", v)}>
                      <SelectTrigger id="yearsExperience">
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        {experienceOptions.map((o) => (
                          <SelectItem key={o} value={o}>{o}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="role">Desired Role / Title <span className="text-muted-foreground text-xs">(optional)</span></Label>
                    <Input id="role" placeholder="e.g. Senior AI Engineer, Growth Lead, Head of Product…" value={form.role} onChange={(e) => set("role", e.target.value)} />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="portfolio">Portfolio / GitHub URL <span className="text-muted-foreground text-xs">(optional)</span></Label>
                    <Input id="portfolio" type="url" placeholder="https://github.com/yourname or portfolio link" value={form.portfolio} onChange={(e) => set("portfolio", e.target.value)} />
                  </div>
                </div>
              </motion.div>

              {/* The Important Questions */}
              <motion.div variants={fadeInUp}>
                <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-red-700 to-red-800 text-white text-xs flex items-center justify-center font-bold">3</span>
                  The Important Questions
                </h3>
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="whyCallacy">
                      How will you make Callacy better? <span className="text-red-500">*</span>
                    </Label>
                    <p className="text-xs text-muted-foreground">Be specific. What skills, perspective, or experience do you bring that we don't have yet?</p>
                    <Textarea id="whyCallacy" rows={5}
                      placeholder="I'd bring expertise in X, which would help Callacy by... I've already done something similar at Y where the result was..."
                      value={form.whyCallacy} onChange={(e) => set("whyCallacy", e.target.value)}
                      className={errors.whyCallacy ? "border-red-500 resize-none" : "resize-none"} />
                    {errors.whyCallacy && <p className="text-xs text-red-500">{errors.whyCallacy}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="excitesYou">
                      What excites you most about AI voice technology? <span className="text-muted-foreground text-xs">(optional)</span>
                    </Label>
                    <p className="text-xs text-muted-foreground">Tell us what you find compelling about this space and where you think it's heading.</p>
                    <Textarea id="excitesYou" rows={4}
                      placeholder="I think the most underrated potential of AI voice is..."
                      value={form.excitesYou} onChange={(e) => set("excitesYou", e.target.value)}
                      className="resize-none" />
                  </div>
                </div>
              </motion.div>

              {/* Resume Upload */}
              <motion.div variants={fadeInUp}>
                <h3 className="font-semibold text-lg mb-5 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-red-700 to-red-800 text-white text-xs flex items-center justify-center font-bold">4</span>
                  Resume <span className="text-muted-foreground text-sm font-normal">(optional)</span>
                </h3>

                {resumeFile ? (
                  <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                    <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400 flex-1 truncate">{resumeFile.name}</span>
                    <button type="button" onClick={() => { setResumeFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="text-emerald-600 hover:text-emerald-800 shrink-0">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-slate-300 dark:border-white/20 rounded-xl cursor-pointer hover:border-red-400 hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center group-hover:bg-red-100 dark:group-hover:bg-red-900/20 transition-colors">
                      <Upload className="w-6 h-6 text-muted-foreground group-hover:text-red-700 transition-colors" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-foreground group-hover:text-red-700 transition-colors">Click to upload your resume</p>
                      <p className="text-xs text-muted-foreground mt-1">PDF, DOC, or DOCX — max 10 MB</p>
                    </div>
                  </div>
                )}
                {resumeError && <p className="text-xs text-red-500 mt-2">{resumeError}</p>}
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
              </motion.div>

              {/* Turnstile bot check */}
              <motion.div variants={fadeInUp}>
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-red-700 to-red-800 text-white text-xs flex items-center justify-center font-bold">5</span>
                  Bot Verification
                </h3>
                <div className="flex flex-col items-start gap-2">
                  <div ref={turnstileRef} />
                  {errors.turnstile && (
                    <p className="text-xs text-red-500 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" /> {errors.turnstile}
                    </p>
                  )}
                  {turnstileToken && (
                    <p className="text-xs text-emerald-600 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verification passed
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Submit */}
              <motion.div variants={fadeInUp} className="pt-2">
                <Button type="submit" size="lg" disabled={submitting || !turnstileToken}
                  className="w-full bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 shadow-lg shadow-red-700/25 text-white font-semibold">
                  {submitting ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending Application…</>
                  ) : (
                    "Submit Application"
                  )}
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-3">
                  Your application will be sent directly to our team. We review every submission personally.
                </p>
              </motion.div>
            </motion.form>
          )}
        </div>
      </section>
    </PublicPageLayout>
  );
}
