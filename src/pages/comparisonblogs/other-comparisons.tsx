import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

/**
 * "Compare Callacy With Other AI Phone Services" — rendered at the end of each
 * comparison blog.
 *
 * Only lists comparison pages that actually exist, so nothing dead-ends. Add a
 * new entry here when a new /comparison/* blog ships and every existing blog
 * picks it up automatically.
 */
export const COMPARISON_BLOGS = [
  { slug: "callacy-vs-smith-ai", label: "Callacy vs Smith.ai" },
  { slug: "callacy-vs-dialzara", label: "Callacy vs Dialzara" },
  { slug: "callacy-vs-nexa", label: "Callacy vs Nexa" },
  { slug: "callacy-vs-rosie-ai", label: "Callacy vs Rosie AI" },
  { slug: "callacy-vs-my-ai-front-desk", label: "Callacy vs My AI Front Desk" },
  { slug: "callacy-vs-synthflow-ai", label: "Callacy vs Synthflow AI" },
  { slug: "callacy-vs-avoca", label: "Callacy vs Avoca" },
  { slug: "callacy-vs-callbird-ai", label: "Callacy vs CallBird AI" },
  { slug: "callacy-vs-goodcall", label: "Callacy vs Goodcall" },
  { slug: "callacy-vs-ringcentral-ai-receptionist", label: "Callacy vs RingCentral AI Receptionist" },
  { slug: "callacy-vs-quo", label: "Callacy vs Quo" },
  { slug: "callacy-vs-posh", label: "Callacy vs Posh" },
  { slug: "callacy-vs-clara-ai-receptionist", label: "Callacy vs Clara AI Receptionist" },
  { slug: "callacy-vs-upfirst", label: "Callacy vs Upfirst" },
  { slug: "callacy-vs-ruby-receptionists", label: "Callacy vs Ruby Receptionists" },
  { slug: "callacy-vs-phonely", label: "Callacy vs Phonely" },
  { slug: "callacy-vs-numa", label: "Callacy vs Numa" },
  { slug: "callacy-vs-welco", label: "Callacy vs Welco" },
  { slug: "callacy-vs-grasshopper", label: "Callacy vs Grasshopper" },
  { slug: "callacy-vs-answerforce", label: "Callacy vs AnswerForce" },
  { slug: "callacy-vs-justcall", label: "Callacy vs JustCall" },
  { slug: "callacy-vs-allo", label: "Callacy vs Allo" },
  { slug: "callacy-vs-abby-connect", label: "Callacy vs Abby Connect" },
  { slug: "callacy-vs-answering-legal", label: "Callacy vs Answering Legal" },
  { slug: "callacy-vs-lex-reception", label: "Callacy vs Lex Reception" },
];

export default function OtherComparisons({ current }: { current: string }) {
  const others = COMPARISON_BLOGS.filter((b) => b.slug !== current);

  return (
    <section className="bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          Compare Callacy With Other AI Phone Services
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {others.map((b) => (
            <Link key={b.slug} href={`/comparison/${b.slug}`}>
              <div className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition-colors duration-200 hover:border-brand-600/40 dark:border-gray-800 dark:bg-black">
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{b.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 transition-colors duration-200 group-hover:text-brand-600" />
              </div>
            </Link>
          ))}

          <Link href="/comparison">
            <div className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-100 px-4 py-3.5 transition-colors duration-200 hover:border-brand-600/40 dark:border-gray-800 dark:bg-gray-900">
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">View All Comparisons</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 transition-colors duration-200 group-hover:text-brand-600" />
            </div>
          </Link>

          <Link href="/pricing">
            <div className="group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-100 px-4 py-3.5 transition-colors duration-200 hover:border-brand-600/40 dark:border-gray-800 dark:bg-gray-900">
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Callacy Pricing Details</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 transition-colors duration-200 group-hover:text-brand-600" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
