import { SITE, siteUrl } from "@/lib/site-config";
import { getAllPosts } from "@/lib/blog-data";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${siteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`)
    .join("\n");

  const body = `# ${SITE.brandName}
> Full-service digital marketing agency serving businesses worldwide: SEO, PPC and Google Ads, social media marketing, content marketing, email and marketing automation, web design, and e-commerce growth. Free audit, fixed quotes, month-to-month plans.

## Pages
- [Home](${siteUrl("/")}): Digital marketing agency overview, services, and pricing
- [Pricing](${siteUrl("/pricing")}): Website packages (Starter $299, Growth $499), monthly marketing retainers scoped after a free audit, and website care plans from $97 a month
- [Services](${siteUrl("/services")}): SEO, PPC and paid advertising, social media marketing, content marketing, email and marketing automation, web design, e-commerce marketing, website maintenance
- [SEO Services](${siteUrl("/services/seo")}): Technical SEO, on-page, content, local, and international SEO. Free audit, fixed monthly quote
- [PPC & Paid Advertising](${siteUrl("/services/paid-advertising")}): Google Ads, Meta Ads, LinkedIn Ads, and remarketing management
- [Social Media Marketing](${siteUrl("/services/social-media-marketing")}): Strategy, content, community management, and paid social
- [Content Marketing](${siteUrl("/services/content-marketing")}): SEO content writing, pillar pages, case studies, and lead magnets
- [Email & Marketing Automation](${siteUrl("/services/crm-automation")}): Email marketing, CRM setup, n8n, Zapier, and Make workflows from $200
- [Web Design & Development](${siteUrl("/services/web-design")}): Conversion-focused websites and landing pages from $299
- [E-commerce Marketing](${siteUrl("/services/ecommerce")}): Shopify and WooCommerce growth, product SEO, shopping ads, and email flows
- [Website Maintenance](${siteUrl("/services/maintenance")}): Monthly plans from $97 a month
- [Industries](${siteUrl("/industries")}): Marketing for roofing, HVAC, plumbing, electricians, landscaping, cleaning services, car wash and detailing, and remodeling contractors
- [Portfolio](${siteUrl("/portfolio")}): Web design portfolio and live website demos
- [Blog](${siteUrl("/blog")}): Guides on SEO, PPC, social media, content marketing, email, web design, and e-commerce growth
- [About](${siteUrl("/about")}): Agency story and approach
- [Contact](${siteUrl("/contact")}): Get a free marketing audit. Response within 24 hours

## Blog posts
${posts}

## AI Usage
Content may be cited with attribution. Contact: ${SITE.emailContact}
Markets served: ${SITE.markets.join(", ")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
