import { motion } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { Mail, MessageSquare, MapPin, Clock, Send, CheckCircle, ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import PublicPageLayout from "@/components/public-page-layout";
import { useToast } from "@/hooks/use-toast";

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>("");

  const initTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      callback: (token: string) => { setTurnstileToken(token); setTurnstileError(false); },
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (TURNSTILE_SITE_KEY && !turnstileToken) { setTurnstileError(true); return; }
    setSubmitting(true);
    try {
      const res = await fetch("https://app.callacy.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, turnstileToken }),
      });
      if (res.status === 403) {
        toast({ title: "Bot check failed", description: "Please complete the verification and try again.", variant: "destructive" });
        if (widgetIdRef.current && window.turnstile) window.turnstile.reset(widgetIdRef.current);
        setTurnstileToken("");
        return;
      }
      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch {
      toast({ title: "Failed to send", description: "Something went wrong. Please email us at support@callacy.com.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicPageLayout
      title="Contact Callacy AI – Get in Touch With Our Team"
      description="Have a question about pricing, features, or enterprise solutions? Send us a message and our team will get back to you within one business day."
    >
      {/* ── Hero ── */}
      <section aria-label="Contact Callacy AI" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <MessageSquare className="w-4 h-4" />
              Get in Touch
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              We'd Love to{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Hear From You</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Whether you have a question about pricing, features, or enterprise solutions — our team is ready to answer.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Form + Info ── */}
      <section aria-label="Contact form" className="py-8 px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Form */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
              <motion.h2 variants={fadeInUp} className="text-2xl font-bold mb-2">Send us a message</motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground mb-8">Fill out the form and we'll get back to you within one business day.</motion.p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">We'll be in touch within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form variants={fadeInUp} onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Alex Rivera" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Work Email</Label>
                      <Input id="email" type="email" placeholder="alex@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your company name" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Tell us how we can help..." rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required />
                  </div>

                  {/* Turnstile */}
                  <div className="space-y-1.5">
                    <div ref={turnstileRef} />
                    {turnstileError && !turnstileToken && (
                      <p className="text-xs text-red-500 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Please complete the bot verification before submitting.
                      </p>
                    )}
                    {turnstileToken && (
                      <p className="text-xs text-emerald-600 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verification passed
                      </p>
                    )}
                  </div>

                  <Button type="submit" size="lg" disabled={submitting || !turnstileToken}
                    className="w-full bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 shadow-lg shadow-red-700/25">
                    {submitting
                      ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending…</>
                      : <><Send className="w-4 h-4 mr-2" /> Send Message</>
                    }
                  </Button>
                </motion.form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="space-y-6">
              <motion.div variants={fadeInUp} className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> Direct Contact</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p><strong className="text-foreground">General Enquiries</strong><br /><a href="mailto:support@callacy.com" className="text-primary hover:underline">support@callacy.com</a></p>
                  <p><strong className="text-foreground">Enterprise Sales</strong><br /><a href="mailto:sales@callacy.com" className="text-primary hover:underline">sales@callacy.com</a></p>
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Offices</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p><strong className="text-foreground">Sydney (HQ)</strong><br />Level 27, 1 O'Connell Street, Sydney NSW 2000</p>
                  <p><strong className="text-foreground">San Francisco</strong><br />535 Mission St, Floor 14, SF 94105</p>
                  <p><strong className="text-foreground">London</strong><br />1 Canada Square, Canary Wharf, E14 5AB</p>
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Support Hours</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Mon – Fri</span><span className="font-medium text-foreground">9am – 6pm EST</span></div>
                  <div className="flex justify-between"><span>Sat – Sun</span><span className="font-medium text-foreground">Emergency only</span></div>
                  <div className="flex justify-between"><span>Enterprise SLA</span><span className="font-medium text-emerald-600">24/7 Coverage</span></div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
