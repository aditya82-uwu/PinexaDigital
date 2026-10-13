import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Eyebrow from "@/components/ui/Eyebrow";
import DoodleArrow from "@/components/ui/DoodleArrow";
import FAQAccordion from "@/components/ui/FAQAccordion";
import ServicesSidebarNav from "@/components/ui/ServicesSidebarNav";
import { serviceIcon } from "@/components/ui/ServiceIcon";
import { faqPageJsonLd } from "@/lib/faq-schema";
import { SITE, siteUrl, pageMetadata } from "@/lib/site-config";
import type { Service } from "@/lib/services-data";

export function serviceMetadata(service: Service) {
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: service.href,
  });
}

function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.navTitle,
    serviceType: service.serviceType,
    description: service.metaDescription,
    url: siteUrl(service.href),
    provider: { "@id": `${siteUrl()}/#organization` },
    areaServed: SITE.markets.map((name) => ({ "@type": name === "Europe" ? "Continent" : "Country", name })),
  };
}

export default function ServicePageTemplate({ service }: { service: Service }) {
  const {
    href, navTitle, eyebrow, h1, intro, overview, tags, ctaLabel, deliverablesHeading, deliverablesLead,
    deliverables, whoForLead, whoFor, expectHeading, expect, faqs, finalCtaHeading, finalCtaText, image, icon,
  } = service;
  const Icon = serviceIcon(icon);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />

      {/* Hero */}
      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 border-b border-line">
        <div className="max-w-350 mx-auto">
          <Breadcrumb crumbs={[{ label: "Services", href: "/services" }, { label: navTitle }]} />
          <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
          <h1 className="display-xl text-title mb-4 max-w-2xl">{h1}</h1>
          <p className="text-[18px] leading-7 text-prose max-w-xl mb-5">{intro}</p>
          <div className="grid lg:grid-cols-2 gap-10 items-start mb-8">
            <DoodleArrow className="w-20 h-24 text-faint" />
            <div>
              <p className="text-[16px] leading-7 text-prose mb-6">{overview}</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {tags.map((tag) => (
                  <span key={tag} className="text-[14px] font-medium text-title">+ {tag}</span>
                ))}
              </div>
            </div>
          </div>
          <Link href="/contact" className="h-12 px-7 inline-flex items-center rounded-full bg-accent-solid text-white text-[15px] font-semibold hover:opacity-90 transition-opacity">
            {ctaLabel}
          </Link>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-title mb-4 text-center">{deliverablesHeading}</h2>
          <p className="text-[16px] leading-7 text-prose max-w-xl mx-auto text-center mb-12">{deliverablesLead}</p>
          <div className="grid md:grid-cols-3 gap-4">
            {deliverables.map(({ title, desc }) => (
              <div key={title} className="bg-card rounded-xl p-6 shadow-card">
                <div className="w-8 h-8 rounded-lg bg-accent-solid/10 flex items-center justify-center mb-4">
                  <Icon size={15} className="text-accent-solid" />
                </div>
                <h3 className="display-sm text-title mb-2">{title}</h3>
                <p className="text-[14px] leading-6 text-prose">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="bg-card py-20 px-6">
        <div className="max-w-350 mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="display-lg text-title mb-5">Who this is for.</h2>
            <p className="text-[16px] leading-7 text-prose mb-6">{whoForLead}</p>
            <ul className="space-y-3">
              {whoFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={14} className="text-link mt-0.5 shrink-0" />
                  <span className="text-[14px] leading-6 text-prose">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface rounded-xl p-8 shadow-card">
            <h3 className="display-md text-title mb-4">{expectHeading}</h3>
            <div className="space-y-4 text-[14px] leading-6 text-prose">
              {expect.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + sidebar */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            {image && (
              <div className="rounded-3xl overflow-hidden mb-16">
                <Image src={image.src} alt={image.alt} width={1400} height={1000} className="w-full object-cover" />
              </div>
            )}
            <h2 className="display-lg text-title mb-8">Frequently asked questions.</h2>
            <FAQAccordion items={faqs} />
          </div>

          <div className="lg:sticky lg:top-24 flex flex-col gap-8">
            <ServicesSidebarNav currentHref={href} />
            <div className="bg-invert rounded-xl p-8 shadow-card-lg">
              <h3 className="display-sm text-on-invert mb-3">Not sure where to start?</h3>
              <p className="text-[14px] leading-6 text-[#888] mb-6">
                Tell us your goals and we will recommend the channels that fit, with a fixed quote and no hourly billing.
              </p>
              <Link href="/contact" className="h-12 w-full flex items-center justify-center rounded-full bg-white text-[#171717] text-[15px] font-medium hover:bg-[#f0f0f0] transition-colors">
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">{finalCtaHeading}</h2>
          <p className="text-[18px] text-[#888] mb-8 max-w-xl mx-auto">{finalCtaText}</p>
          <Link href="/contact" className="h-12 px-8 inline-flex items-center rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
            {ctaLabel}
          </Link>
        </div>
      </section>
    </>
  );
}
