import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE, pageMetadata } from "@/lib/site-config";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Eyebrow from "@/components/ui/Eyebrow";
import { serviceIcon } from "@/components/ui/ServiceIcon";
import { faqPageJsonLd } from "@/lib/faq-schema";
import { services } from "@/lib/services-data";
import ChannelQuiz from "@/components/ui/ChannelQuiz";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Services: SEO, PPC, Social and More",
  description: `${SITE.brandName}: full-service digital marketing agency. SEO, PPC, social media, content marketing, email automation, web design and e-commerce growth.`,
  path: "/services",
});

const faqs = [
  {
    q: "What is the best digital marketing company for small businesses?",
    a: "The best digital marketing company is the one that sets clear goals, reports on leads and revenue, and does not lock you into long contracts. PinexaDigital offers a free audit, fixed pricing, and month-to-month plans, so you can judge us on results.",
  },
  {
    q: "What digital marketing services do you offer?",
    a: "We offer SEO, PPC and paid advertising (Google Ads, Meta Ads, LinkedIn Ads), social media marketing, content marketing, email marketing and automation, web design and development, e-commerce marketing, and website maintenance with analytics.",
  },
  {
    q: "Which countries do you work in?",
    a: "We work with businesses worldwide, including the United States, United Kingdom, Canada, Australia, the Middle East, India and Europe. Campaigns, keywords and content are built for the market you sell to, and we work across time zones.",
  },
  {
    q: "Can I hire you for just one service?",
    a: "Yes. Every service is available on its own. Many clients start with SEO or paid ads and add content, email or social as results come in. We recommend the mix that fits your goals and budget.",
  },
  {
    q: "How much does digital marketing cost?",
    a: "Websites start at $299 for a Starter package and $499 for Growth. SEO, paid ads, social media and content marketing are monthly retainers quoted after a free audit, and simple automations start at $200. Ad spend is paid directly to the platforms.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A short discovery call, access to your website and analytics, and a list of your main competitors. We handle the rest, and you get a clear plan before any work begins.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />

      {/* Hero */}
      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 text-center border-b border-line">
        <div className="max-w-350 mx-auto">
          <Breadcrumb crumbs={[{ label: "Services" }]} />
          <div className="flex justify-center"><Eyebrow className="mb-3">Digital Marketing Services</Eyebrow></div>
          <h1 className="display-xl text-title mb-4">Digital marketing services, run as one system.</h1>
          <p className="text-[18px] leading-7 text-prose max-w-xl mx-auto mb-4">
            SEO, PPC, social media, content, email automation, web design and e-commerce growth, all under one roof and measured against leads and revenue.
          </p>
          <p className="text-[16px] leading-7 text-prose max-w-2xl mx-auto">
            Most businesses we meet have one of two problems: not enough of the right people finding them, or visitors who arrive and do not enquire. We fix both, with transparent pricing and reporting you can read without a glossary.
          </p>
        </div>
      </section>

      <ChannelQuiz />

      {/* Services */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto space-y-6">
          {services.map(({ icon, navTitle, shortDesc, fullDesc, href, tags, gradient, includes }, i) => {
            const Icon = serviceIcon(icon);
            return (
              <div key={href} className="bg-card rounded-xl shadow-card overflow-hidden">
                <div className="grid md:grid-cols-[1fr_280px]">
                  <div className="relative p-8">
                    <span className="absolute top-6 right-8 font-display font-bold text-[72px] leading-none text-accent-solid/10 select-none pointer-events-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className={`relative w-12 h-12 rounded-xl bg-linear-to-br ${gradient} flex items-center justify-center mb-5`}>
                      <Icon size={22} className="text-white" strokeWidth={1.8} />
                    </div>
                    <h2 className="display-md text-title mb-2">{navTitle}</h2>
                    <p className="text-[15px] font-medium text-prose mb-4">{shortDesc}</p>
                    <p className="text-[14px] leading-7 text-prose mb-5">{fullDesc}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {tags.map((tag) => (
                        <span key={tag} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-surface border border-line text-faint">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link href={href} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-link hover:gap-2.5 transition-all">
                      Full details and pricing <ArrowRight size={13} />
                    </Link>
                  </div>
                  <div className="bg-surface p-8 border-t md:border-t-0 md:border-l border-line">
                    <p className="eyebrow mb-4">Includes</p>
                    <ul className="space-y-3">
                      {includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check size={13} className="text-link mt-0.5 shrink-0" />
                          <span className="text-[13px] leading-5 text-prose">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why us + FAQ */}
      <section className="bg-card py-20 px-6">
        <div className="max-w-350 mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="display-lg text-title mb-5">Why businesses choose us.</h2>
            <p className="text-[16px] leading-7 text-prose mb-5">
              There are a lot of digital marketing agencies. Here is the honest version of what makes us different.
            </p>
            <p className="text-[16px] leading-7 text-prose mb-5">
              Search, ads, social, content and email work best when one team plans them together. When they sit with different vendors, budgets get duplicated and nobody owns the result. We run the channels as one system, report on one set of numbers, and tell you plainly when a channel is not worth your money.
            </p>
            <p className="text-[16px] leading-7 text-prose">
              We have no layers of account managers billing hours between you and the work. The people you talk to are the people doing it. We work with clients across the United States, United Kingdom, Canada, Australia, the Middle East, India and Europe, and we build every campaign around the language, search habits and buying behavior of your market.
            </p>
          </div>
          <div>
            <h2 className="display-lg text-title mb-5">Common questions.</h2>
            <div className="space-y-5">
              {faqs.map(({ q, a }) => (
                <div key={q} className="bg-surface rounded-xl p-5 shadow-card">
                  <p className="text-[15px] font-semibold text-title mb-2">{q}</p>
                  <p className="text-[14px] leading-6 text-prose">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">Ready to grow with digital marketing?</h2>
          <p className="text-[18px] text-[#888] mb-8">Tell us about your business and we will reply within 24 hours with a plan.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/contact" className="h-12 px-8 inline-flex items-center rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
              Get a free marketing audit
            </Link>
            <Link href="/pricing" className="h-12 px-8 inline-flex items-center rounded-full border border-[#333] text-on-invert text-[16px] font-medium hover:border-[#666] transition-colors">
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
