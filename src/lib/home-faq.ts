import type { FAQItem } from "@/lib/faq-schema";

/** Home page FAQ. Rendered by HomeClient and mirrored as FAQPage JSON-LD in app/page.tsx. */
export const homeFaqs: FAQItem[] = [
  {
    q: "What does a digital marketing agency do?",
    a: "A digital marketing agency plans and runs the online channels that bring you customers: SEO, Google Ads and other paid advertising, social media marketing, content marketing, email marketing and automation, plus the website those channels send traffic to. At PinexaDigital we manage these as one system and report on leads and revenue.",
  },
  {
    q: "How much does digital marketing cost?",
    a: "Our websites start at $299, simple automations at $200, and website care at $97 a month. SEO, PPC management, social media, and content marketing are monthly retainers quoted after a free audit, because the right budget depends on your market and goals. Ad spend is paid directly to Google, Meta, or LinkedIn.",
  },
  {
    q: "Why hire a digital marketing company instead of doing it in-house?",
    a: "An agency gives you a team of specialists in SEO, paid ads, content, social, email, and web design for the cost of far fewer hires, along with tools, benchmarks from other accounts, and the experience to avoid expensive mistakes. Many clients keep a marketing lead in-house and use us for execution.",
  },
  {
    q: "Which is better for my business: SEO or Google Ads?",
    a: "Google Ads brings leads quickly but stops when the budget stops. SEO takes three to six months to build but keeps earning without paying per click. Most businesses do best starting with ads while SEO matures, then shifting the balance over time.",
  },
  {
    q: "Do you work with businesses outside the United States?",
    a: "Yes. We work with clients worldwide, including the United States, United Kingdom, Canada, Australia, the Middle East, India, and Europe. We research the market you sell in and build campaigns around its language, search habits, and buying behavior.",
  },
  {
    q: "How long does it take to see results from SEO and PPC?",
    a: "PPC can send traffic within days of launch, with a few weeks of tuning to reach a stable cost per lead. SEO and content marketing usually show meaningful results in three to six months. We set clear expectations for each channel before you commit.",
  },
];
