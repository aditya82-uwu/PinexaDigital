import type { Metadata } from "next";
import { SITE, siteUrl } from "@/lib/site-config";
import HomeClient from "./HomeClient";
import { faqPageJsonLd } from "@/lib/faq-schema";
import { homeFaqs } from "@/lib/home-faq";

export const metadata: Metadata = {
  title: `Digital Marketing Agency: SEO, PPC and Social Media | ${SITE.brandName}`,
  description: SITE.description,
  alternates: { canonical: siteUrl() },
  robots: { index: true, follow: true },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(homeFaqs)) }}
      />
      <HomeClient />
    </>
  );
}
