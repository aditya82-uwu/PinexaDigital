import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, Target, Zap, BarChart3, MessageSquare, ShieldCheck, Globe, Clock, Layers } from "lucide-react";
import { SITE, pageMetadata } from "@/lib/site-config";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Eyebrow from "@/components/ui/Eyebrow";
import MarqueeText from "@/components/ui/MarqueeText";
import DottedWaveBackground from "@/components/ui/DottedWaveBackground";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { faqPageJsonLd } from "@/lib/faq-schema";

export const metadata: Metadata = pageMetadata({
  title: "About Our Digital Marketing Agency",
  description: `${SITE.brandName} is a digital marketing agency helping businesses worldwide grow with SEO, PPC, social media, content, email and web design.`,
  path: "/about",
});

const values = [
  {
    icon: Globe,
    title: "Local insight, global reach.",
    desc: "Search habits, ad costs, languages, and buying behavior differ from one country to the next. We research the market you sell to, whether that is the United States, United Kingdom, Canada, Australia, the Middle East, India, or Europe, and build campaigns around it instead of recycling one playbook everywhere.",
  },
  {
    icon: MessageSquare,
    title: "Transparency first.",
    desc: "Fixed pricing, honest timelines, clear communication at every step. You'll know your total cost before we start, receive updates without having to chase them, and never encounter a surprise invoice. We've seen too many clients burned by agencies that bill by the hour with no ceiling, and we won't do that to you.",
  },
  {
    icon: BarChart3,
    title: "Results over vanity metrics.",
    desc: "A beautiful campaign that doesn't generate leads is expensive art. We design for both: work that looks credible and professional, and that is built specifically to convert attention into inquiries. Every decision we make traces back to a ranking, lead, or revenue objective.",
  },
  {
    icon: ShieldCheck,
    title: "Long-term partnership.",
    desc: "We're not a one-and-done project shop. Our monthly plans keep us invested in your success: we report every month, adjust what isn't working, and put more effort behind what is. We measure our success by whether your business grows, not by how many projects we close.",
  },
];

const stats = [
  { icon: Layers,        num: "7",      label: "Marketing services" },
  { icon: MessageSquare, num: "24 hr",  label: "Response time" },
  { icon: ShieldCheck,   num: "Fixed",  label: "Transparent pricing" },
  { icon: Globe,         num: "Global", label: "Clients in many markets" },
];

const process = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Audit and discovery",
    desc: "We start with a conversation and a free audit of your website, search visibility, ads, and competitors. We want to understand your business, your audience, what's working and what isn't, and what success looks like for you specifically. No proposal until we understand the problem.",
  },
  {
    icon: Target,
    step: "02",
    title: "Strategy and planning",
    desc: "We research keywords and competitors, map the customer journey, and choose the channels with the best return for your budget. You receive a clear plan with goals, deliverables, and a fixed quote, and you approve it before any work begins.",
  },
  {
    icon: Zap,
    step: "03",
    title: "Execute, report, and improve",
    desc: "We build and launch the campaigns, content, and tracking, then report every month on rankings, leads, cost, and revenue. Each month we adjust, so budget keeps moving toward what works. You keep ownership of your accounts, content, and data.",
  },
];

const whyUs = [
  "Fixed quotes, so you know your cost before we start",
  "Free marketing audit before any commitment",
  "SEO, ads, content, social, and email planned as one system",
  "Month-to-month plans with no long contracts",
  "Monthly reporting in plain language",
  "You own your ad accounts, content, and website",
];

