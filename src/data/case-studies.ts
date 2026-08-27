/* ─────────────────────────────────────────────────────────────────────────────
   The published case studies, in one place.

   Read by /case-studies (the index) and by the "Related case studies" section
   at the foot of each write-up, so a title or figure only ever needs changing
   here.

   Every entry is a real customer with a published write-up behind it. Do not
   add one without those things — publishing invented results as genuine
   customer outcomes is a legal exposure, not just an editorial one. A new study
   needs verifiable figures and the customer's written permission to use their
   name.
   ───────────────────────────────────────────────────────────────────────────── */

export type Study = {
  industry: string;
  title: string;
  summary: string;
  results: { value: string; label: string }[];
  quote: string;
  attribution: string;
  featured?: boolean;
  /* Full write-up, where one has been published. */
  story?: string;
};

export const STUDIES: Study[] = [
  {
    industry: "Electrical Services",
    title: "Daven Electric switches its AI receptionist to Callacy",
    summary:
      "Slow answers were costing Daven Electric callers, so David Lavender went looking for an alternative. He spent a full month testing Callacy before committing, and found the CRM he had been paying for separately was already included.",
    results: [
      { value: "$89/mo", label: "Basic plan, CRM included" },
      { value: "1 Month", label: "Free trial before deciding" },
      { value: "8+ Months", label: "Running since January 2026" },
    ],
    quote:
      "I've been using it since January, and it's still working really well for me.",
    attribution: "David Lavender · CEO, Daven Electric",
    featured: true,
    story: "/case-studies/david-lavender-callacy",
  },
  {
    industry: "Insurance",
    title: "Ironpeak moves thousands of insurance calls to Callacy",
    summary:
      "Two receptionists could not keep up with thousands of insurance calls, so leads went unanswered. Laurie Branch tested Callacy himself, gave his receptionists days off to see how it coped, and watched it split spam from verified leads.",
    results: [
      { value: "130%", label: "Increase in revenue" },
      { value: "Jun 2 → Jul 2", label: "Testing period before deciding" },
      { value: "$89/mo", label: "Plan replacing two receptionists" },
    ],
    quote:
      "It works very smoothly. It separated the spam list from the verified list and gave us proper data.",
    attribution: "Laurie Branch · CEO, Ironpeak",
    featured: true,
    story: "/case-studies/laurie-branch-callacy",
  },
  {
    industry: "Real Estate",
    title: "Damian Eales tried Rosie AI, then found Callacy",
    summary:
      "Customers could tell Rosie was a bot and hung up. Damian tested Callacy on real calls, generated 15 leads through outbound, and asked customers afterwards whether they knew they had spoken with AI.",
    results: [
      { value: "15", label: "Leads generated through outbound calls" },
      { value: "Mar 18 → Apr 5", label: "Testing period before feedback" },
      { value: "1 Month", label: "Free trial" },
    ],
    quote:
      "Your software is really good. The conversation is very smooth.",
    attribution: "Damian Eales · CEO, Realtor.com",
    featured: true,
    story: "/case-studies/damian-eales-callacy",
  },
  {
    industry: "Auto Repair",
    title: "Moser's Motors cuts the cost of its AI front desk",
    summary:
      "Jim was already running an AI receptionist, but CRM, email and text messaging were each a separate add-on charge. Callacy replaced the stack with one $89 plan, and the business grew 230% in about two months.",
    results: [
      { value: "230%", label: "Business growth" },
      { value: "$89", label: "Callacy plan" },
      { value: "1 Month", label: "Free trial before switching" },
    ],
    quote:
      "I'm getting the CRM, emails, texts, bookings and the AI Front Desk together. I'm not constantly adding another charge every time I need something.",
    attribution: "Jim Eicher · Moser's Motors",
    featured: true,
    story: "/case-studies/moser-motors-callacy",
  },
  {
    industry: "Locksmith",
    title: "Master Locksmith Oxnard stops missing calls and grows from 3 to 9",
    summary:
      "Daniel had a receptionist for five morning hours, but nights went uncovered and his technicians were out on jobs all day. Callacy answered the calls nobody else could take, and the team grew from three people to nine.",
    results: [
      { value: "3 → 9", label: "Team growth" },
      { value: "$200 → $89", label: "Receptionist cost to Callacy plan" },
      { value: "2 months", label: "Continued use, no major issues" },
    ],
    quote:
      "My receptionist handles the morning. My team handles the locksmith jobs. Callacy handles the calls when nobody else is available.",
    attribution: "Daniel · Owner, Master Locksmith Oxnard",
    featured: true,
    story: "/case-studies/master-locksmith-oxnard-callacy",
  },
  {
    industry: "Car Wash",
    title: "Brown Bear solves 90% of its call-handling problem with Callacy",
    summary:
      "The team was too busy working to answer every call, so pricing questions and bookings went unanswered. After a one-month free trial, Brown Bear reported that roughly 90% of its call-handling problem was solved, and the business grew from around 4 people to about 15.",
    results: [
      { value: "90%", label: "Of the call-handling problem solved" },
      { value: "4 → 15", label: "Approximate team growth" },
      { value: "~6 months", label: "Continued customer usage" },
    ],
    quote:
      "The team focuses on the work. Callacy Agent makes sure the phone keeps working for the business.",
    attribution: "Victor Odermat · Owner, Brown Bear Car Wash",
    featured: true,
    story: "/case-studies/brown-bear-callacy",
  },
];
