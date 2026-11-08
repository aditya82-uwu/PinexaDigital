import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industries, getIndustry } from "@/lib/industries-data";
import { pageMetadata } from "@/lib/site-config";
import IndustryPageTemplate from "@/components/ui/IndustryPageTemplate";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({ title: industry.metaTitle, description: industry.metaDescription, path: `/industries/${slug}` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return <IndustryPageTemplate industry={industry} />;
}