const faqs = [
  {
    q: "What makes PinexaDigital different from other digital marketing agencies?",
    a: "We plan SEO, paid ads, content, social media, and email as one system, quote fixed prices, report in plain language, and let you own your accounts and data. We don't bill by the hour with no ceiling, and you work with the people doing the work, not layers of account managers.",
  },
  {
    q: "Which countries and industries do you work with?",
    a: "We work with businesses worldwide, including the United States, United Kingdom, Canada, Australia, the Middle East, India, and Europe. Our clients include service businesses, e-commerce brands, real estate, health and wellness, professional services, and B2B companies.",
  },
  {
    q: "How long does it take to see results from digital marketing?",
    a: "Paid ads can produce leads within days of launch, though they need a few weeks of tuning. SEO and content usually show meaningful movement in 3 to 6 months. We set expectations for each channel before you commit.",
  },
  {
    q: "Do you offer web design as well as marketing?",
    a: "Yes. Websites start at $299 and are built with SEO and conversion tracking in place, so the traffic your marketing earns has somewhere effective to land. After launch, website care plans start at $97 a month.",
  },
  {
    q: "Do I own my website and accounts?",
    a: "Yes. You own the website code, content, ad accounts, analytics, and data. If you ever want to work with someone else, you can take everything with you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }}
      />

      {/* ── Hero ── */}
      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 border-b border-line">
        <div className="max-w-350 mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Breadcrumb crumbs={[{ label: "About" }]} />
            <Eyebrow className="mb-3">About</Eyebrow>
            <h1 className="display-xl text-title mb-6">
              We grow ambitious{" "}
              <Image
                src="/images/home/about-team.webp"
                alt=""
                width={64}
                height={64}
                className="inline-block w-11 h-11 md:w-14 md:h-14 rounded-full object-cover align-middle -mt-2 mx-1"
              />{" "}
              businesses worldwide.
            </h1>
            <p className="text-[18px] leading-7 text-prose mb-4">
              {SITE.brandName} is a full-service digital marketing company and SEO agency. We help businesses, from solo founders to established companies, get found on Google, win customers through paid and social channels, and turn that attention into revenue.
            </p>
            <p className="text-[16px] leading-7 text-prose mb-4">
              We built this agency because the digital marketing industry is full of a predictable pattern: vague reports, long contracts, percentage-of-spend fees, and agencies that celebrate impressions while the phone stays quiet. Our rules are simple: fixed fees, no percentage of ad spend, month-to-month terms, your accounts in your name, and a report you can read in five minutes.
            </p>
            <p className="text-[16px] leading-7 text-prose">
              Our clients are in the United States, United Kingdom, Canada, Australia, the Middle East, India, and across Europe. We research the market you sell in and build SEO, ads, content, and email programs around how your customers actually search and buy, with web design and e-commerce expertise to make sure the traffic converts.
            </p>
          </div>
          <div className="bg-surface rounded-xl p-8 shadow-card grid grid-cols-2 gap-8">
            {stats.map(({ icon: Icon, num, label }) => (
              <div key={label}>
                <div className="w-10 h-10 rounded-lg bg-accent-solid/10 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-accent-solid" />
                </div>
                <p className="display-md text-title">{num}</p>
                <p className="text-[13px] text-faint mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marquee divider ── */}
      <section className="bg-card py-10 border-b border-line overflow-hidden">
        <MarqueeText
          items={["SEO Services", "PPC & Paid Advertising", "Social Media Marketing", "Content Marketing", "Email & Marketing Automation", "Web Design & Development", "E-commerce Marketing"]}
        />
      </section>

      {/* ── Who we work with / Our approach (split panel) ── */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Light panel */}
          <div className="bg-card rounded-3xl p-8 md:p-10 shadow-card flex flex-col">
            <Eyebrow className="mb-4">Who we work with</Eyebrow>
            <h2 className="display-md text-title mb-4">Business owners who take growth seriously.</h2>
            <p className="text-[15px] leading-7 text-prose mb-5">
              Our clients often have a website that isn&apos;t generating the leads it should, or they&apos;re launching something new and want to do it right the first time. They value quality, are willing to invest in it, and want a partner who gives them straight answers, not an agency that tells them what they want to hear and then over-bills.
            </p>
            <p className="text-[15px] leading-7 text-prose mb-6">
              We work with service businesses (law firms, agencies, consultants, contractors), e-commerce brands, real estate and property businesses, health and wellness practices, hospitality, SaaS, and B2B companies in many countries.
            </p>
            <ul className="space-y-3 mb-8">
              {whyUs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={15} className="text-link mt-0.5 shrink-0" />
                  <span className="text-[14px] leading-6 text-prose">{item}</span>
                </li>
              ))}
            </ul>
            <div className="relative rounded-2xl overflow-hidden mt-auto">
              <Image
                src="/images/home/about-sprint.webp"
                alt="PinexaDigital planning a client project"
                width={700}
                height={420}
                className="w-full object-cover"
              />
            </div>
          </div>

          {/* Dark panel */}
          <div className="relative bg-contrast rounded-3xl p-8 md:p-10 overflow-hidden flex flex-col">
            <DottedWaveBackground />
            <div className="relative flex flex-col flex-1">
              <Eyebrow tone="on-contrast" className="mb-4">Our approach</Eyebrow>
              <h2 className="display-md text-on-contrast mb-4">Audit, plan, execute. In that order.</h2>
              <div className="space-y-5 mb-6">
                {process.map(({ icon: Icon, step, title, desc }) => (
                  <div key={step} className="flex gap-4">
                    <div className="shrink-0 mt-0.5">
                      <div className="w-10 h-10 rounded-xl bg-accent-solid/15 flex items-center justify-center">
                        <Icon size={17} className="text-accent-solid" />
                      </div>
                    </div>
                    <div>
                      <p className="text-on-contrast text-[13px] font-semibold mb-1">{step} · {title}</p>
                      <p className="text-[14px] leading-6 text-on-contrast-faint">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="relative rounded-2xl overflow-hidden mt-auto">
                <Image
                  src="/images/about/our-approach.webp"
                  alt="PinexaDigital mapping out a project plan"
                  width={700}
                  height={420}
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-card rounded-xl shadow-card-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent-solid/10 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-accent-solid" />
                  </div>
                  <div>
                    <p className="text-title text-[15px] font-bold leading-none">24 hr</p>
                    <p className="text-faint text-[11px] mt-0.5">Response time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-card py-20 px-6">
        <div className="max-w-350 mx-auto">
          <div className="text-center mb-12">
            <h2 className="display-lg text-title">What we stand for.</h2>
            <p className="text-prose text-[16px] mt-3 max-w-xl mx-auto">
              The principles that guide every project, every conversation, and every decision we make.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-surface rounded-xl p-6 shadow-card">
                <div className="w-9 h-9 rounded-lg bg-link/10 flex items-center justify-center mb-4">
                  <Icon size={17} className="text-link" />
                </div>
                <h3 className="display-sm text-title mb-2">{title}</h3>
                <p className="text-[14px] leading-6 text-prose">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-195 mx-auto">
          <Eyebrow className="mb-3">FAQ</Eyebrow>
          <h2 className="display-lg text-title mb-8">Got any questions?</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">Let&apos;s grow your business together.</h2>
          <p className="text-[18px] text-[#888] mb-3 max-w-lg mx-auto">
            Tell us about your business and what you&apos;re trying to achieve. We respond to every inquiry within 24 hours with honest feedback on whether and how we can help.
          </p>
          <p className="text-[15px] text-[#666] mb-8">No sales pitch. No obligation. Just a straight conversation.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/contact" className="h-12 px-8 inline-flex items-center rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
              Get a free marketing audit
            </Link>
            <Link href="/portfolio" className="h-12 px-8 inline-flex items-center rounded-full border border-[#333] text-on-invert text-[16px] font-medium hover:border-[#666] transition-colors">
              See our websites
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
