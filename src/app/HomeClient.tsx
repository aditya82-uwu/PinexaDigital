"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck, ArrowRight, ArrowUpRight,
  Clock, BarChart3, Zap, Globe, MessageSquare, Layers, Check,
} from "lucide-react";
import { serviceIcon } from "@/components/ui/ServiceIcon";
import { services as serviceData } from "@/lib/services-data";
import Eyebrow from "@/components/ui/Eyebrow";
import CircleArrowLink from "@/components/ui/CircleArrowLink";
import StatCard from "@/components/ui/StatCard";
import MarqueeText from "@/components/ui/MarqueeText";
import DottedWaveBackground from "@/components/ui/DottedWaveBackground";
import Tabs from "@/components/ui/Tabs";
import PostCard from "@/components/ui/PostCard";
import { getAllPosts } from "@/lib/blog-data";
import AuditRequestForm from "@/components/ui/AuditRequestForm";
import GrowthCalculator from "@/components/ui/GrowthCalculator";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { homeFaqs } from "@/lib/home-faq";
import { industries } from "@/lib/industries-data";
import { SITE } from "@/lib/site-config";

/* ─── Animation helper ─── */
const stagger = (delay = 0) => ({
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
});

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

/* ─── Data (all real, kept in sync with services/pricing/portfolio pages) ─── */
const pastels = [
  "bg-amber-100 dark:bg-amber-950/25",
  "bg-sky-100 dark:bg-sky-950/25",
  "bg-emerald-100 dark:bg-emerald-950/25",
  "bg-rose-100 dark:bg-rose-950/25",
  "bg-violet-100 dark:bg-violet-950/25",
  "bg-orange-100 dark:bg-orange-950/25",
];

const homeServiceSlugs = ["seo", "paid-advertising", "social-media-marketing", "content-marketing", "crm-automation", "web-design"];

const services = homeServiceSlugs.map((slug, i) => {
  const svc = serviceData.find((x) => x.slug === slug)!;
  return {
    icon: serviceIcon(svc.icon),
    title: svc.navTitle,
    desc: svc.shortDesc,
    href: svc.href,
    pastel: pastels[i % pastels.length],
  };
});

const stats = [
  { num: 7,  suffix: "",       label: "Marketing services under one roof", Icon: Layers },
  { num: 24, suffix: " Hr",    label: "Response Time",                     Icon: MessageSquare },
  { num: 0,  suffix: "",       label: "Hidden Fees",                       Icon: ShieldCheck },
];

const whyUs = [
  { icon: BarChart3,     title: "Results-Focused",     desc: "Every decision traces back to traffic, leads, and revenue, not vanity metrics." },
  { icon: Layers,        title: "One Integrated Team", desc: "SEO, ads, content, social, and email planned together so channels support each other." },
  { icon: Globe,         title: "Global Market Reach", desc: "Campaigns built around the language, search habits, and buying behavior of your market." },
  { icon: MessageSquare, title: "Clear Communication", desc: "No agency jargon. You always know what was done, what it cost, and what it produced." },
];

const steps = [
  {
    n: "01",
    title: "Audit and strategy",
    desc: "We audit your website, search visibility, ads, and competitors, then agree goals and a channel plan before spending a cent of your budget.",
    icon: MessageSquare,
    pastel: "bg-sky-100 dark:bg-sky-950/25",
    photo: "/images/home/process-discovery.webp",
    stats: [
      { num: "Free", label: "Marketing audit" },
      { num: "24 Hr",  label: "Response time" },
    ],
  },
  {
    n: "02",
    title: "Plan and build",
    desc: "We build campaigns, content, tracking, and landing pages, and you approve the plan before anything goes live.",
    icon: Layers,
    pastel: "bg-rose-100 dark:bg-rose-950/25",
    photo: "/images/home/process-design.webp",
    stats: [
      { num: "7 Days", label: "To first deliverables" },
      { num: "100%", label: "Approval before launch" },
    ],
  },
  {
    n: "03",
    title: "Launch, measure, scale",
    desc: "We launch, report every month in plain language, and put more budget behind what produces leads and revenue.",
    icon: Zap,
    pastel: "bg-emerald-100 dark:bg-emerald-950/25",
    photo: "/images/home/process-launch.webp",
    stats: [
      { num: "Monthly", label: "Performance report" },
      { num: "24 Hr",   label: "Response time" },
    ],
  },
];

