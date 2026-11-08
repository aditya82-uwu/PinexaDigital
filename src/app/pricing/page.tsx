import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { SITE, siteUrl, pageMetadata } from "@/lib/site-config";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Eyebrow from "@/components/ui/Eyebrow";
import { faqPageJsonLd } from "@/lib/faq-schema";
import PlanBuilder from "@/components/ui/PlanBuilder";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Pricing 2026: Packages and Costs",
  description: `Transparent digital marketing pricing: websites from $299, SEO, PPC, social and content retainers quoted after a free audit, website care from $97 a month.`,
  path: "/pricing",
});

const tiers = [
  {
    name: "Starter",
    price: "$299",
    period: "one-time",
    description: "A professional, SEO-ready website with analytics, the foundation every marketing channel needs.",
    features: [
      "Up to 5 pages",
      "Mobile-responsive design",
      "Contact form and lead tracking",
      "Basic on-page SEO setup",
      "Google Analytics 4 and Search Console",
      "1 round of revisions",
      "2-week delivery",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Growth",
    price: "$499",
    period: "one-time",
    description: "A lead-generating website with advanced SEO and conversion tracking, ready for ads and content.",
    features: [
      "Up to 12 pages",
      "Custom design system",
      "Advanced SEO (on-page and technical)",
      "Blog setup for content marketing",
      "Lead capture forms and landing page",
      "Speed optimization",
      "Google Tag Manager and ad pixels",
      "3 rounds of revisions",
      "3-week delivery",
    ],
    cta: "Start growing",
    featured: true,
  },
  {
    name: "Marketing retainer",
    price: "Custom",
    period: "per month",
    description: "Ongoing digital marketing scoped to your goals after a free audit, with a fixed monthly quote.",
    features: [
      "SEO, content, and link building",
      "Google Ads, Meta Ads, and LinkedIn Ads",
      "Social media management",
      "Email marketing and automation",
      "E-commerce growth and CRO",
      "Monthly performance report",
      "Dedicated point of contact",
    ],
    cta: "Get a free audit",
    featured: false,
  },
];

const marketRanges = [
  { service: "SEO", range: "$500 to $3,000+ / month", note: "Technical, content and links. Higher for competitive markets." },
  { service: "PPC and Google Ads management", range: "$500 to $2,000 / month", note: "Management fee only. Ad spend is paid to the platforms." },
  { service: "Social media marketing", range: "$500 to $2,500 / month", note: "Depends on platforms and posting frequency." },
  { service: "Content marketing", range: "$500 to $3,000 / month", note: "Depends on volume, depth and subject expertise." },
  { service: "Email marketing and automation", range: "$300 to $1,500 / month", note: "Often plus a one-time setup." },
  { service: "Website design", range: "$300 to $10,000+", note: "One-time, from template-based to fully custom." },
];

const faqs = [
  {
    q: "How much do digital marketing services cost?",
    a: "Website packages are fixed at $299 (Starter) and $499 (Growth). SEO, PPC, social media, content, and email marketing are monthly retainers. We scope them after a free audit and send a fixed quote, because the right budget depends on your market, competition, and goals. Simple automations start at $200.",
  },
  {
    q: "Do you charge a percentage of ad spend?",
    a: "No. PPC management is a fixed monthly fee. Your ad budget is paid directly to Google, Meta, or LinkedIn from your own accounts, so you can see every cent.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Website projects are split 50% upfront and 50% on delivery. Larger projects can be split into milestones. Retainers are billed monthly.",
  },
  {
    q: "Are there long-term contracts?",
    a: "No. Monthly marketing plans and website care plans run month to month. We earn your business every month by showing results.",
  },
  {
    q: "What currency do you bill in, and do you work with international clients?",
    a: "Prices are listed in US dollars. We work with businesses worldwide, including the United States, United Kingdom, Canada, Australia, the Middle East, India, and Europe, and we accept international payments.",
  },
  {
    q: "What is included after launch?",
    a: "Website packages include 30 days of free bug fixes. After that, website care plans start at $97 a month and cover updates, backups, monitoring, and analytics reviews.",
  },
];

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PinexaDigital Digital Marketing Pricing",
  url: siteUrl("/pricing"),
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Offer",
        name: "Starter",
        description: "SEO-ready website with analytics. Up to 5 pages, 2-week delivery.",
        price: "299",
        priceCurrency: "USD",
        url: siteUrl("/pricing"),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "299",
          priceCurrency: "USD",
          unitText: "one-time",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Offer",
        name: "Growth",
        description: "Lead-generating website with advanced SEO and conversion tracking. Up to 12 pages, 3-week delivery.",
        price: "499",
        priceCurrency: "USD",
        url: siteUrl("/pricing"),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "499",
          priceCurrency: "USD",
          unitText: "one-time",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Offer",
        name: "Marketing retainer",
        description: "Monthly digital marketing (SEO, PPC, social, content, email) scoped after a free audit. Custom pricing.",
        url: siteUrl("/pricing"),
      },
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }}
      />
      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 text-center border-b border-line">
        <div className="max-w-350 mx-auto">
          <Breadcrumb crumbs={[{ label: "Pricing" }]} />
          <div className="flex justify-center"><Eyebrow className="mb-3">Pricing</Eyebrow></div>
          <h1 className="display-xl text-title mb-4">Digital marketing pricing, made simple.</h1>
          <p className="text-[18px] leading-7 text-prose max-w-lg mx-auto">
            Fixed-price website packages and scoped monthly marketing plans. No hourly billing, no percentage-of-spend fees, no surprises.
          </p>
        </div>
      </section>

      <PlanBuilder />

      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto grid md:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-xl p-8 flex flex-col ${
                tier.featured
                  ? "bg-invert text-on-invert"
                  : "bg-card shadow-card-lg"
              }`}
            >
              <div className="mb-6">
                <p className="eyebrow mb-3">{tier.name}</p>
                <div className="flex items-end gap-2 mb-3">
                  <span className="display-xl">{tier.price}</span>
                  <span className="text-[14px] text-faint mb-2">{tier.period}</span>
                </div>
                <p className={`text-[14px] leading-6 ${tier.featured ? "text-[#888]" : "text-prose"}`}>
                  {tier.description}
                </p>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px]">
                    <Check size={15} className={`mt-0.5 shrink-0 ${tier.featured ? "text-emerald-400" : "text-link"}`} />
                    <span className={tier.featured ? "text-[#d0d0d0]" : "text-prose"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`h-12 flex items-center justify-center rounded-full text-[16px] font-medium transition-colors ${
                  tier.featured
                    ? "bg-white text-[#171717] hover:bg-[#f0f0f0]"
                    : "bg-invert text-on-invert hover:opacity-85"
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-20 px-6 border-t border-line">
        <div className="max-w-190 mx-auto">
          <h2 className="display-lg text-title mb-3 text-center">What digital marketing typically costs.</h2>
          <p className="text-[15px] leading-7 text-prose text-center max-w-xl mx-auto mb-10">
            Typical monthly market ranges for small and mid-size businesses, so you can sanity-check any quote, ours included. These are not our prices. Ours are above, and retainers are fixed after a free audit.
          </p>
          <div className="bg-card rounded-xl shadow-card overflow-hidden">
            {marketRanges.map(({ service, range, note }) => (
              <div key={service} className="grid sm:grid-cols-[1fr_auto] gap-1 sm:gap-6 px-6 py-4 border-b border-line last:border-b-0">
                <div>
                  <p className="text-[15px] font-semibold text-title">{service}</p>
                  <p className="text-[13px] text-prose">{note}</p>
                </div>
                <p className="text-[15px] font-semibold text-title sm:text-right tabular-nums">{range}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-faint text-center mt-4">
            Read more: <Link href="/blog/digital-marketing-cost-guide" className="text-link underline">digital marketing cost guide</Link> and <Link href="/blog/digital-marketing-packages-and-monthly-pricing" className="text-link underline">packages and monthly pricing</Link>.
          </p>
        </div>
      </section>

      <section className="bg-card py-20 px-6">
        <div className="max-w-190 mx-auto">
          <h2 className="display-lg text-title mb-12 text-center">Frequently asked questions.</h2>
          <div className="flex flex-col divide-y divide-line">
            {faqs.map((faq) => (
              <div key={faq.q} className="py-6">
                <p className="text-[16px] font-semibold text-title mb-2">{faq.q}</p>
                <p className="text-[14px] leading-6 text-prose">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">Not sure which plan is right for you?</h2>
          <p className="text-[18px] text-[#888] mb-8 max-w-sm mx-auto">Tell us about your goals and we will recommend the best fit.</p>
          <Link href="/contact" className="h-12 px-8 inline-flex items-center rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
