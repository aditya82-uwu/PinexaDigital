import type { FAQItem } from "@/lib/faq-schema";

export type ServiceIcon =
  | "search"
  | "megaphone"
  | "share"
  | "pen"
  | "mail"
  | "code"
  | "cart"
  | "shield";

export interface Service {
  slug: string;
  href: string;
  /** Short name used in nav, sidebar, marquee and select inputs. */
  navTitle: string;
  icon: ServiceIcon;
  gradient: string;
  /** Card copy for the /services overview. */
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  includes: string[];
  /** Page-level SEO. `metaTitle` gets "| PinexaDigital" appended by the root template. */
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  eyebrow: string;
  h1: string;
  intro: string;
  overview: string;
  ctaLabel: string;
  deliverablesHeading: string;
  deliverablesLead: string;
  deliverables: { title: string; desc: string }[];
  whoForLead: string;
  whoFor: string[];
  expectHeading: string;
  expect: string[];
  faqs: FAQItem[];
  finalCtaHeading: string;
  finalCtaText: string;
  /** Optional hero/body image path, if one exists for this service. */
  image?: { src: string; alt: string };
}

export const services: Service[] = [
  {
    slug: "seo",
    href: "/services/seo",
    navTitle: "SEO Services",
    icon: "search",
    gradient: "from-indigo-500 to-sky-500",
    shortDesc:
      "Technical SEO, on-page optimization, content, link building and local SEO that grow organic traffic and leads.",
    fullDesc:
      "Organic search is the highest-intent traffic a business can earn, and it keeps paying after the work is done. We run SEO end to end: technical audits and fixes, keyword research, on-page optimization, content, link building, local SEO and Google Business Profile management, and international SEO for brands selling across borders. Every engagement starts with a free audit of your site and your competitors, followed by a fixed monthly quote scoped to your goals. You get a monthly report showing what was done and how it moved rankings, traffic and inquiries.",
    tags: ["Technical SEO", "On-Page SEO", "Local SEO", "International SEO"],
    includes: [
      "Free technical and competitive SEO audit",
      "Keyword research mapped to buyer intent",
      "On-page optimization across every key page",
      "Local SEO and Google Business Profile",
      "Link building and digital PR",
      "Monthly ranking, traffic and lead reporting",
    ],
    metaTitle: "SEO Services and SEO Agency for Higher Rankings",
    metaDescription:
      "Rank higher on Google with an SEO agency that delivers: technical, local and international SEO, content and link building. Free audit, fixed quote.",
    serviceType: "Search Engine Optimization",
    eyebrow: "SEO Services",
    h1: "SEO services built to rank pages that sell.",
    intro:
      "Search engine optimization (SEO) with a point of view: we go after the keywords that bring buyers, not the ones that flatter a report. Technical fixes first, then pages, content and links, with local search when it matters.",
    overview:
      "Every SEO engagement starts with a free audit of your site and your market. From there we scope a plan around your goals, whether that is local visibility, national organic traffic, international growth, or all three, and follow up with a fixed monthly quote before any work begins.",
    ctaLabel: "Get a free SEO audit",
    deliverablesHeading: "What our SEO service includes.",
    deliverablesLead:
      "From a clean technical foundation to ongoing content and authority, scoped to what your site actually needs.",
    deliverables: [
      {
        title: "Technical SEO audit and fixes.",
        desc: "Crawlability, indexation, site speed, Core Web Vitals and structured data. The technical issues that quietly cap how well a site can rank, found and fixed.",
      },
      {
        title: "On-page SEO.",
        desc: "Title tags, meta descriptions, headings, internal links and page copy aligned to what your customers actually type into Google.",
      },
      {
        title: "Keyword research and content strategy.",
        desc: "We find the keywords with real commercial intent for your market, then plan the service pages, guides and comparison pages that win them.",
      },
      {
        title: "Local and international SEO.",
        desc: "Google Business Profile optimization, citations and location pages for map pack visibility, plus hreflang and market-specific pages for brands selling in several countries.",
      },
      {
        title: "Link building and digital PR.",
        desc: "Earned links from relevant, credible sites that build the authority Google rewards. No link farms, no paid directories, no shortcuts that get penalized.",
      },
      {
        title: "AI search visibility and reporting.",
        desc: "Structure and citations that help you appear in Google AI Overviews, ChatGPT and Perplexity, plus a monthly report covering rankings, traffic, leads and completed work.",
      },
    ],
    whoForLead:
      "Our SEO service is built for businesses that want organic search to generate leads and sales, not just a traffic chart.",
    whoFor: [
      "Businesses with a website that is not showing up for the terms that matter",
      "Local and multi-location businesses that depend on map pack visibility",
      "E-commerce and SaaS brands ready to invest in organic growth instead of paying for every click",
      "Companies that tried SEO before and got vague reports with no real results",
      "Anyone launching or redesigning a site who wants SEO built in from day one",
    ],
    expectHeading: "What to expect.",
    expect: [
      "We start with a free audit covering technical health, on-page SEO, content gaps and how you compare with the competitors ranking above you.",
      "From there we scope a monthly plan and follow up with a fixed quote before any work begins. No hourly billing and no surprises.",
      "Every engagement is month to month, with a monthly report showing exactly what was done and how it moved rankings and traffic.",
    ],
    faqs: [
      {
        q: "What does an SEO agency do?",
        a: "An SEO agency audits your website, finds the keywords your customers search, fixes technical problems, improves your pages and content, builds links from credible sites, and reports on rankings, traffic and leads. At PinexaDigital all of that is handled in one monthly engagement.",
      },
      {
        q: "How much do SEO services cost?",
        a: "SEO is not one size fits all, so we do not sell fixed packages. After a free audit of your site and competitors, we scope a monthly plan around your goals and send a fixed quote, so you know exactly what you are paying for and why.",
      },
      {
        q: "How long does SEO take to work?",
        a: "SEO compounds over time. Most businesses see meaningful movement in rankings and traffic within 3 to 6 months, with results building from there. Anyone promising page one rankings in a few weeks is not doing real SEO.",
      },
      {
        q: "Do you offer local SEO and international SEO?",
        a: "Yes. We optimize Google Business Profiles and local pages for map pack visibility, and we handle hreflang, market-specific content and technical setup for brands targeting several countries or languages.",
      },
      {
        q: "Do you handle technical SEO and content together?",
        a: "Yes. Technical fixes, on-page optimization, content and link building sit under one engagement, so nothing falls through the gap between specialists.",
      },
      {
        q: "Will I get regular SEO reports?",
        a: "Every client gets a monthly report covering rankings, organic traffic, leads and the work completed that month, written in plain language.",
      },
    ],
    finalCtaHeading: "Ready to rank higher?",
    finalCtaText:
      "Tell us about your site and goals, and we will follow up with a free SEO audit and a fixed monthly quote.",
  },
  {
    slug: "paid-advertising",
    href: "/services/paid-advertising",
    navTitle: "PPC & Google Ads Management",
    icon: "megaphone",
    gradient: "from-rose-500 to-orange-500",
    shortDesc:
      "Google Ads, Meta Ads, LinkedIn Ads and remarketing campaigns built to generate qualified leads and sales at a profitable cost.",
    fullDesc:
      "Paid advertising is the fastest way to put your offer in front of buyers who are ready to act. We plan, launch and manage PPC campaigns across Google Ads, Meta (Facebook ads and Instagram ads), LinkedIn, YouTube and remarketing networks, with a focus on return on ad spend. We start with tracking, because a campaign you cannot measure is a budget you cannot defend, then build campaigns around cost per lead and return on ad spend rather than clicks. Ad spend is paid directly to the platforms from your own accounts, and you always own your data.",
    tags: ["Google Ads", "Meta Ads", "LinkedIn Ads", "Remarketing"],
    includes: [
      "Account audit and conversion tracking setup",
      "Google Ads search, Shopping and Performance Max",
      "Facebook and Instagram ad campaigns",
      "LinkedIn Ads for B2B lead generation",
      "Landing pages and A/B testing",
      "Weekly optimization and monthly reporting",
    ],
    metaTitle: "PPC Management and Google Ads Agency",
    metaDescription:
      "PPC management and paid advertising by a digital marketing agency: Google Ads, Facebook ads, Instagram, LinkedIn and remarketing built for leads and ROAS.",
    serviceType: "Pay-Per-Click Advertising Management",
    eyebrow: "PPC Management & Paid Advertising",
    h1: "PPC management where every dollar has to earn its place.",
    intro:
      "We manage Google Ads, Meta Ads, LinkedIn Ads and remarketing for a flat monthly fee, never a cut of your ad spend. That means we have no reason to tell you to spend more than the numbers support.",
    overview:
      "Every paid campaign starts with a conversion tracking audit and a clear target cost per lead or return on ad spend. We launch lean, test creative and audiences quickly, cut what does not work, and scale what does. You keep ownership of every ad account.",
    ctaLabel: "Get a free ads audit",
    deliverablesHeading: "What our paid advertising service includes.",
    deliverablesLead:
      "Campaign strategy, build, management and reporting handled by one team, so budget goes into results instead of overhead.",
    deliverables: [
      {
        title: "Google Ads management.",
        desc: "Search, Shopping, Performance Max, display and YouTube campaigns built around high-intent keywords, tight match types and negative keyword control.",
      },
      {
        title: "Facebook and Instagram ads.",
        desc: "Meta campaigns for lead generation, e-commerce sales and local offers, with creative testing and audience layering that find buyers without wasting reach.",
      },
      {
        title: "LinkedIn Ads for B2B.",
        desc: "Account-based and job-title targeting, lead gen forms and thought-leadership ads for companies with longer sales cycles.",
      },
      {
        title: "Conversion tracking and attribution.",
        desc: "GA4, Google Tag Manager, Meta pixel and server-side events set up correctly, so you can see which campaigns produce leads and revenue.",
      },
      {
        title: "Landing pages and conversion optimization.",
        desc: "Dedicated landing pages and A/B tests that lift conversion rate, which lowers cost per lead without raising your budget.",
      },
      {
        title: "Remarketing and reporting.",
        desc: "Remarketing sequences that bring warm visitors back, plus a clear monthly report on spend, leads, cost per lead and return on ad spend.",
      },
    ],
    whoForLead:
      "Paid advertising works best for businesses with a clear offer and the capacity to follow up on the leads it creates.",
    whoFor: [
      "Businesses that need leads or sales now while SEO builds in the background",
      "E-commerce brands scaling with Google Shopping and Meta catalog ads",
      "B2B companies targeting decision makers on LinkedIn and Google",
      "Local service businesses running call and form campaigns",
      "Teams burning budget on ads with no clear tracking or return",
    ],
    expectHeading: "What to expect.",
    expect: [
      "We audit your accounts and tracking first, then agree a target cost per lead or return on ad spend before launching anything.",
      "Campaigns go live within the first two weeks and are optimized weekly. Month one is about learning fast, not judging final results.",
      "You pay the platforms directly. Our management fee is quoted separately and fixed, so there are no percentage-of-spend surprises.",
    ],
    faqs: [
      {
        q: "How much does PPC management cost?",
        a: "We charge a fixed monthly management fee scoped to the number of platforms and campaigns, plus your ad spend, which you pay directly to Google, Meta or LinkedIn. We send a fixed quote after a free audit of your goals and current accounts.",
      },
      {
        q: "How much do Facebook ads cost?",
        a: "Facebook and Instagram ads are auction-based, so cost depends on your audience, offer and creative. Many businesses start with a modest daily budget to learn what works, then scale. We model expected cost per lead before launch and manage Meta campaigns for a fixed monthly fee, with ad spend paid directly to Meta.",
      },
      {
        q: "How much should I spend on Google Ads?",
        a: "It depends on your market and your target cost per lead. We model the budget before launch, based on keyword costs and your conversion rate, so you know what to expect before you commit.",
      },
      {
        q: "Is Google Ads or Facebook Ads better for my business?",
        a: "Google Ads captures people already searching for what you sell, so it suits high-intent leads. Meta Ads creates demand and works well for visual products and local offers. Many businesses run both. We recommend based on your offer and budget.",
      },
      {
        q: "How quickly will I see results from paid ads?",
        a: "Traffic starts the day campaigns go live. Expect two to three months of testing and tuning to reach a stable cost per lead, because platforms need data to optimize.",
      },
      {
        q: "Do I own my ad accounts?",
        a: "Yes. Campaigns run in ad accounts you own, and we are given access as managers. If you ever leave, your accounts, audiences and data stay with you.",
      },
    ],
    finalCtaHeading: "Ready to get more leads from paid ads?",
    finalCtaText:
      "Share your goals and current ad spend, and we will send back a free audit and a fixed management quote.",
  },
  {
    slug: "social-media-marketing",
    href: "/services/social-media-marketing",
    navTitle: "Social Media Marketing",
    icon: "share",
    gradient: "from-fuchsia-500 to-pink-500",
    shortDesc:
      "Strategy, content, community management and paid social across Instagram, Facebook, LinkedIn, TikTok and YouTube.",
    fullDesc:
      "Social media marketing builds the audience and trust that make every other channel work better. We plan a content strategy around your buyers, create the posts, short videos and carousels that earn attention, manage your community and track what turns followers into inquiries. We work across Instagram, Facebook, LinkedIn, TikTok, YouTube and X, and we choose platforms based on where your customers actually spend time, not on what is trending.",
    tags: ["Instagram", "LinkedIn", "Facebook", "TikTok"],
    includes: [
      "Social media strategy and content calendar",
      "Post, carousel and short-video creation",
      "Community management and replies",
      "Paid social campaigns",
      "Influencer and creator partnerships",
      "Monthly analytics and growth reporting",
    ],
    metaTitle: "Social Media Marketing and Management Services",
    metaDescription:
      "Social media marketing and management for brands worldwide: strategy, content, community and paid social on Instagram, Facebook, LinkedIn and TikTok.",
    serviceType: "Social Media Marketing",
    eyebrow: "Social Media Marketing",
    h1: "Social media marketing that sells, not just posts.",
    intro:
      "We pick the two platforms your buyers actually use, make content worth stopping for, and track which posts bring people to your site. Followers are a side effect. Inquiries are the goal.",
    overview:
      "We begin with a short audit of your current channels, your competitors and your audience, then agree which platforms to focus on and which results matter, whether that is reach, leads, bookings or sales. Content is planned a month ahead and approved by you before it goes live.",
    ctaLabel: "Get a free social media audit",
    deliverablesHeading: "What our social media service includes.",
    deliverablesLead:
      "Everything needed to show up consistently and turn attention into business, without you running it yourself.",
    deliverables: [
      {
        title: "Social media strategy.",
        desc: "Platform selection, audience research, content pillars and a posting plan tied to a business goal, not to follower counts alone.",
      },
      {
        title: "Content creation.",
        desc: "Branded posts, carousels, reels, short-form video and stories designed to stop the scroll and say something useful.",
      },
      {
        title: "Community management.",
        desc: "Timely replies to comments and messages, social listening and reputation care, so every interaction supports the brand.",
      },
      {
        title: "Paid social advertising.",
        desc: "Boosted posts and structured ad campaigns on Meta, LinkedIn, TikTok and YouTube, built to reach new audiences and retarget warm ones.",
      },
      {
        title: "Influencer and creator marketing.",
        desc: "Creator sourcing, outreach and campaign management, so you get authentic reach without guesswork.",
      },
      {
        title: "Analytics and reporting.",
        desc: "Monthly reports on reach, engagement, clicks, leads and what to do next, in plain language with no vanity metric padding.",
      },
    ],
    whoForLead:
      "Social media marketing suits businesses that want a consistent brand presence and a steady stream of warm inquiries.",
    whoFor: [
      "Brands that want to grow an audience on Instagram, LinkedIn, Facebook or TikTok",
      "Service businesses that win work through trust and visibility",
      "E-commerce stores that need social proof and traffic from social",
      "B2B companies building authority with decision makers",
      "Teams without the time or in-house skills to post consistently",
    ],
    expectHeading: "What to expect.",
    expect: [
      "A kickoff call, a quick audit of your channels and a content plan for the first month, delivered within the first week.",
      "A content calendar you approve before anything is published, so nothing goes live that you have not seen.",
      "A monthly report and a short review call to decide what to double down on and what to drop.",
    ],
    faqs: [
      {
        q: "How much do social media marketing services cost?",
        a: "Pricing depends on the number of platforms, posting frequency and whether paid social is included. We send a fixed monthly quote after a free audit, with no hourly billing.",
      },
      {
        q: "What does social media management include?",
        a: "Social media management covers planning, creating and scheduling content, replying to comments and messages, monitoring your brand, and reporting on results. We handle all of it, and you approve the content calendar each month.",
      },
      {
        q: "Which social media platforms should my business be on?",
        a: "The ones where your buyers already spend time. B2B companies usually do best on LinkedIn, visual and consumer brands on Instagram and TikTok, and local businesses on Facebook and Instagram. We recommend after researching your audience.",
      },
      {
        q: "How long does social media marketing take to work?",
        a: "Engagement often improves within the first 4 to 8 weeks. Meaningful audience growth and steady inquiries usually take 3 to 6 months of consistent posting.",
      },
      {
        q: "Do you create the content as well as manage the accounts?",
        a: "Yes. We write, design and edit the posts and short videos, schedule them and manage replies. You approve the calendar each month.",
      },
      {
        q: "Can you run paid social ads alongside organic posting?",
        a: "Yes. Organic and paid work best together, and we manage both so messaging, creative and reporting stay consistent.",
      },
    ],
    finalCtaHeading: "Ready to grow on social media?",
    finalCtaText:
      "Tell us about your brand and goals, and we will send a free social audit and a fixed monthly quote.",
  },
  {
    slug: "content-marketing",
    href: "/services/content-marketing",
    navTitle: "Content Marketing",
    icon: "pen",
    gradient: "from-amber-500 to-yellow-500",
    shortDesc:
      "Search-led blog content, landing pages, guides and lead magnets that attract the right buyers and move them to enquire.",
    fullDesc:
      "Content marketing is how a business earns attention instead of renting it. We build a content engine around the questions your buyers search, then publish articles, pillar pages, case studies and lead magnets that rank, get cited by AI search tools and convert. Every piece is written to a brief with a target keyword, a clear reader and a next step, and every piece is edited for accuracy. We write for people first, which is also what Google rewards.",
    tags: ["Blog Writing", "Pillar Pages", "Lead Magnets", "Copywriting"],
    includes: [
      "Content strategy and editorial calendar",
      "SEO blog posts and pillar pages",
      "Website and landing page copywriting",
      "Case studies and lead magnets",
      "Content refreshes and repurposing",
      "Performance reporting by page and topic",
    ],
    metaTitle: "Content Marketing Services and SEO Content Writing",
    metaDescription:
      "Content marketing services that rank and convert: content strategy, SEO content writing, pillar pages, case studies and lead magnets for businesses worldwide.",
    serviceType: "Content Marketing",
    eyebrow: "Content Marketing",
    h1: "Content marketing written to rank, and to be quoted.",
    intro:
      "We write for the questions your buyers type into Google and ask AI assistants, with real examples and edited facts. No filler posts to hit a quota.",
    overview:
      "We start with keyword and competitor research to find the topics your buyers search and your competitors have missed. Then we build an editorial plan, write to a detailed brief, and measure each page on traffic, rankings and leads, so the plan improves every month.",
    ctaLabel: "Get a free content plan",
    deliverablesHeading: "What our content marketing service includes.",
    deliverablesLead:
      "A repeatable system for producing content that earns traffic, authority and inquiries.",
    deliverables: [
      {
        title: "Content strategy and keyword research.",
        desc: "Topic clusters built from real search demand and buyer intent, mapped to your services and sales funnel.",
      },
      {
        title: "SEO blog writing.",
        desc: "In-depth articles written to a brief, edited for accuracy and structured for featured snippets, People Also Ask and AI answers.",
      },
      {
        title: "Website and landing page copy.",
        desc: "Service pages, landing pages and product descriptions written to rank and to persuade, with clear calls to action.",
      },
      {
        title: "Case studies and lead magnets.",
        desc: "Guides, checklists and case studies that capture contact details and prove you can deliver.",
      },
      {
        title: "Content refreshes.",
        desc: "Updating older posts that have slipped, so you recover rankings and traffic faster than publishing new pages alone.",
      },
      {
        title: "Distribution and reporting.",
        desc: "Repurposing for email and social, plus reporting that shows which topics drive rankings, traffic and leads.",
      },
    ],
    whoForLead:
      "Content marketing pays off for businesses whose buyers research before they buy and who can commit to publishing consistently.",
    whoFor: [
      "B2B and SaaS companies with long, research-heavy sales cycles",
      "Service businesses that want to be the trusted expert in their field",
      "E-commerce brands building category and buying-guide traffic",
      "Companies with a blog that has stalled or never gained traction",
      "Teams that need reliable writers who understand SEO",
    ],
    expectHeading: "What to expect.",
    expect: [
      "A keyword and competitor review, followed by a three month editorial plan you can approve.",
      "Drafts delivered to a set schedule, with revision rounds included and publishing handled if you want it.",
      "Monthly reporting on each piece, with a plan to refresh or expand the pages performing best.",
    ],
    faqs: [
      {
        q: "How much does content marketing cost?",
        a: "Cost depends on how many pieces you need each month and how deep they go. After a free review of your site and market, we send a fixed monthly quote with the exact number of deliverables.",
      },
      {
        q: "How long does content marketing take to show results?",
        a: "Most sites see early ranking movement in 3 to 4 months and meaningful traffic and leads in 6 to 12 months. It is slower than ads, but each page keeps earning without extra spend.",
      },
      {
        q: "Do you use AI to write the content?",
        a: "We use AI tools for research and outlining. Every article is written, fact-checked and edited by people, because search engines and readers reward original, accurate and experienced writing.",
      },
      {
        q: "Can you write in my industry and in my voice?",
        a: "Yes. We start with a brand voice guide and interview your team where needed, so articles reflect real expertise and sound like your business.",
      },
      {
        q: "What is the difference between content marketing and SEO?",
        a: "SEO is the wider discipline of earning rankings, including technical and link work. Content marketing is the creative engine within it that gives search engines and readers something worth finding. They work best together.",
      },
    ],
    finalCtaHeading: "Ready to build a content engine?",
    finalCtaText:
      "Tell us about your audience and goals, and we will return a free content plan and a fixed monthly quote.",
  },
  {
    slug: "crm-automation",
    href: "/services/crm-automation",
    navTitle: "Email & Marketing Automation",
    icon: "mail",
    gradient: "from-violet-500 to-purple-500",
    shortDesc:
      "Email marketing, CRM setup and workflow automation with n8n, Zapier and Make so every lead is followed up and nurtured.",
    fullDesc:
      "Most businesses lose leads to slow follow-up and disconnected tools: a form submission that sits unread, a spreadsheet that is a day out of date, a nurture email that never gets sent. We build the email and automation layer that fixes this. That means email marketing campaigns and flows, CRM setup and pipeline configuration, lead routing, SMS and WhatsApp follow-ups, and integrations between the tools you already use, built with n8n, Zapier and Make. Simple single-workflow automations start at $200 to $300. Larger multi-system builds are scoped with you first and quoted at a fixed price.",
    tags: ["Email Marketing", "CRM Setup", "n8n", "Zapier"],
    includes: [
      "Email campaigns, welcome series and nurture flows",
      "CRM setup and pipeline configuration",
      "Lead routing and instant follow-up",
      "SMS and WhatsApp automation",
      "Integrations across your marketing and sales stack",
      "Workflow monitoring and error alerts",
    ],
    metaTitle: "CRM Automation Services and CRM Setup",
    metaDescription:
      "CRM automation services and CRM setup with n8n, Zapier and Make, plus email marketing automation. Follow up every lead instantly. Simple builds from $200.",
    serviceType: "Email Marketing and Marketing Automation",
    eyebrow: "Email & Marketing Automation",
    h1: "CRM automation and email that replies before your competitor does.",
    intro:
      "Most leads go to whoever answers first. We build the instant reply, the follow-up sequence and the CRM routing so that is you, even at 2 a.m.",
    overview:
      "We map how a lead currently moves through your business, find where it stalls, and automate those steps first. Most clients see value from one or two workflows within weeks, then add more as the results come in.",
    ctaLabel: "Plan my automation",
    deliverablesHeading: "What our email and automation service includes.",
    deliverablesLead:
      "Campaigns and workflows that run in the background while your team focuses on selling and delivering.",
    deliverables: [
      {
        title: "Email marketing campaigns.",
        desc: "Newsletters, promotional campaigns and lifecycle emails designed, written and sent from Klaviyo, Mailchimp, HubSpot, ActiveCampaign or the platform you already use.",
      },
      {
        title: "Welcome and nurture flows.",
        desc: "Automated sequences that turn new subscribers and leads into customers, including abandoned cart and win-back flows for online stores.",
      },
      {
        title: "CRM setup and lead routing.",
        desc: "Pipelines, fields and rules configured in HubSpot, Zoho, Pipedrive, Salesforce or GoHighLevel, with leads assigned and followed up instantly.",
      },
      {
        title: "SMS and WhatsApp follow-up.",
        desc: "Text and WhatsApp messages triggered by form fills, missed calls and bookings, within the consent rules for your region.",
      },
      {
        title: "Tool integrations.",
        desc: "n8n, Zapier and Make workflows that connect forms, CRMs, calendars, invoicing and ad platforms, so data moves without copy and paste.",
      },
      {
        title: "Monitoring and reporting.",
        desc: "Alerts when a workflow fails and reporting on open rates, replies, speed to lead and revenue from email.",
      },
    ],
    whoForLead:
      "Automation pays off fastest for businesses with steady lead flow and a team that is too busy to follow up consistently.",
    whoFor: [
      "Businesses with leads arriving from several sources and no fast follow-up",
      "E-commerce stores that want more revenue from email and SMS",
      "Sales teams doing manual data entry between tools",
      "Service businesses that rely on bookings, reminders and reviews",
      "Companies planning a CRM move or a first CRM setup",
    ],
    expectHeading: "What to expect.",
    expect: [
      "A discovery call to map your lead journey and the tools involved, then a written scope.",
      "A fixed quote before building starts. Simple single workflows begin at $200 to $300, and multi-system projects are quoted individually.",
      "Testing on real data, documentation of every workflow and a handover so you are never locked in.",
    ],
    faqs: [
      {
        q: "What are CRM setup services?",
        a: "CRM setup services configure your CRM to match how you sell: pipeline stages, fields, lead sources, user permissions and the first automations. We set up HubSpot, Zoho, Pipedrive, Salesforce and GoHighLevel, connect your forms and ad leads, and train your team.",
      },
      {
        q: "How much does marketing automation cost?",
        a: "Simple single-workflow automations start at $200 to $300. Multi-system integrations, CRM migrations and large email programs are scoped after a discovery call and quoted at a fixed price.",
      },
      {
        q: "Which email marketing platform should I use?",
        a: "It depends on your size and goals. Klaviyo suits e-commerce, HubSpot and ActiveCampaign suit B2B and service businesses, and Mailchimp suits simple newsletters. We recommend one honestly, and we work with the tool you already have.",
      },
      {
        q: "What is the difference between n8n, Zapier and Make?",
        a: "All three connect apps and automate tasks. Zapier is the simplest, Make handles more complex logic at lower cost, and n8n is the most flexible and can be self-hosted. We choose based on your workflow and budget.",
      },
      {
        q: "Will automation make my emails feel robotic?",
        a: "Not if it is done well. Automation handles timing and routing, while the messages themselves are written to sound like your team. We also make it easy for a person to step in at the right moment.",
      },
      {
        q: "Do you follow GDPR and anti-spam rules?",
        a: "Yes. We build consent capture, unsubscribe handling and data retention into every flow, following GDPR, CAN-SPAM, CASL and other rules that apply to your audience.",
      },
    ],
    finalCtaHeading: "Ready to automate your follow-up?",
    finalCtaText:
      "Tell us which tools you use and where leads slip through, and we will send a scoped plan and a fixed quote.",
    image: { src: "/images/services/crm-automation.webp", alt: "Marketing automation workflow planning" },
  },
  {
    slug: "web-design",
    href: "/services/web-design",
    navTitle: "Web Design & Development",
    icon: "code",
    gradient: "from-blue-500 to-cyan-500",
    shortDesc:
      "Fast, conversion-focused websites and landing pages built to rank on Google and turn visitors into customers.",
    fullDesc:
      "Your website is where every marketing channel sends its traffic, so it has to convert. Our web design and web development service creates custom websites and landing pages that load fast, rank well and make the next step obvious. Sites are built with Next.js, WordPress or Webflow depending on your needs, with SEO structure, analytics and conversion tracking set up from the first day. Starter projects of up to 5 pages are typically delivered in 2 weeks, and Growth projects of up to 12 pages with a blog in 3 weeks.",
    tags: ["Next.js", "WordPress", "Webflow", "Landing Pages"],
    includes: [
      "Custom design tailored to your brand and market",
      "Mobile-first, fully responsive layout",
      "Core Web Vitals optimization (LCP, INP, CLS)",
      "On-page SEO and structured data setup",
      "Google Analytics 4 and conversion tracking",
      "30-day post-launch support",
    ],
    metaTitle: "Web Design and Web Development for Lead Generation",
    metaDescription:
      "Conversion-focused web design and web development for businesses worldwide. Fast, mobile-first, SEO-ready websites and landing pages from $299.",
    serviceType: "Web Design and Development",
    eyebrow: "Web Design & Development",
    h1: "Websites built to convert the traffic you pay for.",
    intro:
      "Fast, SEO-ready sites and landing pages with one job: turn visitors into inquiries. Fixed price, no templates, and you own everything we build.",
    overview:
      "Every project starts with your goals and your customer, not a template. We plan the page structure around search intent, design for mobile first, and set up analytics and conversion tracking so you can see what is working from the first day.",
    ctaLabel: "Get a website quote",
    deliverablesHeading: "What our web design service includes.",
    deliverablesLead:
      "Design, development, SEO and tracking delivered together, so the site is ready to market the day it launches.",
    deliverables: [
      {
        title: "Conversion-focused design.",
        desc: "Layouts, messaging and calls to action built around how your buyers decide, with trust signals placed where hesitation happens.",
      },
      {
        title: "Landing pages for campaigns.",
        desc: "Dedicated pages for Google Ads, Meta Ads and email campaigns, built to match the ad and lift conversion rate.",
      },
      {
        title: "Speed and Core Web Vitals.",
        desc: "Performance engineered in from the start. Fast sites rank better, hold attention and convert more visitors.",
      },
      {
        title: "SEO-ready structure.",
        desc: "Clean URLs, heading structure, internal linking, metadata and schema markup so search engines understand every page.",
      },
      {
        title: "Analytics and tracking.",
        desc: "Google Analytics 4, Tag Manager, call and form tracking and ad pixels configured, so every lead has a known source.",
      },
      {
        title: "Accessibility and multilingual support.",
        desc: "WCAG-aware design and optional multi-language or multi-region setups for businesses serving customers in several countries.",
      },
    ],
    whoForLead:
      "Our web design service suits businesses that see the website as a growth tool, not a brochure.",
    whoFor: [
      "New businesses launching a professional site with SEO built in",
      "Companies whose current site looks fine but does not generate leads",
      "Teams running ads that need dedicated, high-converting landing pages",
      "Brands expanding to new countries and needing localized pages",
      "Businesses planning a redesign who want to keep their rankings",
    ],
    expectHeading: "What to expect.",
    expect: [
      "A 30-minute discovery call, then a clear scope and fixed price before any work begins.",
      "Design mockups within 5 business days and revision rounds included, with your approval before development.",
      "Testing, launch, sitemap submission and 30 days of support. You own the code and the content.",
    ],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "Our Starter package is $299 for up to 5 pages and our Growth package is $499 for up to 12 pages with a blog and advanced SEO. Larger and e-commerce projects are quoted individually. See the pricing page for full details.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Starter projects take around 2 weeks and Growth projects around 3 weeks from kickoff, assuming timely feedback and content. Larger projects are given a timeline before work begins.",
      },
      {
        q: "Will my website rank on Google?",
        a: "We build the technical and on-page foundations that let a site rank, including speed, structure and metadata. Rankings for competitive terms also depend on content and links, which our SEO and content services cover.",
      },
      {
        q: "Do I own my website?",
        a: "Yes. You receive full ownership of the code, design and content, with no platform lock-in and no license fees to us.",
      },
      {
        q: "Can you redesign my site without losing my SEO rankings?",
        a: "Yes. We audit existing rankings, map every old URL to a new one, keep content that performs and monitor results after launch, so a redesign does not cost you traffic.",
      },
    ],
    finalCtaHeading: "Ready for a website that converts?",
    finalCtaText:
      "Tell us about your business and goals, and we will reply within 24 hours with a scope and a fixed quote.",
    image: { src: "/images/services/web-design.webp", alt: "Conversion-focused web design project" },
  },
  {
    slug: "ecommerce",
    href: "/services/ecommerce",
    navTitle: "E-commerce Marketing",
    icon: "cart",
    gradient: "from-orange-500 to-amber-500",
    shortDesc:
      "Shopify and WooCommerce stores plus the SEO, ads and email marketing that bring in shoppers and bring them back.",
    fullDesc:
      "A good store is only half of e-commerce. The other half is a steady flow of shoppers and a checkout that turns them into buyers. We build and optimize Shopify, WooCommerce and custom stores, then market them with product and category SEO, Google Shopping, Meta catalog ads, abandoned cart and post-purchase email and SMS flows, and conversion rate optimization. We choose the platform that fits your catalog, markets and budget, and we set up local payment methods, taxes and shipping for every country you sell in.",
    tags: ["Shopify", "WooCommerce", "Google Shopping", "Klaviyo"],
    includes: [
      "Store build or optimization on Shopify or WooCommerce",
      "Product and category page SEO",
      "Google Shopping and Meta catalog ads",
      "Abandoned cart, welcome and win-back flows",
      "Checkout and conversion rate optimization",
      "Multi-currency and multi-country setup",
    ],
    metaTitle: "Shopify and WooCommerce Marketing Agency",
    metaDescription:
      "Shopify marketing agency and WooCommerce marketing agency: product SEO, Google Shopping, Meta ads, email flows and CRO to grow online store sales.",
    serviceType: "E-commerce Marketing and Development",
    eyebrow: "E-commerce Marketing",
    h1: "E-commerce marketing that grows orders, not just traffic.",
    intro:
      "We start where stores usually leak: product pages, the shopping feed, abandoned carts. Fix those, then buy more traffic.",
    overview:
      "We begin with a review of your store, your margins and your current traffic sources, then focus on the channels with the best return first. Typical wins come from fixing product page SEO, setting up abandoned cart flows and cleaning up a shopping feed.",
    ctaLabel: "Get an e-commerce growth plan",
    deliverablesHeading: "What our e-commerce marketing service includes.",
    deliverablesLead:
      "Platform, traffic and conversion work handled together, so improvements in one area are not wasted by problems in another.",
    deliverables: [
      {
        title: "Store design and development.",
        desc: "Shopify, WooCommerce or custom builds with fast product pages, clean navigation and a checkout designed to cut abandoned carts.",
      },
      {
        title: "Product and category SEO.",
        desc: "Optimized titles, descriptions, structured data and internal linking so products and collections rank for buying searches.",
      },
      {
        title: "Google Shopping and Performance Max.",
        desc: "Clean product feeds, campaign structure and bidding that put the right products in front of ready-to-buy shoppers.",
      },
      {
        title: "Meta and TikTok catalog ads.",
        desc: "Dynamic product ads, prospecting and remarketing campaigns tied to your catalog and margins.",
      },
      {
        title: "Email and SMS marketing.",
        desc: "Abandoned cart, browse abandonment, post-purchase, review request and win-back flows in Klaviyo or your platform of choice.",
      },
      {
        title: "Conversion rate optimization.",
        desc: "Testing of product pages, offers, shipping messaging and checkout steps to raise conversion rate and average order value.",
      },
    ],
    whoForLead:
      "This service is for online stores that want profitable growth, not just more visits.",
    whoFor: [
      "New brands launching a Shopify or WooCommerce store",
      "Stores with traffic but a low conversion rate",
      "Brands that rely too heavily on paid ads and want organic sales",
      "Businesses selling to several countries and currencies",
      "Stores preparing for peak season sales events",
    ],
    expectHeading: "What to expect.",
    expect: [
      "A store and analytics review in the first week, with a prioritized list of fixes ranked by revenue impact.",
      "A fixed monthly quote, or a fixed project price for builds, before any work starts.",
      "Reporting that shows revenue, conversion rate, return on ad spend and email revenue, not only traffic.",
    ],
    faqs: [
      {
        q: "Should I use Shopify or WooCommerce?",
        a: "Shopify suits fast launches and product-first brands, and WooCommerce suits businesses on WordPress that want full ownership and flexibility. We compare both against your catalog, budget and markets before recommending one.",
      },
      {
        q: "How do I get more sales from my online store?",
        a: "Improve three things in order: conversion rate on the traffic you already have, repeat purchase through email and SMS, and new traffic from SEO and paid shopping ads. We work on all three.",
      },
      {
        q: "Can you sell internationally with multiple currencies?",
        a: "Yes. We set up multi-currency pricing, local payment methods, taxes, shipping zones and market-specific product pages so your store works properly in each country.",
      },
      {
        q: "How much does e-commerce marketing cost?",
        a: "Store builds are quoted at a fixed price after a short scope call. Ongoing marketing is a fixed monthly fee depending on the channels involved, and ad spend is paid directly to the platforms.",
      },
      {
        q: "Can you migrate my store without hurting SEO?",
        a: "Yes. We map every product and collection URL, set up redirects, preserve metadata and monitor rankings after launch to avoid traffic loss.",
      },
    ],
    finalCtaHeading: "Ready to grow your online store?",
    finalCtaText:
      "Share your store link and goals, and we will send a free review and a fixed quote within 24 hours.",
    image: { src: "/images/services/ecommerce.webp", alt: "E-commerce store growth planning" },
  },
  {
    slug: "maintenance",
    href: "/services/maintenance",
    navTitle: "Website Care & Analytics",
    icon: "shield",
    gradient: "from-emerald-500 to-teal-500",
    shortDesc:
      "Monthly plans that keep your website fast, secure and tracked, with performance and SEO reviews built in.",
    fullDesc:
      "Marketing results depend on a website that stays fast, secure and correctly tracked. Outdated plugins, broken forms and drifting page speed quietly cut conversions and rankings. Our monthly plans cover updates, backups, uptime monitoring and security scanning, and higher tiers add content edits, analytics reviews, SEO health checks and a monthly strategy call. Plans run month to month with no contract, and we look after sites built by any agency.",
    tags: ["Updates", "Backups", "Analytics", "SEO Health"],
    includes: [
      "CMS, plugin and theme updates",
      "Daily automated backups",
      "24/7 uptime monitoring",
      "Security scanning and patching",
      "Monthly analytics and performance review",
      "Quarterly SEO health check",
    ],
    metaTitle: "Website Maintenance and Support Plans",
    metaDescription:
      "Website maintenance plans from $97 a month: updates, backups, uptime monitoring, security, analytics reviews and SEO health checks.",
    serviceType: "Website Maintenance and Support",
    eyebrow: "Website Care & Analytics",
    h1: "",
    intro: "",
    overview: "",
    ctaLabel: "",
    deliverablesHeading: "",
    deliverablesLead: "",
    deliverables: [],
    whoForLead: "",
    whoFor: [],
    expectHeading: "",
    expect: [],
    faqs: [],
    finalCtaHeading: "",
    finalCtaText: "",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
