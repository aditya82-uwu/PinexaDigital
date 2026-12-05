import type { Metadata } from "next";

export const SITE = {
  brandName: "PinexaDigital",
  rootDomain: "www.pinexadigital.com",
  /** Apex domain (no "www."), used for demo subdomains like roofing.pinexadigital.com */
  baseDomain: "pinexadigital.com",
  emailContact: "contact@pinexadigital.com",
  emailSales: "sales@pinexadigital.com",
  phone: "+91 78198 32001",
  tagline: "Digital marketing that turns searches into customers.",
  description:
    "Digital marketing agency for businesses worldwide: SEO, Google Ads, social media, content, email, web design and e-commerce growth.",
  /** Short label used in titles, alt text and structured data. */
  positioning: "Digital Marketing Agency",
  /** Markets we actively serve; used in structured data and copy. Not exclusive. */
  /** Official profiles. Used in the footer and Organization sameAs. */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pinexa-digital-064059420/" },
    { label: "Instagram", href: "https://www.instagram.com/pinexadigital/" },
    { label: "X", href: "https://x.com/pinexadigital" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597461231009" },
    { label: "Reddit", href: "https://www.reddit.com/user/PinexDigital/" },
  ],
  markets: ["United States", "United Kingdom", "Canada", "Australia", "United Arab Emirates", "India", "Europe"],
} as const;

export function siteUrl(path: string = "") {
  return `https://${SITE.rootDomain}${path}`;
}

/** Per-page metadata with a real openGraph/twitter override, so a shared link preview reflects the actual page instead of falling back to the root layout's homepage defaults. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = siteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE.brandName,
      images: [{ url: "/og", width: 1200, height: 630, alt: `${SITE.brandName} ${SITE.positioning}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og"],
    },
  };
}
