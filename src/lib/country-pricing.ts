export type CountryCode = "us" | "uk" | "au" | "nz" | "ca";

export interface CountryPricingConfig {
  country: CountryCode;
  countryName: string;
  currency: string;
  taxNote: string;
  payg: {
    price: string;
    period: string;
    overageLabel: string;
  };
  starter: {
    price: string;
    annualMonthly: string;
    annualTotal: string;
    period: string;
    overageRate: string;
  };
  professional: {
    price: string;
    annualMonthly: string;
    annualTotal: string;
    period: string;
    overageRate: string;
  };
  pageTitle: string;
  metaDescription: string;
  ogDescription: string;
}

export const COUNTRY_CONFIGS: Record<CountryCode, CountryPricingConfig> = {
  us: {
    country: "us",
    countryName: "United States",
    currency: "USD",
    taxNote: "excl. taxes",
    payg: {
      price: "$0.25",
      period: "/min",
      overageLabel: "$0.25/min",
    },
    starter: {
      price: "$89",
      annualMonthly: "$74",
      annualTotal: "$890",
      period: "/month",
      overageRate: "$0.12/min",
    },
    professional: {
      price: "$249",
      annualMonthly: "$207",
      annualTotal: "$2,490",
      period: "/month",
      overageRate: "$0.10/min",
    },
    pageTitle: "Callacy | AI Receptionist for Every Business, 24/7",
    metaDescription:
      " Callacy is an affordable AI receptionist and virtual answering service that picks up every business call in a natural human voice, books appointments, and runs on autopilot.",
    ogDescription:
      "Callacy is an affordable AI receptionist and virtual answering service that picks up every business call in a natural human voice, books appointments, and runs on autopilot.",
  },
  uk: {
    country: "uk",
    countryName: "United Kingdom",
    currency: "GBP",
    taxNote: "excl. VAT",
    payg: {
      price: "£0.20",
      period: "/min",
      overageLabel: "£0.20/min",
    },
    starter: {
      price: "£69",
      annualMonthly: "£57",
      annualTotal: "£690",
      period: "/month",
      overageRate: "£0.09/min",
    },
    professional: {
      price: "£199",
      annualMonthly: "£165",
      annualTotal: "£1,990",
      period: "/month",
      overageRate: "£0.08/min",
    },
    pageTitle: "AI Phone Agents for UK Businesses | Callacy AI",
    metaDescription:
      "Callacy AI brings intelligent AI phone agents to UK businesses. Handle inbound & outbound calls 24/7. Plans from £69/month excl. VAT. Start with 1st month free (capped at 90 min), no credit card required.",
    ogDescription:
      "AI phone agents for UK businesses. Plans from £69/month GBP excl. VAT.",
  },
  au: {
    country: "au",
    countryName: "Australia",
    currency: "AUD",
    taxNote: "excl. GST",
    payg: {
      price: "A$0.35",
      period: "/min",
      overageLabel: "A$0.35/min",
    },
    starter: {
      price: "A$129",
      annualMonthly: "A$107",
      annualTotal: "A$1,290",
      period: "/month",
      overageRate: "A$0.17/min",
    },
    professional: {
      price: "A$329",
      annualMonthly: "A$274",
      annualTotal: "A$3,290",
      period: "/month",
      overageRate: "A$0.14/min",
    },
    pageTitle: "AI Phone Agents for Australian Businesses | Callacy AI",
    metaDescription:
      "Callacy AI brings intelligent AI phone agents to Australian businesses. Handle inbound & outbound calls 24/7. Plans from A$129/month excl. GST. Start with 1st month free (capped at 90 min), no credit card required.",
    ogDescription:
      "AI phone agents for Australian businesses. Plans from A$129/month AUD excl. GST.",
  },
  nz: {
    country: "nz",
    countryName: "New Zealand",
    currency: "NZD",
    taxNote: "excl. GST",
    payg: {
      price: "NZ$0.39",
      period: "/min",
      overageLabel: "NZ$0.39/min",
    },
    starter: {
      price: "NZ$139",
      annualMonthly: "NZ$116",
      annualTotal: "NZ$1,390",
      period: "/month",
      overageRate: "NZ$0.19/min",
    },
    professional: {
      price: "NZ$349",
      annualMonthly: "NZ$291",
      annualTotal: "NZ$3,490",
      period: "/month",
      overageRate: "NZ$0.16/min",
    },
    pageTitle: "AI Phone Agents for New Zealand Businesses | Callacy AI",
    metaDescription:
      "Callacy AI brings intelligent AI phone agents to New Zealand businesses. Handle inbound & outbound calls 24/7. Plans from NZ$139/month excl. GST. Start with 1st month free (capped at 90 min), no credit card required.",
    ogDescription:
      "AI phone agents for New Zealand businesses. Plans from NZ$139/month NZD excl. GST.",
  },
  ca: {
    country: "ca",
    countryName: "Canada",
    currency: "CAD",
    taxNote: "excl. taxes",
    payg: {
      price: "C$0.34",
      period: "/min",
      overageLabel: "C$0.34/min",
    },
    starter: {
      price: "C$119",
      annualMonthly: "C$99",
      annualTotal: "C$1,190",
      period: "/month",
      overageRate: "C$0.16/min",
    },
    professional: {
      price: "C$339",
      annualMonthly: "C$282",
      annualTotal: "C$3,390",
      period: "/month",
      overageRate: "C$0.13/min",
    },
    pageTitle: "AI Phone Agents for Canadian Businesses | Callacy AI",
    metaDescription:
      "Callacy AI brings intelligent AI phone agents to Canadian businesses. Handle inbound & outbound calls 24/7. Plans from C$119/month excl. taxes. Start with 1st month free (capped at 90 min), no credit card required.",
    ogDescription:
      "AI phone agents for Canadian businesses. Plans from C$119/month CAD excl. taxes.",
  },
};

export const US_CONFIG = COUNTRY_CONFIGS.us;

export const COUNTRY_ROUTES: Record<CountryCode, string> = {
  us: "/us",
  uk: "/uk",
  au: "/au",
  nz: "/nz",
  ca: "/ca",
};

export const ALL_COUNTRY_CODES = Object.keys(COUNTRY_CONFIGS) as CountryCode[];