const pricingTiers = [
  { name: "Starter",            price: "$299",   period: "one-time",  desc: "A professional, SEO-ready website with analytics, ideal as the foundation for your marketing.", featured: false },
  { name: "Growth",             price: "$499",   period: "one-time",  desc: "A lead-generating website with advanced SEO, blog setup, and conversion tracking.",           featured: true },
  { name: "Marketing retainer", price: "Custom", period: "per month", desc: "SEO, paid ads, social, content, and email, scoped after a free audit.",                       featured: false },
];

const workSamples = [
  { title: "Gym & Fitness",  category: "Health & Fitness", url: `https://gym.${SITE.baseDomain}`,       accent: "from-orange-500 to-amber-400" },
  { title: "Law Firm",       category: "Legal Services",   url: `https://lawyer.${SITE.baseDomain}`,     accent: "from-yellow-600 to-amber-500" },
  { title: "Real Estate",    category: "Property",         url: `https://realestate.${SITE.baseDomain}`, accent: "from-emerald-500 to-teal-400" },
];

const trustPoints = [
  "Free marketing audit and a fixed quote before we start",
  "Month-to-month plans with no long contracts",
  "Plain-language monthly reporting on leads and revenue",
];

/* ─── Page ─── */
export default function HomeClient() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ──── Hero: full-bleed photo ──── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <Image
          src="/images/home/hero-desk.webp"
          alt="PinexaDigital digital marketing team collaborating"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/30" />
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 75% 100%)", background: "linear-gradient(135deg, rgba(59,130,246,0.35), transparent)" }}
        />

        <div className="relative max-w-350 mx-auto px-6 py-32 w-full">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="max-w-2xl">
            <motion.div variants={stagger(0)}>
              <Eyebrow tone="on-contrast" className="mb-6">Digital marketing agency, working worldwide</Eyebrow>
            </motion.div>

            <motion.h1 variants={stagger(0.05)} className="display-hero text-white mb-6">
              Digital marketing you can trace to revenue.
            </motion.h1>

            <motion.p variants={stagger(0.1)} className="text-[19px] leading-8 text-white/70 mb-10 max-w-lg">
              SEO, Google Ads, social, content, and email, run as one system. Fixed fees instead of percentage-of-spend, month-to-month terms, and ad accounts that stay in your name.
            </motion.p>

            <motion.div variants={stagger(0.15)} className="mb-5">
              <AuditRequestForm />
            </motion.div>

            <motion.div variants={stagger(0.2)} className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
              <Link href="/services" className="text-white/80 hover:text-white underline underline-offset-4">Browse services</Link>
              <Link href="/pricing" className="text-white/80 hover:text-white underline underline-offset-4">See what it costs</Link>
              <Link href="/portfolio" className="text-white/80 hover:text-white underline underline-offset-4">See our websites</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ──── About / why PinexaDigital ──── */}
      <section className="bg-card py-24 px-6 relative overflow-hidden">
        <div className="max-w-350 mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}
            className="relative pb-12 lg:pb-4"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card-lg">
              <Image
                src="/images/home/about-team.webp"
                alt="PinexaDigital team at work"
                width={700}
                height={500}
                className="w-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 h-2/5 bg-linear-to-t from-black/55 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-accent-solid flex items-center justify-center shrink-0">
                  <ShieldCheck size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-white text-[15px] font-bold leading-none">Fixed Price</p>
                  <p className="text-white/70 text-[11px] mt-0.5">No hidden fees</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5">
                <Globe size={12} className="text-white" />
                <span className="text-white text-[11px] font-semibold">Clients worldwide</span>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-3 sm:-right-6 w-44 h-32 rounded-2xl overflow-hidden shadow-card-lg border-4 border-card hidden sm:block"
            >
              <Image
                src="/images/home/about-sprint.webp"
                alt="Designer sketching a website layout"
                width={300}
                height={220}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-2 left-2 bg-white/90 dark:bg-[#171717]/90 backdrop-blur-sm rounded-lg px-2 py-0.5">
                <p className="text-[10px] font-bold text-title">Design Sprint</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
            <Eyebrow className="mb-5">Why PinexaDigital</Eyebrow>
            <h2 className="display-lg text-title mb-4">A digital marketing agency built around results.</h2>
            <p className="text-prose text-[16px] leading-7 mb-8">
              We are a digital marketing company and SEO agency helping businesses in the United States, United Kingdom, Canada, Australia, the Middle East, India, and beyond get found online and turn attention into inquiries. SEO, paid ads, content, social, email, and web design, planned together and measured against revenue.
            </p>
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {whyUs.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent-solid/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={16} className="text-accent-solid" />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-title mb-0.5">{title}</h4>
                    <p className="text-[13px] text-prose leading-5">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <CircleArrowLink href="/about" label="More about us" />
          </motion.div>
        </div>
      </section>

      {/* ──── Marquee ──── */}
      <section className="bg-surface py-10 border-y border-line overflow-hidden">
        <MarqueeText items={services.map((s) => s.title)} speed={30} />
      </section>

      {/* ──── Numbered service cards ──── */}
      <section className="bg-surface py-24 px-6 overflow-hidden">
        <div className="max-w-350 mx-auto">
          <div className="text-center mb-14">
            <div className="flex justify-center"><Eyebrow className="mb-4">What we do</Eyebrow></div>
            <h2 className="display-lg text-title mb-3">Digital marketing services for every stage of growth.</h2>
            <p className="text-prose max-w-xl mx-auto">From the first search to the final sale, we handle every channel that brings customers to you.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map(({ icon: Icon, title, desc, href, pastel }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, rotate: i % 2 === 0 ? -7 : 7, y: 50 }}
                whileInView={{ opacity: 1, rotate: 0, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "bottom center" }}
                className={`flex flex-col justify-between h-full min-h-90 rounded-[28px] p-10 ${pastel} transition-transform hover:-translate-y-1`}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-16 h-16 rounded-full bg-card shadow-card flex items-center justify-center">
                    <Icon size={26} className="text-accent-solid" strokeWidth={1.6} />
                  </div>
                  <span className="font-display font-bold text-[15px] text-accent-solid">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="display-sm text-title mb-3">{title}</h3>
                  <p className="text-[14px] leading-6 text-prose mb-8 max-w-70">{desc}</p>
                  <div className="border-t border-black/10 dark:border-white/10 pt-5">
                    <CircleArrowLink href={href} label="Learn more" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Capabilities (dark) ──── */}
      <section className="bg-contrast py-24 px-6 relative overflow-hidden">
        <DottedWaveBackground />
        <div className="relative max-w-350 mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-card-lg">
              <Image
                src="/images/home/capabilities-highfive.webp"
                alt="PinexaDigital process and delivery"
                width={700}
                height={550}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-card rounded-xl shadow-card-lg px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-solid/10 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-accent-solid" />
              </div>
              <div>
                <p className="text-title text-[16px] font-bold leading-none">24 Hr</p>
                <p className="text-faint text-[11px] mt-0.5">Response Time</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
            <Eyebrow tone="on-contrast" className="mb-5">How we work</Eyebrow>
            <h2 className="display-lg text-on-contrast mb-4">Marketing built around your goals.</h2>
            <p className="text-on-contrast-faint text-[16px] leading-7 mb-8">
              Every engagement is scoped around measurable outcomes (traffic, leads, and revenue) and backed by a transparent process at every step.
            </p>
            <Tabs
              tone="on-contrast"
              tabs={whyUs.map(({ icon: Icon, title, desc }) => ({
                label: title,
                content: (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-solid/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="text-accent-solid" />
                    </div>
                    <p className="text-[15px] text-on-contrast-faint leading-7">{desc}</p>
                  </div>
                ),
              }))}
            />
          </motion.div>
        </div>
      </section>

      {/* ──── Stats band (light) ──── */}
      <section className="bg-card py-20 px-6 border-b border-line">
        <div className="max-w-350 mx-auto grid grid-cols-3 gap-8">
          {stats.map(({ num, suffix, label, Icon }, i) => (
            <StatCard key={label} Icon={Icon} to={num} suffix={suffix} label={label} tone="default" delay={i * 0.1} />
          ))}
        </div>
      </section>

      {/* Who we help */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <Eyebrow className="mb-3">Who we help</Eyebrow>
              <h2 className="display-lg text-title">Built for local trades and service businesses.</h2>
            </div>
            <CircleArrowLink href="/industries" label="All industries" />
          </div>
          <div className="flex flex-wrap gap-3">
            {industries.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="px-5 h-12 inline-flex items-center rounded-full bg-card border border-line text-[14px] font-medium text-title hover:border-accent-solid hover:text-accent-solid transition-colors">
                {i.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GrowthCalculator />

      {/* ──── Work samples teaser ──── */}
      <section className="bg-surface py-24 px-6">
        <div className="max-w-350 mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <Eyebrow className="mb-3">Our websites</Eyebrow>
              <h2 className="display-lg text-title">Websites built to convert visitors.</h2>
            </div>
            <CircleArrowLink href="/portfolio" label="View all work" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workSamples.map(({ title, category, url, accent }, i) => (
              <motion.a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-lg transition-all block"
              >
                <div className={`h-48 bg-linear-to-br ${accent} relative flex items-end p-5`}>
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-transform group-hover:rotate-45">
                    <ArrowUpRight size={16} className="text-white" />
                  </span>
                  <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wide">{category}</span>
                </div>
                <div className="p-5">
                  <h3 className="display-sm text-title">{title}</h3>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Process (sticky stacking cards) ──── */}
      <section className="bg-card">
        <div className="text-center pt-24 pb-10 px-6">
          <div className="flex justify-center"><Eyebrow className="mb-4">How it works</Eyebrow></div>
          <h2 className="display-lg text-title">From audit to results in weeks.</h2>
        </div>

        {steps.map(({ n, title, desc, pastel, photo, stats }, i) => {
          const isLast = i === steps.length - 1;
          return (
            <div
              key={n}
              className={`relative mb-6 md:mb-0 ${isLast ? "md:h-[calc(min(60vh,460px)+15vh)]" : "md:h-[calc(min(60vh,460px)+90vh)]"}`}
            >
              <div
                className="md:sticky md:top-20 h-auto md:h-[min(60vh,460px)] flex items-center px-6"
                style={{ zIndex: i + 1 }}
              >
                <div className={`relative w-full max-w-350 mx-auto md:h-full rounded-4xl ${pastel} shadow-2xl overflow-hidden grid md:grid-cols-2`}>
                  <div className="p-8 sm:p-10 md:p-16 flex flex-col justify-center">
                    <span className="inline-flex w-fit items-center px-4 py-1.5 rounded-full border border-black/15 dark:border-white/20 text-[12px] font-semibold text-title mb-6">
                      Step {n}
                    </span>
                    <h3 className="display-lg text-title mb-4">{title}</h3>
                    <p className="text-[16px] leading-7 text-prose mb-8 md:mb-10 max-w-md">{desc}</p>
                    <div className="flex items-end gap-10">
                      {stats.map((s) => (
                        <div key={s.label}>
                          <p className="text-[13px] text-faint mb-1">{s.label}</p>
                          <p className="font-display font-bold text-[34px] leading-none text-title">{s.num}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="relative h-56 md:h-full min-h-70">
                    <Image src={photo} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/15 to-transparent md:bg-linear-to-l md:from-black/10" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ──── Pricing teaser ──── */}
      <section className="bg-surface py-24 px-6">
        <div className="max-w-350 mx-auto">
          <div className="text-center mb-14">
            <div className="flex justify-center"><Eyebrow className="mb-4">Pricing</Eyebrow></div>
            <h2 className="display-lg text-title mb-3">Simple, transparent pricing.</h2>
            <p className="text-prose max-w-xl mx-auto">Fixed-price website packages and scoped monthly marketing plans. No hourly billing. No surprises.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {pricingTiers.map(({ name, price, period, desc, featured }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`rounded-xl p-8 flex flex-col ${featured ? "bg-invert text-on-invert" : "bg-card shadow-card"}`}
              >
                <p className="eyebrow mb-3">{name}</p>
                <div className="flex items-end gap-2 mb-3">
                  <span className="display-md">{price}</span>
                  <span className="text-[13px] text-faint mb-1">{period}</span>
                </div>
                <p className={`text-[13px] leading-6 mb-6 flex-1 ${featured ? "text-[#888]" : "text-prose"}`}>{desc}</p>
                <Link
                  href="/pricing"
                  className={`h-11 flex items-center justify-center rounded-full text-[14px] font-semibold transition-colors ${
                    featured ? "bg-white text-[#171717] hover:bg-[#f0f0f0]" : "bg-accent-solid text-white hover:opacity-90"
                  }`}
                >
                  See full details
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Contact CTA (dark split) ──── */}
      <section className="relative bg-contrast overflow-hidden">
        <DottedWaveBackground />
        <div className="relative max-w-350 mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}
            className="relative h-72 lg:h-full min-h-100"
          >
            <Image
              src="/images/home/contact-cta.webp"
              alt="Talk to a digital marketing expert"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-transparent to-contrast lg:bg-linear-to-r" />
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="px-6 py-20 lg:pr-6 lg:pl-0">
            <Eyebrow tone="on-contrast" className="mb-5">Get in touch</Eyebrow>
            <h2 className="display-lg text-on-contrast mb-4">Let&apos;s grow your business online.</h2>
            <p className="text-on-contrast-faint text-[16px] leading-7 mb-8 max-w-md">
              Tell us about your business and goals. We respond to every inquiry within 24 hours with honest feedback on whether and how we can help.
            </p>
            <ul className="flex flex-col gap-3 mb-10">
              {trustPoints.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={15} className="text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-[14px] leading-6 text-on-contrast-faint">{item}</span>
                </li>
              ))}
            </ul>
            <CircleArrowLink href="/contact" label="Start a conversation" variant="button" tone="on-contrast" />
          </motion.div>
        </div>
      </section>

      {/* ──── FAQ ──── */}
      <section className="bg-surface py-24 px-6">
        <div className="max-w-195 mx-auto">
          <div className="mb-10">
            <Eyebrow className="mb-3">FAQ</Eyebrow>
            <h2 className="display-lg text-title">Digital marketing questions, answered.</h2>
          </div>
          <FAQAccordion items={homeFaqs} />
        </div>
      </section>

      {/* ──── Blog teaser ──── */}
      <section className="bg-card py-24 px-6">
        <div className="max-w-350 mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <Eyebrow className="mb-3">Blog and articles</Eyebrow>
              <h2 className="display-lg text-title">Digital marketing insights for growing businesses.</h2>
            </div>
            <CircleArrowLink href="/blog" label="View all posts" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
