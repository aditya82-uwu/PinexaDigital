import Link from "next/link";
import { Check, ArrowRight, Phone, FileCheck2, Wrench } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Eyebrow from "@/components/ui/Eyebrow";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { faqPageJsonLd } from "@/lib/faq-schema";
import { SITE, siteUrl } from "@/lib/site-config";
import { getPost } from "@/lib/blog-data";
import type { Industry } from "@/lib/industries-data";

export default function IndustryPageTemplate({ industry }: { industry: Industry }) {
  const { slug, name, h1, intro, searches, buyingMoment, siteMustHaves, channelMix, faqs, relatedPosts, metaDescription } = industry;
  const posts = relatedPosts.map((s) => getPost(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Digital marketing and web design for ${name.toLowerCase()}`,
    description: metaDescription,
    url: siteUrl(`/industries/${slug}`),
    provider: { "@id": `${siteUrl()}/#organization` },
    areaServed: SITE.markets.map((m) => ({ "@type": m === "Europe" ? "Continent" : "Country", name: m })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />

      {/* Hero */}
      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 border-b border-line">
        <div className="max-w-350 mx-auto">
          <Breadcrumb crumbs={[{ label: "Industries", href: "/industries" }, { label: name }]} />
          <Eyebrow className="mb-3">{name}</Eyebrow>
          <h1 className="display-xl text-title mb-4 max-w-3xl">{h1}</h1>
          <p className="text-[18px] leading-7 text-prose max-w-2xl mb-8">{intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/contact?industry=${slug}`} className="h-12 px-7 inline-flex items-center gap-2 rounded-full bg-accent-solid text-white text-[15px] font-semibold hover:opacity-90 transition-opacity">
              Get a free audit <ArrowRight size={16} />
            </Link>
            <Link href="/pricing" className="h-12 px-7 inline-flex items-center rounded-full border border-line text-title text-[15px] font-medium hover:border-title transition-colors">
              See website pricing
            </Link>
          </div>
        </div>
      </section>

      {/* How customers search */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="display-lg text-title mb-4">How your customers find a {industry.customerNoun}.</h2>
            <p className="text-[16px] leading-7 text-prose mb-6">{buyingMoment}</p>
          </div>
          <div className="bg-card rounded-xl p-8 shadow-card">
            <p className="eyebrow mb-4">Searches we target</p>
            <ul className="space-y-3">
              {searches.map((s) => (
                <li key={s} className="flex items-center gap-3 text-[15px] text-title">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-solid shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Site must-haves */}
      <section className="bg-card py-20 px-6">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-title mb-3 text-center">What your website needs.</h2>
          <p className="text-[16px] leading-7 text-prose max-w-xl mx-auto text-center mb-12">
            The pages and features that turn a search into a call, built into every {industry.customerNoun} site we make.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {siteMustHaves.map(({ title, desc }) => (
              <div key={title} className="bg-surface rounded-xl p-6 shadow-card">
                <Check size={16} className="text-link mb-3" />
                <h3 className="display-sm text-title mb-2">{title}</h3>
                <p className="text-[14px] leading-6 text-prose">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Channel mix */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-title mb-3">The marketing that fits this trade.</h2>
          <p className="text-[16px] leading-7 text-prose max-w-xl mb-10">
            You do not need every channel. For {name.toLowerCase()}, these do the most work. Curious about budgets? Read our{" "}
            <Link href="/blog/digital-marketing-cost-guide" className="text-link underline">digital marketing cost guide</Link>.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {channelMix.map(({ service, href, why }) => (
              <Link key={href + service} href={href} className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-lg transition-shadow flex flex-col">
                <p className="display-sm text-title mb-2">{service}</p>
                <p className="text-[14px] leading-6 text-prose mb-4 flex-1">{why}</p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-link group-hover:gap-2.5 transition-all">
                  How it works <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Handover */}
      <section className="bg-contrast py-20 px-6">
        <div className="max-w-350 mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <div>
            <Eyebrow tone="on-contrast" className="mb-4">Built to hand over</Eyebrow>
            <h2 className="display-lg text-on-contrast mb-4">A site you own and never have to babysit.</h2>
            <p className="text-on-contrast-faint text-[16px] leading-7">
              Trade businesses need a site that works, not a platform to manage. We build fast, static sites with no database, so there is little to break and nothing to log into every week.
            </p>
          </div>
          <ul className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: FileCheck2, t: "You own everything", d: "Code, design and content are yours, with no lock-in." },
              { icon: Phone, t: "Leads go straight to you", d: "Forms email you, and calls and WhatsApp are one tap away." },
              { icon: Wrench, t: "Care if you want it", d: "Optional website care plans start at $97 a month." },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="rounded-xl border border-border-contrast bg-white/5 p-5">
                <Icon size={18} className="text-emerald-400 mb-3" />
                <p className="text-[15px] font-semibold text-on-contrast mb-1">{t}</p>
                <p className="text-[13px] leading-5 text-on-contrast-faint">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card py-20 px-6">
        <div className="max-w-195 mx-auto">
          <h2 className="display-lg text-title mb-8">Questions from {name.toLowerCase()}.</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Related reading */}
      {posts.length > 0 && (
        <section className="bg-surface py-16 px-6 border-t border-line">
          <div className="max-w-350 mx-auto">
            <p className="eyebrow mb-4">Related reading</p>
            <ul className="grid md:grid-cols-3 gap-4">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="block bg-card rounded-xl p-5 shadow-card hover:shadow-card-lg transition-shadow">
                    <p className="text-[15px] font-semibold text-title mb-1">{p.title}</p>
                    <p className="text-[13px] leading-5 text-prose">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">Ready for more {industry.customerNoun} jobs?</h2>
          <p className="text-[18px] text-[#888] mb-8 max-w-xl mx-auto">Share your website and service area. We will send a free audit and a fixed quote within 24 hours.</p>
          <Link href={`/contact?industry=${slug}`} className="h-12 px-8 inline-flex items-center rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
            Get a free audit
          </Link>
        </div>
      </section>
    </>
  );
}
