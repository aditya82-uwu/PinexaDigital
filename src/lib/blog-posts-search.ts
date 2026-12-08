import type { Post } from "./blog-data";

/**
 * Posts written from Search Console query data (7 days to 2026-11-06): law firm website queries,
 * digital marketing pricing queries, CRM setup queries and AEO/GEO citation questions.
 * Featured images reuse existing /public/images/blog files until dedicated artwork exists.
 */
export const searchPosts: Post[] = [
  {
    slug: "law-firm-website-cost",
    title: "How much does a law firm website cost? Design, development and ongoing fees.",
    excerpt:
      "What law firm website design and development really costs, what drives the price, and which features are worth paying for.",
    seoTitle: "Law Firm Website Cost: Design & Development (2026)",
    seoDescription:
      "How much does law firm website development cost? Typical price ranges for attorney and solicitor websites, what drives cost and which features pay off.",
    date: "2026-11-08",
    readTime: "8 min read",
    category: "Industry",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/web-design-for-law-firms.webp",
    content: [
      {
        t: "p",
        v: "Law firm website development typically costs from a few hundred dollars for a simple, template-based site to well over $10,000 for a large multi-practice firm with custom design and extensive content. For most small and mid-size firms, a professionally built attorney or solicitor website lands in the middle of that range, and the real question is what you get for the money. This guide explains what drives the price and where a law firm should and should not spend.",
      },
      {
        t: "h2",
        v: "What drives the cost of a law firm website",
      },
      {
        t: "ul",
        v: [
          "Number of pages: every practice area, attorney profile, and location usually needs its own page.",
          "Design: a custom design costs more than adapting a template, and it is easier to make stand out.",
          "Content: well-written practice area pages are the biggest SEO asset a firm has. Writing them takes time.",
          "Features: online intake forms, appointment booking, live chat, multilingual pages, and client portals add cost.",
          "Integrations: practice management software, CRM, and call tracking.",
          "SEO and performance work: technical setup, schema markup, and speed optimization.",
        ],
      },
      {
        t: "h2",
        v: "Typical price ranges",
      },
      {
        t: "ul",
        v: [
          "Simple 5-page site for a solo practitioner: roughly $300 to $2,500, depending on who builds it and how much content is included.",
          "Growth site with 10 to 20 pages, a blog and strong on-page SEO: commonly $2,500 to $8,000.",
          "Larger multi-practice or multi-office firm sites with custom design and bespoke features: $8,000 and up.",
        ],
      },
      {
        t: "note",
        v: "These are typical market ranges, not a quote. Our own website packages are listed on the [pricing page](/pricing), and we scope larger projects after a short call.",
      },
      {
        t: "h2",
        v: "Ongoing costs most firms forget",
      },
      {
        t: "ul",
        v: [
          "Hosting and domain: usually small, but worth paying for quality.",
          "Website maintenance: updates, security, and backups. See our [website care plans](/services/maintenance).",
          "SEO and content: a law firm website that is never promoted rarely wins cases. Budget for ongoing [SEO](/services/seo).",
          "Paid ads: many firms add Google Ads for high-value practice areas.",
        ],
      },
      {
        t: "h2",
        v: "Features that actually pay off for law firms",
      },
      {
        t: "ol",
        v: [
          "A separate page for every practice area, written around what clients search.",
          "Attorney or solicitor profiles with credentials, photos, and real experience.",
          "A fast, simple intake form and a visible phone number and WhatsApp option.",
          "Reviews and case results, presented within your regulator's advertising rules.",
          "Fast mobile loading, since most legal searches start on a phone.",
        ],
      },
      {
        t: "p",
        v: "For a deeper look at what makes a legal website convert, read our guide to [law firm web design](/blog/web-design-for-law-firms) or see our [web design service](/services/web-design). If you want a fixed quote, [ask for a free audit](/contact).",
      },
    ],
  },
  {
    slug: "digital-marketing-for-law-firms",
    title: "Digital marketing for law firms: a practical guide for lawyers and solicitors.",
    excerpt:
      "How law firms win clients online: practice area SEO, Google Business Profile, Google Ads, content, reviews, and the advertising rules to respect.",
    seoTitle: "Digital Marketing for Law Firms: Complete Guide",
    seoDescription:
      "Digital marketing for law firms: practice area SEO, Google Business Profile, Google Ads, content and reviews, plus advertising rules for lawyers and solicitors.",
    date: "2026-11-07",
    readTime: "9 min read",
    category: "Industry",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/web-design-for-law-firms.webp",
    content: [
      {
        t: "p",
        v: "Most people looking for a lawyer or solicitor start with a search, and most choose from the first few results they see. Digital marketing for law firms is the work of making sure your firm appears there, looks credible once they click, and makes it easy to book a consultation. It combines four things: a strong website, search visibility, paid ads for high-value cases, and a reputation that holds up when prospects compare you with other firms.",
      },
      {
        t: "h2",
        v: "1. A website built to convert",
      },
      {
        t: "p",
        v: "Your website is where every channel sends its traffic, so it has to build trust within seconds. That means clear practice area pages, attorney profiles, visible contact options, and fast mobile performance. Our [law firm web design guide](/blog/web-design-for-law-firms) lists what to include, and our [law firm website cost guide](/blog/law-firm-website-cost) explains what to budget.",
      },
      {
        t: "h2",
        v: "2. Practice area SEO",
      },
      {
        t: "p",
        v: "Legal searches are specific: \"divorce lawyer in Leeds\" or \"personal injury attorney near me\". Winning them means a dedicated, in-depth page for each practice area and location, supported by useful content that answers real client questions. See our [SEO services](/services/seo) for how we approach this.",
      },
      {
        t: "h2",
        v: "3. Google Business Profile and local search",
      },
      {
        t: "p",
        v: "For local legal searches, the map results appear above most organic listings. Claim and complete your Google Business Profile, keep your details consistent across directories, and collect genuine reviews. Our [local SEO guide](/blog/seo-for-small-business-us) covers the steps.",
      },
      {
        t: "h2",
        v: "4. Google Ads for high-value practice areas",
      },
      {
        t: "p",
        v: "Legal keywords can be expensive, so paid campaigns need tight targeting, strong landing pages, and call tracking. Used well, ads fill the gap while SEO builds. Read our [Google Ads beginner guide](/blog/google-ads-ppc-beginners-guide) and our [PPC management service](/services/paid-advertising).",
      },
      {
        t: "h2",
        v: "5. Content that shows expertise",
      },
      {
        t: "p",
        v: "Guides that explain a process, such as what happens after a car accident or how a divorce works, build trust long before a prospect calls. They also earn rankings and citations in AI search results. See our [content marketing strategy guide](/blog/content-marketing-strategy-guide).",
      },
      {
        t: "h2",
        v: "6. Respect the advertising rules",
      },
      {
        t: "p",
        v: "Regulators such as state bars in the United States, the Solicitors Regulation Authority in England and Wales, and equivalent bodies elsewhere set rules on testimonials, guarantees, and claims about results. Check the rules for your jurisdiction before publishing any marketing, and avoid promising outcomes. This guide is general information, not legal advice.",
      },
      {
        t: "h2",
        v: "Where to start",
      },
      {
        t: "ol",
        v: [
          "Fix the website basics: speed, mobile layout, clear calls to action, and tracking.",
          "Build or rewrite your top three practice area pages.",
          "Set up your Google Business Profile and review process.",
          "Add Google Ads for your most valuable case types.",
          "Publish helpful content every month and measure inquiries by source.",
        ],
      },
      {
        t: "p",
        v: "We work with law firms in several countries. See our [SEO services](/services/seo) or [request a free audit](/contact).",
      },
    ],
  },
  {
    slug: "digital-marketing-packages-and-monthly-pricing",
    title: "Digital marketing packages: what monthly plans include and typical prices.",
    excerpt:
      "What digital marketing packages usually include, typical monthly prices for SEO, PPC, social, content and email, and how to compare plans.",
    seoTitle: "Digital Marketing Packages & Monthly Pricing (2026)",
    seoDescription:
      "Digital marketing packages explained: typical monthly prices for SEO, PPC, social media, content and email, what plans include and how to compare agency quotes.",
    date: "2026-11-06",
    readTime: "8 min read",
    category: "Pricing",
    accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    image: "/images/blog/seo-pricing-guide-small-business.webp",
    content: [
      {
        t: "p",
        v: "Digital marketing packages bundle services such as SEO, paid ads, social media, content, and email into a fixed monthly fee. Most agencies sell them as tiers, often named something like starter, growth, and scale. Monthly prices vary widely with competition, country, and scope, but the typical ranges and the questions to ask are similar everywhere.",
      },
      {
        t: "h2",
        v: "Digital marketing price list: typical monthly ranges",
      },
      {
        t: "ul",
        v: [
          "SEO: roughly $500 to $3,000 a month for small and mid-size businesses, and more for competitive or national markets.",
          "PPC management: roughly $500 to $2,000 a month in management fees, plus ad spend paid to the platforms. Some agencies charge 10% to 20% of spend instead.",
          "Social media marketing: roughly $500 to $2,500 a month depending on platforms and posting frequency.",
          "Content marketing: roughly $500 to $3,000 a month depending on volume and depth.",
          "Email marketing and automation: roughly $300 to $1,500 a month, often with a one-time setup fee.",
          "Website care: roughly $50 to $400 a month.",
        ],
      },
      {
        t: "note",
        v: "These are typical market ranges, not our quotes. Our own prices are on the [pricing page](/pricing), and retainers are quoted after a free audit.",
      },
      {
        t: "h2",
        v: "What a good monthly package includes",
      },
      {
        t: "ul",
        v: [
          "A written list of deliverables, such as number of articles, ad campaigns, or posts.",
          "Clear reporting every month tied to leads and revenue.",
          "A named contact and a response time.",
          "Ownership of your accounts, content, and data.",
          "A short or month-to-month contract.",
        ],
      },
      {
        t: "h2",
        v: "One service or a bundle?",
      },
      {
        t: "p",
        v: "A bundle makes sense when channels depend on each other, for example content that feeds SEO and email. A single service makes sense when you have a clear need and an in-house team for the rest. Our [digital marketing strategy guide](/blog/digital-marketing-strategy-guide) helps you decide.",
      },
      {
        t: "h2",
        v: "How to compare packages fairly",
      },
      {
        t: "ol",
        v: [
          "Compare deliverables, not just price.",
          "Check whether ad spend is included or separate.",
          "Ask what happens in month one and what you will see by month three.",
          "Look at contract length and exit terms.",
          "Ask for a sample report.",
        ],
      },
      {
        t: "p",
        v: "For a fuller cost breakdown see [how much digital marketing costs](/blog/digital-marketing-cost-guide), or [ask us for a fixed quote](/contact).",
      },
    ],
  },
  {
    slug: "content-marketing-pricing-guide",
    title: "Content marketing pricing: what agencies charge and what you get.",
    excerpt:
      "Typical content marketing rates for blog posts, pillar pages and full programs, the pricing models agencies use, and how to judge value.",
    seoTitle: "Content Marketing Pricing: Agency Rates (2026)",
    seoDescription:
      "Content marketing pricing explained: typical agency rates per article and per month, pricing models, what drives cost and how to judge value for B2B and SaaS.",
    date: "2026-11-05",
    readTime: "7 min read",
    category: "Pricing",
    accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    image: "/images/blog/does-my-business-need-a-blog.webp",
    content: [
      {
        t: "p",
        v: "Content marketing pricing depends on how many pieces you need, how deep they go, and who writes them. Typical agency rates run from about $150 for a short, basic blog post to $1,000 or more for an in-depth, researched guide, and from $500 to $3,000 a month for a managed program. B2B and SaaS content usually costs more because it needs subject expertise.",
      },
      {
        t: "h2",
        v: "Common content marketing pricing models",
      },
      {
        t: "ul",
        v: [
          "Per piece: a fixed price per article, page, or case study. Easy to compare, but quality varies widely.",
          "Monthly retainer: a set number of deliverables plus strategy and reporting. Best for ongoing programs.",
          "Project fee: a one-time price for a defined set of pages, such as a website rewrite.",
          "Hourly: flexible but hard to budget.",
        ],
      },
      {
        t: "h2",
        v: "What drives the price",
      },
      {
        t: "ul",
        v: [
          "Depth and length: a 600-word post and a 2,500-word guide are different products.",
          "Research and expertise: technical, legal, financial, and SaaS topics need specialist writers.",
          "Strategy: keyword research, topic planning, and briefs add value beyond writing.",
          "Editing and fact-checking: reliable content needs real editorial review.",
          "Extras: graphics, schema, publishing, and promotion.",
        ],
      },
      {
        t: "h2",
        v: "How to judge value",
      },
      {
        t: "p",
        v: "Cheap content rarely ranks, because it repeats what already exists. Value comes from original insight, accurate facts, and a plan that ties each piece to a keyword and a next step. Measure by organic traffic, rankings, and inquiries that start on a content page, not by word count. Our [content marketing strategy guide](/blog/content-marketing-strategy-guide) shows how.",
      },
      {
        t: "h2",
        v: "SaaS and B2B content",
      },
      {
        t: "p",
        v: "For SaaS and B2B companies, content has to do more than rank. It has to educate technical buyers and support a long sales cycle with comparison pages, case studies, and bottom-of-funnel guides. That takes more strategy and subject knowledge, and it is why agencies price it higher.",
      },
      {
        t: "p",
        v: "Our own [content marketing service](/services/content-marketing) is quoted after a free content review. See [all digital marketing prices](/blog/digital-marketing-packages-and-monthly-pricing) or [get a quote](/contact).",
      },
    ],
  },
  {
    slug: "ppc-management-pricing",
    title: "PPC management pricing: fees, models and what to expect from a Google Ads agency.",
    excerpt:
      "How PPC and Google Ads agencies charge: flat fees, percentage of spend and hybrid models, typical prices, and how to avoid overpaying.",
    seoTitle: "PPC Management Pricing: Google Ads Agency Fees",
    seoDescription:
      "PPC management pricing explained: flat fee vs percentage of ad spend, typical Google Ads agency fees, minimum budgets and how to avoid overpaying.",
    date: "2026-11-04",
    readTime: "7 min read",
    category: "PPC",
    accent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    image: "/images/blog/landing-page-vs-homepage-ppc.webp",
    content: [
      {
        t: "p",
        v: "PPC management is the service of planning, running, and optimizing paid campaigns on platforms such as Google Ads, Meta, and LinkedIn. Agencies usually charge in one of three ways: a flat monthly fee, a percentage of your ad spend, or a hybrid of the two. Understanding the models shows you what you are paying for and what each one rewards.",
      },
      {
        t: "h2",
        v: "The three PPC pricing models",
      },
      {
        t: "ul",
        v: [
          "Flat monthly fee: a fixed price for managing your campaigns, commonly $500 to $2,000 for small and mid-size accounts. Predictable, and independent of how much you spend.",
          "Percentage of ad spend: often 10% to 20%. Simple, but the agency earns more when you spend more, whether or not results improve.",
          "Hybrid: a lower flat fee plus a smaller percentage, or a performance bonus tied to results.",
        ],
      },
      {
        t: "p",
        v: "We use flat fees, so we have no reason to recommend spending more than the numbers justify. Ad spend is always paid by you, directly to the platform.",
      },
      {
        t: "h2",
        v: "Setup fees and extras",
      },
      {
        t: "ul",
        v: [
          "Account audit and tracking setup, sometimes charged once.",
          "Landing page design or optimization.",
          "Creative production for display, video, and social ads.",
          "Reporting dashboards.",
        ],
      },
      {
        t: "h2",
        v: "How much ad budget do you need?",
      },
      {
        t: "p",
        v: "The agency fee is separate from your ad budget. Work backward from the cost you can pay per lead: if a customer is worth $1,000 and you close one lead in five, you can afford a cost per lead of up to about $200 and still profit. Our [Google Ads beginner guide](/blog/google-ads-ppc-beginners-guide) walks through the math.",
      },
      {
        t: "h2",
        v: "Questions to ask a PPC agency",
      },
      {
        t: "ol",
        v: [
          "Do I own the ad accounts and the data?",
          "How do you charge, and does your fee rise when my spend rises?",
          "What conversions will you track, and how?",
          "How often will you optimize and report?",
          "What is the minimum contract?",
        ],
      },
      {
        t: "p",
        v: "See our [PPC and Google Ads management service](/services/paid-advertising) or [get a fixed quote after a free ads audit](/contact).",
      },
    ],
  },
  {
    slug: "crm-setup-and-automation-guide",
    title: "CRM setup and automation: a step-by-step guide for small businesses.",
    excerpt:
      "How to set up a CRM and automate it: choosing a platform, building pipelines, routing leads, and the first automations worth building.",
    seoTitle: "CRM Setup & Automation Guide: Step by Step",
    seoDescription:
      "CRM setup and automation guide: choose a platform, build your pipeline, route leads and automate follow-up with n8n, Zapier or Make. Costs and common mistakes.",
    date: "2026-11-03",
    readTime: "8 min read",
    category: "Automation",
    accent: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    image: "/images/blog/crm-automation-small-business-guide.webp",
    content: [
      {
        t: "p",
        v: "CRM setup is the process of configuring a customer relationship management system so it matches how your business actually sells. CRM automation then handles the repetitive work: capturing leads, assigning them, sending follow-ups, and reminding your team. Done well, nothing falls through the cracks. Done badly, the CRM becomes an expensive address book nobody updates.",
      },
      {
        t: "h2",
        v: "Step 1: Map your sales process",
      },
      {
        t: "p",
        v: "Write down the stages a lead goes through, from first inquiry to paid customer. Typical stages are new lead, contacted, qualified, proposal sent, won, and lost. This becomes your pipeline.",
      },
      {
        t: "h2",
        v: "Step 2: Choose a CRM",
      },
      {
        t: "ul",
        v: [
          "HubSpot: strong free tier, good for marketing and sales together.",
          "Zoho CRM: affordable with wide customization.",
          "Pipedrive: simple and visual, favored by small sales teams.",
          "GoHighLevel: popular with agencies and service businesses.",
          "Salesforce: powerful for larger teams with complex needs.",
        ],
      },
      {
        t: "h2",
        v: "Step 3: Configure fields, pipelines and permissions",
      },
      {
        t: "p",
        v: "Keep it lean. Add only the fields your team will use, standardize the way data is entered, and decide who can see and edit what.",
      },
      {
        t: "h2",
        v: "Step 4: Connect your lead sources",
      },
      {
        t: "p",
        v: "Connect website forms, ad lead forms, email, calendars, and phone tracking so every lead lands in one place with its source recorded. This is where tools like n8n, Zapier, and Make help. Our [comparison of n8n, Zapier and Make](/blog/n8n-vs-zapier-vs-make-comparison) explains which to pick.",
      },
      {
        t: "h2",
        v: "Step 5: Automate the first five workflows",
      },
      {
        t: "ol",
        v: [
          "Instant reply to every new lead by email, SMS, or WhatsApp.",
          "Automatic assignment to the right salesperson.",
          "Follow-up reminders when a lead has not been contacted.",
          "Nurture emails for leads who are not ready to buy.",
          "Post-sale onboarding and review requests.",
        ],
      },
      {
        t: "h2",
        v: "What CRM setup costs",
      },
      {
        t: "p",
        v: "Simple single-workflow automations start at around $200 with us, and larger multi-system builds are quoted at a fixed price after a discovery call. Our [CRM automation guide](/blog/crm-automation-small-business-guide) covers cost in more depth.",
      },
      {
        t: "h2",
        v: "Common CRM setup mistakes",
      },
      {
        t: "ul",
        v: [
          "Too many fields and stages, so the team stops using it.",
          "No clear owner for each lead.",
          "Automating a broken process instead of fixing it first.",
          "No testing with real data before launch.",
        ],
      },
      {
        t: "p",
        v: "We offer [CRM setup and automation services](/services/crm-automation) for businesses worldwide. [Tell us your tools](/contact) and we will scope it.",
      },
    ],
  },
  {
    slug: "do-geo-agencies-guarantee-ai-citations",
    title: "Do GEO and AEO agencies guarantee AI citations? What is realistic.",
    excerpt:
      "Whether any agency can guarantee citations in ChatGPT, Perplexity or Google AI Overviews, how AEO tools measure citations, and what you can actually control.",
    seoTitle: "Can GEO/AEO Agencies Guarantee AI Citations?",
    seoDescription:
      "Do GEO and AEO agencies guarantee citations in AI answers? What is realistic, how AEO tools measure citations and what you can actually do to get cited.",
    date: "2026-11-02",
    readTime: "8 min read",
    category: "AI Search",
    accent: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    image: "/images/blog/ai-search-optimization-aeo-geo-guide.webp",
    content: [
      {
        t: "p",
        v: "No honest agency can guarantee that ChatGPT, Perplexity, Gemini, or Google AI Overviews will cite your business. These systems generate answers dynamically, choose sources using models and rankings the agency does not control, and often produce different answers to the same question on different days. What a good GEO (generative engine optimization) or AEO (answer engine optimization) agency can do is raise your odds by improving the things AI systems do reward.",
      },
      {
        t: "h2",
        v: "Why a guarantee is not possible",
      },
      {
        t: "ul",
        v: [
          "Answers vary: the same prompt can return different sources from one run to the next.",
          "Platforms change: models and retrieval systems are updated frequently.",
          "Personalization: results can differ by user, location, and conversation history.",
          "Sources compete: you are one of many pages the system could cite.",
        ],
      },
      {
        t: "h2",
        v: "What AEO and GEO can realistically improve",
      },
      {
        t: "ul",
        v: [
          "Crawl access: make sure AI crawlers are not blocked in robots.txt, and that pages render without heavy scripts.",
          "Clear, quotable passages: direct answers near the top of the page, with specific facts.",
          "Entity clarity: consistent business name, descriptions, and structured data.",
          "Authority signals: citations and mentions on credible third-party sites, reviews, and expert authorship.",
          "Freshness: updated content with accurate dates and sources.",
        ],
      },
      {
        t: "p",
        v: "We cover these steps in our [AEO and GEO guide](/blog/ai-search-optimization-aeo-geo-guide) and the role of [schema markup](/blog/schema-markup-small-business-guide).",
      },
      {
        t: "h2",
        v: "What if an AEO tool says you are cited but you cannot reproduce it?",
      },
      {
        t: "p",
        v: "This is common. Tools sample prompts at set times and from set locations, so a citation seen in a report may not appear when you test manually. Treat tool data as a trend over many prompts and weeks, not as proof of one result. See [how to measure AI citations](/blog/how-to-measure-ai-search-citations).",
      },
      {
        t: "h2",
        v: "Red flags when hiring a GEO agency",
      },
      {
        t: "ul",
        v: [
          "Any guarantee of citations or a specific position in AI answers.",
          "Reports that show only a single screenshot as proof.",
          "No mention of traditional SEO, which still feeds most AI answers.",
          "Black-box tactics that are not explained.",
        ],
      },
      {
        t: "p",
        v: "If you want an honest AI search plan alongside strong SEO, see our [SEO services](/services/seo) or [request a free audit](/contact).",
      },
    ],
  },
  {
    slug: "how-to-measure-ai-search-citations",
    title: "How to measure AI search citations: AEO and GEO tracking explained.",
    excerpt:
      "How to track whether ChatGPT, Perplexity and Google AI Overviews cite your brand, what AEO tools measure, and which metrics are worth watching.",
    seoTitle: "How to Measure AI Search Citations (AEO Tracking)",
    seoDescription:
      "How to measure AI search citations: track brand mentions in ChatGPT, Perplexity and AI Overviews, how AEO tools score citations and which metrics matter.",
    date: "2026-11-01",
    readTime: "7 min read",
    category: "AI Search",
    accent: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    image: "/images/blog/ai-search-optimization-aeo-geo-guide.webp",
    content: [
      {
        t: "p",
        v: "Measuring AI search visibility means tracking how often AI assistants and AI search features mention or link to your brand when people ask relevant questions. Because answers change from run to run, the goal is to measure a trend across many prompts over time rather than to check one answer.",
      },
      {
        t: "h2",
        v: "What AEO and GEO tools actually measure",
      },
      {
        t: "ul",
        v: [
          "Mention rate: the share of tracked prompts where your brand appears.",
          "Citation rate: how often your site is linked as a source.",
          "Share of voice: your mentions compared with competitors on the same prompts.",
          "Sentiment and accuracy: whether the description of your business is positive and correct.",
          "Prompt coverage: which questions you appear for and which you miss.",
        ],
      },
      {
        t: "h2",
        v: "A simple DIY method",
      },
      {
        t: "ol",
        v: [
          "List 20 to 30 questions your customers would ask an AI assistant.",
          "Run each on ChatGPT, Perplexity, Gemini, and Google, and record whether you are mentioned or cited.",
          "Repeat monthly from the same locations and note changes.",
          "Compare against two or three competitors.",
        ],
      },
      {
        t: "h2",
        v: "Use your own analytics too",
      },
      {
        t: "ul",
        v: [
          "Check Google Analytics 4 referral traffic from chatgpt.com, perplexity.ai, and similar sources.",
          "Review server logs or analytics for AI crawler visits.",
          "Track branded search growth, which often rises when AI mentions increase.",
        ],
      },
      {
        t: "h2",
        v: "Why scores differ between tools",
      },
      {
        t: "p",
        v: "Each tool uses its own prompt set, locations, and scoring, so numbers are not comparable across tools. Pick one method and stay consistent. Be cautious about tools that promise forecasts of citation growth, since the underlying systems are unpredictable. Read [whether agencies can guarantee citations](/blog/do-geo-agencies-guarantee-ai-citations).",
      },
      {
        t: "h2",
        v: "Improve what you measure",
      },
      {
        t: "p",
        v: "When tracking shows gaps, the fixes are familiar: clearer answers, stronger structured data, more authoritative mentions, and fresh, specific content. Start with our [AEO and GEO guide](/blog/ai-search-optimization-aeo-geo-guide) and our [content strategy guide](/blog/content-marketing-strategy-guide), or [talk to us about an AI search plan](/contact).",
      },
    ],
  },
  {
    slug: "digital-marketing-for-remodeling-contractors",
    title: "Digital marketing for remodeling contractors: what works and what it costs.",
    excerpt:
      "How remodelers and home renovation companies win more kitchen, bathroom and whole-home jobs with local SEO, PPC, a strong portfolio site and reviews.",
    seoTitle: "Digital Marketing for Remodeling Contractors (2026)",
    seoDescription:
      "Digital marketing for remodelers: local SEO, PPC, a portfolio website and reviews that win kitchen and bathroom jobs, with typical costs and a 90-day plan.",
    date: "2026-12-08",
    readTime: "7 min read",
    category: "Industries",
    accent: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    image: "/images/blog/web-design-for-roofing-companies.webp",
    content: [
      {
        t: "p",
        v: "Digital marketing for remodeling contractors means getting found by homeowners who are planning a kitchen, bathroom, addition or whole-home renovation, and giving them enough proof to ask you for a quote. Remodeling is a high-ticket, slow decision. Buyers research for weeks, compare several companies and care about credibility more than speed. That changes which channels matter.",
      },
      {
        t: "h2",
        v: "Why remodeling marketing is different",
      },
      {
        t: "ul",
        v: [
          "Jobs are large, so one extra signed project pays for months of marketing.",
          "Buyers research first, so guides, cost pages and photos work harder than a slogan.",
          "Most searches are local and tied to a project type, such as bathroom remodeling in your city.",
          "Trust decides the shortlist: reviews, licenses, insurance and finished work.",
        ],
      },
      {
        t: "h2",
        v: "The channels that work for remodelers",
      },
      {
        t: "ul",
        v: [
          "Local SEO: pages for each project type and service area, plus a complete Google Business Profile. See our [SEO service](/services/seo).",
          "PPC and Google Ads: search ads for bathroom remodeling, kitchen remodeling and general contractor searches, sent to project-specific landing pages. See [PPC management](/services/paid-advertising).",
          "A portfolio website: detailed project pages with photos, scope, timeline and cost ranges, built to turn visitors into consultation requests.",
          "Reviews: a steady flow of recent Google reviews often decides between two similar companies.",
          "Social media: Instagram, Facebook and Houzz-style visual platforms for finished work and behind-the-scenes progress.",
        ],
      },
      {
        t: "h2",
        v: "What a remodeling website needs",
      },
      {
        t: "p",
        v: "A page for every project type, a gallery of real completed work, a clear explanation of your process, honest cost guidance, visible licensing and insurance, and a short consultation form. Pages like these are how a remodeler ranks for searches such as home renovation contractors or bathroom remodeling near me. We cover the full checklist on our [contractors and remodelers page](/industries/remodeling-contractors).",
      },
      {
        t: "h2",
        v: "What does it cost?",
      },
      {
        t: "note",
        v: "These are typical market ranges, not our quotes. Prices depend on your area, competition and goals.",
      },
      {
        t: "ul",
        v: [
          "Local SEO for a remodeler: roughly $500 to $2,000 a month.",
          "PPC management: roughly $500 to $1,500 a month in fees, plus ad spend paid to Google.",
          "A portfolio website: from a few hundred dollars for a simple build to several thousand for a custom one. Our own [website pricing](/pricing) starts at $299.",
        ],
      },
      {
        t: "p",
        v: "For a broader view of agency pricing, read our [digital marketing cost guide](/blog/digital-marketing-cost-guide).",
      },
      {
        t: "h2",
        v: "A simple 90-day plan",
      },
      {
        t: "ol",
        v: [
          "Days 1 to 30: fix your Google Business Profile, publish or rebuild project pages and set up call and form tracking.",
          "Days 31 to 60: launch search ads for your two most profitable project types and start collecting reviews after every job.",
          "Days 61 to 90: review which pages and ads produce consultations, cut the weak ones and add service-area pages.",
        ],
      },
      {
        t: "p",
        v: "If you run a remodeling company and want a plan built around your area and project mix, [request a free audit](/contact?industry=remodeling-contractors).",
      },
    ],
  },
  {
    slug: "digital-marketing-for-landscaping-and-lawn-care",
    title: "Digital marketing for landscaping and lawn care companies: a seasonal playbook.",
    excerpt:
      "How landscaping, lawn care and turf care companies fill the season with local SEO, social media and a photo-led website, and how to turn one-off jobs into recurring clients.",
    seoTitle: "Digital Marketing for Landscaping and Lawn Care Companies",
    seoDescription:
      "Digital marketing for landscaping and lawn care companies: local SEO, social media, a photo-led website and seasonal campaigns that win recurring clients.",
    date: "2026-12-08",
    readTime: "7 min read",
    category: "Industries",
    accent: "bg-green-500/10 text-green-600 dark:text-green-400",
    image: "/images/blog/seo-pricing-guide-small-business.webp",
    content: [
      {
        t: "p",
        v: "Landscaping and lawn care marketing is seasonal and visual. Searches climb as the weather warms, homeowners compare a handful of companies, and photos of finished work often decide who gets the quote. The goal is to be visible before the rush, then turn first-time jobs into recurring service.",
      },
      {
        t: "h2",
        v: "Start before the season",
      },
      {
        t: "p",
        v: "The companies that win spring are the ones that were ready in winter. Update your website, refresh your Google Business Profile, publish service and area pages and schedule your social content early. SEO takes months, so starting in the quiet season means rankings are in place when demand arrives.",
      },
      {
        t: "h2",
        v: "What works for landscapers and lawn care providers",
      },
      {
        t: "ul",
        v: [
          "Local SEO: separate pages for lawn care, landscape design, hardscaping, cleanups and any seasonal services, each aimed at the towns you serve. See our [SEO service](/services/seo).",
          "Google Business Profile: complete categories, service areas, photos and a steady flow of reviews.",
          "Social media for landscapers: Instagram and Facebook suit before and after photos and short project videos. See [social media marketing](/services/social-media-marketing).",
          "Paid search: useful when you want leads fast, for example when opening a new route or launching a new service.",
          "Email and reminders: seasonal check-ins bring past clients back without paying for new leads.",
        ],
      },
      {
        t: "h2",
        v: "Website essentials",
      },
      {
        t: "p",
        v: "A fast, photo-led gallery, a quote form that lets visitors upload pictures of their yard, clear service and plan pages, and pages for each area you cover. If you are comparing options for website development for a lawn care or turf care company, look for a simple build you own, with no database to maintain. Our [landscaping industry page](/industries/landscaping) lists the full checklist.",
      },
      {
        t: "h2",
        v: "Turn one-off jobs into recurring revenue",
      },
      {
        t: "ul",
        v: [
          "Offer a weekly, biweekly or monthly plan on the website, with a simple price range.",
          "Follow every job with a review request and a rebooking offer.",
          "Send a spring and fall reminder to past customers.",
        ],
      },
      {
        t: "h2",
        v: "What it costs",
      },
      {
        t: "note",
        v: "Typical market ranges, not our quotes. Your area and competition change the numbers.",
      },
      {
        t: "ul",
        v: [
          "Local SEO: roughly $500 to $1,500 a month for most local service businesses.",
          "Social media management: roughly $500 to $1,500 a month.",
          "Website: our [Starter and Growth packages](/pricing) cost $299 and $499.",
        ],
      },
      {
        t: "p",
        v: "See how these compare in our [digital marketing cost guide](/blog/digital-marketing-cost-guide). When you are ready, [ask for a free audit](/contact?industry=landscaping).",
      },
    ],
  },
  {
    slug: "digital-marketing-for-cleaning-companies",
    title: "Digital marketing for cleaning companies: SEO, PPC and recurring clients.",
    excerpt:
      "How house, office and carpet cleaning businesses get found locally, run profitable Google Ads and turn first jobs into recurring bookings.",
    seoTitle: "Digital Marketing for Cleaning Companies: SEO and PPC",
    seoDescription:
      "Digital marketing for cleaning companies: local SEO, PPC and a quote-ready website for house, office and carpet cleaners that turn first jobs into recurring clients.",
    date: "2026-12-08",
    readTime: "7 min read",
    category: "Industries",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/contact-form-conversion-tips.webp",
    content: [
      {
        t: "p",
        v: "Cleaning is a trust business with a lot of competition. Whether you run a house cleaning service, a commercial cleaning company or a carpet cleaning firm, customers choose on reviews, price clarity and how easy it is to book. Digital marketing for a cleaning business should make you easy to find, easy to trust and easy to rebook.",
      },
      {
        t: "h2",
        v: "Where cleaning customers come from",
      },
      {
        t: "ul",
        v: [
          "Google Maps and local search: most cleaning searches include a location or the words near me.",
          "Google Ads: people searching for house cleaning, deep cleaning or office cleaning are ready to book.",
          "Referrals and reviews: a strong Google review profile supports every other channel.",
          "Past customers: reminders and rebooking offers convert at a much lower cost than new leads.",
        ],
      },
      {
        t: "h2",
        v: "Local SEO for cleaning companies",
      },
      {
        t: "p",
        v: "Build a page for each service, such as regular cleaning, deep cleaning, move-out cleaning, office cleaning and carpet cleaning, and a page for each area you cover. Add a complete Google Business Profile with accurate service areas and fresh reviews. See our [SEO service](/services/seo) for how we approach this.",
      },
      {
        t: "h2",
        v: "PPC for cleaning companies",
      },
      {
        t: "p",
        v: "Google Ads can fill a schedule quickly, which is useful when you are starting out or adding crews. Keep campaigns tight: target the services you want most, send each ad to a matching page and track calls and form submissions, not just clicks. Cleaning clicks can be cheap or expensive depending on your city, so model the cost per booking before you scale. See [PPC management](/services/paid-advertising) for how we run accounts.",
      },
      {
        t: "h2",
        v: "A website that books jobs",
      },
      {
        t: "ul",
        v: [
          "A short quote or booking form that works well on a phone.",
          "Clear pricing guidance, because it filters enquiries and builds trust.",
          "Insurance, staff vetting and a satisfaction guarantee shown on every page.",
          "Reviews placed next to the call to action.",
        ],
      },
      {
        t: "p",
        v: "More detail is on our [cleaning services industry page](/industries/cleaning-services).",
      },
      {
        t: "h2",
        v: "Recurring clients are the real prize",
      },
      {
        t: "p",
        v: "A one-time clean pays once. A weekly or monthly client pays for years. Offer a recurring plan, follow up after the first visit and send simple reminders. Our [email and automation service](/services/crm-automation) can set this up using the tools you already have.",
      },
      {
        t: "h2",
        v: "What it costs",
      },
      {
        t: "note",
        v: "These are typical market ranges, not our quotes. Costs vary by city and competition.",
      },
      {
        t: "p",
        v: "Local SEO often runs $500 to $1,500 a month, and PPC management $500 to $1,500 a month in fees plus ad spend. Our websites start at $299. For the bigger picture, read the [digital marketing cost guide](/blog/digital-marketing-cost-guide), then [request a free audit](/contact?industry=cleaning-services).",
      },
    ],
  },
];
