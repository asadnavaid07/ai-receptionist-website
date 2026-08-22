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
    industry: "Auto Repair",
    title: "Moser's Motors cuts the cost of its AI front desk",
    summary:
      "Jim was already running an AI receptionist, but CRM, email and text messaging were each a separate add-on charge. Callacy replaced the stack with one $89 plan, and the business grew 230% in about two months.",
    results: [
      { value: "230%", label: "Business growth in ~2 months" },
      { value: "$89/mo", label: "One plan, CRM included" },
      { value: "4 → 1", label: "Add-on charges replaced by one package" },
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
