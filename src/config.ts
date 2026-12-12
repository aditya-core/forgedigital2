/* ==========================================================================
   FORGE DIGITAL — SITE CONFIGURATION
   --------------------------------------------------------------------------
   Every URL, price, metric and FAQ answer on the site lives in this file.

   PLACEHOLDER POLICY
   - A value of "" means "not supplied yet". The UI then falls back to an
     in-page destination (scrolling to a section) or shows a small notice —
     it never links to a URL that does not exist.
   - Replace each "" with the official destination before launch.
   ========================================================================== */

export const site = {
  name: "Forge Digital",
  domain: "forgedigital.online",
  url: "https://forgedigital.online",
  description: "Building digital products, communities and experiences for a world of possibilities.",
};

export const links = {
  /** Community invite link (WhatsApp / Telegram / Discord…). Used by every "Join" action. */
  joinCommunity: "",
  /** Focus Forge product page. Used by "Explore Focus Forge". */
  focusForge: "",
  /** Official contact email (without "mailto:"). Shown in the footer and used as the
   *  membership fallback destination. TODO: replace with the official address. */
  contactEmail: "",
  legal: {
    privacy: "",
    terms: "",
    refund: "",
  },
};

export interface SocialLink {
  id: "instagram" | "linkedin" | "x" | "youtube";
  label: string;
  url: string;
}

export const socials: SocialLink[] = [
  { id: "instagram", label: "Instagram", url: "" },
  { id: "linkedin", label: "LinkedIn", url: "" },
  { id: "x", label: "X (Twitter)", url: "" },
  { id: "youtube", label: "YouTube", url: "" },
];

/* --------------------------------------------------------------------------
   FOCUS FORGE PRICING
   Edit `price`, `symbol` or `period` here; the cards update automatically.
   `featured: true` gives a card the brighter, gradient-bordered treatment.
   -------------------------------------------------------------------------- */
export interface PricingPlan {
  id: string;
  name: string;
  region: string;
  symbol: string;
  price: number;
  period: string;
  featured: boolean;
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "international",
    name: "International Membership",
    region: "For members outside India",
    symbol: "$",
    price: 8,
    period: "month",
    featured: false,
    cta: "Join Focus Forge",
  },
  {
    id: "india",
    name: "India Membership",
    region: "For members in India",
    symbol: "₹",
    price: 399,
    period: "month",
    featured: true,
    cta: "Join Focus Forge",
  },
];

export const pricingFeatures: string[] = [
  "Full Focus Forge membership access",
  "Structured speaking practice",
  "Debate and extempore activities",
  "Community participation",
  "Learning challenges",
  "Feedback and progress tracking",
];

/* --------------------------------------------------------------------------
   COMMUNITY METRICS
   No membership figures have been verified yet, so `value` is null and the
   cards show qualitative statements. Set `value` to a number (and optionally
   `suffix`) to switch a card to an animated counter.
   -------------------------------------------------------------------------- */
export interface CommunityMetric {
  label: string;
  description: string;
  value: number | null;
  suffix?: string;
}

export const communityMetrics: CommunityMetric[] = [
  {
    label: "Global-minded",
    description: "A community that spans countries, time zones and perspectives.",
    value: null,
  },
  {
    label: "Collaborative learning",
    description: "Practise together, exchange feedback and grow faster than alone.",
    value: null,
  },
  {
    label: "Ideas in motion",
    description: "Space for projects, experiments and conversations that go somewhere.",
    value: null,
  },
  {
    label: "A growing network",
    description: "Every new member makes the community more valuable for everyone.",
    value: null,
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  {
    question: "What is Forge Digital?",
    answer:
      "Forge Digital is an independent digital innovation studio. We build digital products, communities and experiences that help people think, communicate, create and grow.",
  },
  {
    question: "What is Focus Forge?",
    answer:
      "Focus Forge is our first flagship community: a global practice space designed to help people think clearly, communicate confidently and speak persuasively through public speaking, debate, extempore challenges and group discussions.",
  },
  {
    question: "Who is Focus Forge for?",
    answer:
      "Anyone who wants to express themselves with more clarity and confidence — students, professionals, creators and lifelong learners. You do not need prior experience; you need the willingness to practise.",
  },
  {
    question: "How much does membership cost?",
    answer:
      "International membership is $8 per month and membership for India is ₹399 per month. Both include the same access: structured speaking practice, debates and extempore activities, community participation, learning challenges, and feedback with progress tracking.",
  },
  {
    question: "How do I join?",
    answer:
      "Choose the membership that applies to you in the pricing section and follow the joining steps. You will be welcomed into the community and can start practising right away.",
  },
];
