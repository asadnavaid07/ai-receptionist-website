import { m } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";
import { fadeInUp } from "./animations";

interface Props {
  isUS: boolean;
  email: string;
  setEmail: (v: string) => void;
}

export default function CTASection({ isUS, email, setEmail }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  return (
    <section
      id="cta"
      aria-label="Get started with Callacy AI for free"
      className="py-24 cv-auto dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed relative overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            {isUS
              ? "Ready to Stop Missing Calls?"
              : "Every Missed Call Is a Customer"}{" "}
            <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
              {isUS ? "Get Your Free Month Today" : "Who Just Rangs Your Competitor"}
            </span>
          </h3>
          <p className="text-lg text-muted-foreground mb-8">
            {isUS
              ? "Every call your business misses today is a customer who made a quiet decision to try someone else. Callacy makes sure that does not happen tomorrow or any day after that. Set up your AI receptionist in the time it takes to make a coffee, hear the voice before you commit to anything, and go live the same day."
              : "Callacy answers before that decision gets made. Setup takes the same time as a coffee break. Listen to the voice before you commit to anything. Be alive by lunch."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-background/50"
              data-testid="input-cta-email"
            />
            <Button
              className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 whitespace-nowrap"
              data-testid="button-get-started"
              onClick={() => {
                window.location.href = email
                  ? `https://app.callacy.com/signup?email=${encodeURIComponent(email)}`
                  : "https://app.callacy.com/signup";
              }}
            >
              Get Started Free
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-4">
            1 month free.{" "}
            <span className="text-xs opacity-60">(Trial capped at 90 min)</span>
          </p>
        </m.div>
      </div>
    </section>
  );
}