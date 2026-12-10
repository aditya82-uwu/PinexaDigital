import type { Post } from "./blog-data";

/**
 * December 2026 batch: Meta vs Google ads, marketing ROI tracking, agency contract terms
 * and abandoned cart email sequences. Featured images reuse existing /public/images/blog files.
 */
export const team202612Posts: Post[] = [
  {
    slug: "meta-ads-vs-google-ads-small-business",
    title: "Meta ads vs Google ads: which should a small business start with?",
    excerpt:
      "Google ads catch people already searching, Meta ads create demand before anyone searches. How to pick the right first platform for your budget and offer.",
    seoTitle: "Meta Ads vs Google Ads for Small Business (2026)",
    seoDescription:
      "Meta ads vs Google ads: which platform should a small business start with? Intent, cost, setup, testing budgets and when to run both.",
    date: "2026-12-11",
    readTime: "7 min read",
    category: "PPC",
    accent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    image: "/images/blog/google-ads-vs-seo-small-business.webp",
    content: [
      {
        t: "p",
        v: "Start with Google ads if people already search for what you sell, and start with Meta ads (Facebook and Instagram) if you need to create interest in something people do not yet know to look for. That one question, whether demand already exists, decides the right first platform for most small businesses. Everything else, including cost per click, is secondary.",
      },
      { t: "h2", v: "The core difference: intent versus interruption" },
      {
        t: "p",
        v: "Google search ads appear when someone types a query like \"emergency plumber near me\" or \"accounting software for freelancers.\" The person has a problem right now, so the click is often close to a purchase decision. Meta ads work the other way. They appear in feeds and stories while people are doing something else, so they interrupt rather than answer.",
      },
      {
        t: "p",
        v: "Neither is better in the abstract. Search ads convert at a higher rate when searchers exist, but they cannot create searchers. Meta can put an offer in front of a precisely defined audience, but most of those people were not shopping that day, so you need a stronger offer and better creative to earn the click.",
      },
      { t: "h2", v: "When Google ads should come first" },
      {
        t: "ul",
        v: [
          "Local services where customers search in an emergency or with clear intent: plumbers, locksmiths, dentists, solicitors, electricians",
          "B2B products or services that buyers actively research before contacting anyone",
          "Any business with a high-value sale where a handful of leads per month justifies the spend",
          "Offers that are easy to describe in a short search ad and match a specific keyword",
        ],
      },
      {
        t: "p",
        v: "Search clicks usually cost more than social clicks, but a visitor who typed your service into a search box is often worth far more than one who scrolled past an ad. Judge the platforms by cost per lead and cost per customer, never by cost per click. Our [Google Ads beginner's guide](/blog/google-ads-ppc-beginners-guide) walks through campaign setup, and [PPC management pricing](/blog/ppc-management-pricing) explains what agencies charge to run it.",
      },
      { t: "h2", v: "When Meta ads should come first" },
      {
        t: "ul",
        v: [
          "Visual, impulse-friendly products: fashion, beauty, home goods, food, events",
          "New or unusual offers that nobody searches for yet",
          "Businesses with a strong offer, such as a discount, free consultation or lead magnet, that can win attention in a feed",
          "Retargeting people who already visited your website but did not buy or enquire",
        ],
      },
      {
        t: "p",
        v: "Meta rewards creative. Plain, polished ads often lose to simple, honest video or photos that show the product or the people behind it. Plan to produce several variations and to refresh them, because ad fatigue sets in faster in a feed than in search.",
      },
      { t: "h2", v: "Setup, budget and learning curve" },
      {
        t: "p",
        v: "Neither platform requires a minimum spend, so you can start small. What matters is spending enough to collect useful data. A test that generates three clicks tells you nothing. Pick one goal (leads or sales), run one or two campaigns for three to four weeks, and judge by enquiries or revenue rather than clicks and impressions.",
      },
      {
        t: "p",
        v: "Google search campaigns are fairly structured: keywords, match types, ad copy, negative keywords and a landing page. They punish sloppiness with wasted spend on irrelevant searches. Meta campaigns are simpler to launch but harder to get right, because audience choice and creative do most of the work and results can swing widely.",
      },
      { t: "h2", v: "Your landing page decides more than the platform" },
      {
        t: "p",
        v: "Both platforms send paid traffic, and a weak page wastes it equally on either. Send ad clicks to a focused page with one offer and one action, not your homepage. We cover why in [landing page vs homepage for PPC](/blog/landing-page-vs-homepage-ppc). Also make sure your conversions are tracked before you spend anything, otherwise you cannot tell which platform is working.",
      },
      { t: "h2", v: "When to run both" },
      {
        t: "p",
        v: "Once one channel is profitable and you want to scale, adding the other often makes sense. A common pattern is Google to capture existing demand and Meta to retarget visitors and reach new audiences. Do not split a small budget across both on day one. A thin budget on two platforms gives you two inconclusive tests instead of one clear answer.",
      },
      { t: "h2", v: "Common mistakes" },
      {
        t: "ul",
        v: [
          "Choosing a platform because a competitor or friend uses it, instead of looking at your own customers' behavior",
          "Comparing platforms on cost per click instead of cost per lead",
          "Switching platforms after a week, before the algorithm has enough data",
          "Running ads without conversion tracking, then guessing what worked",
          "Sending all traffic to the homepage",
        ],
      },
      {
        t: "note",
        v: "Before spending on either platform, check whether people actually search for your service. If monthly searches are near zero, start with Meta. If searches are plentiful and your margins support the clicks, start with Google. Test one platform properly before adding a second.",
      },
      {
        t: "p",
        v: "If you are unsure which fits your market, tell us what you sell and who you sell to, and we will recommend a starting channel and test budget as part of a free audit. See our [paid advertising service](/services/paid-advertising) for how we manage both platforms.",
      },
    ],
  },
  {
    slug: "how-to-track-marketing-roi-small-business",
    title: "How to track marketing ROI as a small business without a data team.",
    excerpt:
      "A practical way to see which marketing channels produce real leads and revenue: the numbers to track, the tools to use and the mistakes that hide the truth.",
    seoTitle: "How to Track Marketing ROI for Small Business",
    seoDescription:
      "Learn how to track marketing ROI as a small business: set up lead tracking, calculate cost per lead and customer, and spot which channels earn their budget.",
    date: "2026-12-13",
    readTime: "8 min read",
    category: "Digital Marketing",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/seo-pricing-guide-small-business.webp",
    content: [
      {
        t: "p",
        v: "Marketing ROI for a small business comes down to one comparison: how much a channel cost you versus how much revenue it brought in from customers you can trace back to it. You do not need a data team or expensive software to do this. You need every lead recorded with a source, every sale linked back to a lead, and the discipline to review the numbers monthly.",
      },
      { t: "h2", v: "The formula, and why it is harder than it looks" },
      {
        t: "p",
        v: "The basic formula is (revenue from the channel minus the cost of the channel) divided by the cost of the channel. If you spent $1,000 on a channel and it produced $4,000 in revenue, your ROI is 300 percent. The hard part is not the arithmetic. It is knowing that the $4,000 really came from that channel.",
      },
      {
        t: "p",
        v: "Most small businesses lose the trail between click and cash. A visitor finds you on Google, calls two days later, and the call gets logged as \"word of mouth.\" Fixing that trail is the real work of ROI tracking.",
      },
      { t: "h2", v: "The five numbers worth tracking" },
      {
        t: "ol",
        v: [
          "Leads by source: how many enquiries came from search, paid ads, social, email, referrals and direct visits",
          "Cost per lead: spend on a channel divided by leads from it",
          "Lead to customer rate: the share of leads who actually buy",
          "Cost per customer: spend on a channel divided by customers from it",
          "Revenue per customer: ideally over a year, not just the first sale",
        ],
      },
      {
        t: "p",
        v: "Cost per lead alone can mislead. A channel with cheap leads that never buy loses to a channel with expensive leads that close. Always carry the numbers through to customers and revenue.",
      },
      { t: "h2", v: "Step 1: Make every enquiry traceable" },
      {
        t: "ul",
        v: [
          "Set up Google Analytics 4 with key events for form submissions, phone clicks and bookings, and mark them as conversions",
          "Use UTM tags on every link in ads, emails and social posts so traffic is labeled by source and campaign",
          "Add a required \"How did you hear about us?\" field to contact forms, and train staff to ask the same question on calls",
          "Use call tracking numbers for paid channels if phone calls drive your sales",
        ],
      },
      {
        t: "p",
        v: "Self-reported sources and analytics will not match perfectly, and that is fine. Use both. Analytics shows the last click, while a person's answer often reveals the earlier touchpoint, such as a blog post or a social video that started the journey. Our guide to [contact form conversion](/blog/contact-form-conversion-tips) covers how to capture this without hurting completion rates.",
      },
      { t: "h2", v: "Step 2: Put leads and sales in one place" },
      {
        t: "p",
        v: "A spreadsheet works to start: date, name, source, status, deal value. As volume grows, a simple CRM does the same job with less manual work and reminds you to follow up. The key is that when a lead becomes a customer, the revenue is recorded against the original source. If you are weighing a system, read our [CRM automation guide for small business](/blog/crm-automation-small-business-guide).",
      },
      { t: "h2", v: "Step 3: Review monthly, decide quarterly" },
      {
        t: "p",
        v: "Review leads, cost and revenue by channel once a month, but avoid big decisions on one month of data. Seasonality and small sample sizes distort results, especially for slower channels. SEO and content typically take months to show returns, so judging them against paid ads on a 30-day window is unfair. For context on timelines, see [how long SEO takes](/blog/how-long-does-seo-take).",
      },
      { t: "h2", v: "Handling channels that are hard to measure" },
      {
        t: "p",
        v: "Brand awareness, social media and content rarely produce a clean last-click sale. Track their assisted impact instead: growth in branded searches, direct visits, email signups and referral mentions, plus the \"how did you hear about us\" answers. You are looking for direction and consistency, not a perfect attribution model.",
      },
      { t: "h2", v: "Common mistakes" },
      {
        t: "ul",
        v: [
          "Tracking clicks, impressions and followers instead of leads and revenue",
          "Not tracking phone calls, which are often the majority of local business leads",
          "Counting spam and unqualified enquiries as leads",
          "Cutting a channel after a few weeks before it had time to work",
          "Ignoring ad spend management fees or staff time when calculating cost",
        ],
      },
      {
        t: "note",
        v: "If your agency or freelancer reports on traffic and impressions but cannot tell you how many leads and customers they produced, ask for lead and revenue reporting before you renew. Activity is not results.",
      },
      {
        t: "p",
        v: "Good tracking pays for itself because it shows where budget is wasted and where it should grow. If you want help setting up lead tracking and reporting across your channels, [get in touch for a free audit](/contact) and we will map out what to measure first. Our [digital marketing strategy guide](/blog/digital-marketing-strategy-guide) shows how measurement fits into the wider plan.",
      },
    ],
  },
  {
    slug: "digital-marketing-agency-contract-terms",
    title: "Digital marketing agency contracts: the terms to check before you sign.",
    excerpt:
      "Contract length, ownership of accounts, reporting, cancellation and what happens to your work if you leave. A plain-English checklist for business owners.",
    seoTitle: "Marketing Agency Contract Terms to Check Before Signing",
    seoDescription:
      "What to look for in a digital marketing agency contract: account ownership, minimum terms, cancellation, reporting, fees and exit rights, explained simply.",
    date: "2026-12-15",
    readTime: "8 min read",
    category: "Digital Marketing",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/how-to-choose-a-web-design-agency.webp",
    content: [
      {
        t: "p",
        v: "Before you sign a digital marketing agency contract, check six things: who owns your accounts and data, how long the minimum term is, how you can cancel, what exactly is being delivered, how results are reported, and what happens to your assets if you leave. Most disputes with agencies trace back to a vague answer on one of these. This is general guidance, not legal advice, so have a lawyer review any large agreement.",
      },
      { t: "h2", v: "1. Who owns your accounts, data and assets" },
      {
        t: "p",
        v: "You should own your Google Ads account, Meta ad account, Google Analytics property, Search Console, Google Business Profile, domain name and website. The agency should be added as an administrator or user, not the other way around. Some agencies run ads inside their own account and keep the history, audiences and tracking data, which makes leaving painful.",
      },
      {
        t: "ul",
        v: [
          "Ask directly: \"Will every account be set up in my business name with me as owner?\"",
          "Confirm that creative, copy and landing pages you paid for transfer to you at the end",
          "Check who owns the website and hosting if the agency builds or manages it",
        ],
      },
      { t: "h2", v: "2. Minimum term and renewal" },
      {
        t: "p",
        v: "Retainers commonly run month to month, or three, six or twelve months. A short minimum is reasonable for work like SEO that needs time, since results build slowly (see [how long SEO takes](/blog/how-long-does-seo-take)). A long lock-in with no performance review point is a risk. Also look for auto-renewal clauses that roll you into another full term unless you give notice weeks in advance.",
      },
      { t: "h2", v: "3. Cancellation and notice" },
      {
        t: "p",
        v: "Find the notice period, whether it must be in writing, and any early termination fee. Thirty days is common. Be wary of contracts that require payment of the remaining term if you cancel, unless the agency has committed to specific deliverables you can verify.",
      },
      { t: "h2", v: "4. Scope: what exactly you are paying for" },
      {
        t: "p",
        v: "\"Full-service digital marketing\" means nothing without detail. The contract should list deliverables and frequency: number of blog posts, pages optimized, ad campaigns managed, reports sent, calls or meetings per month. Vague scope makes it impossible to judge whether you are getting value. Our [marketing packages and pricing guide](/blog/digital-marketing-packages-and-monthly-pricing) shows what typical retainers should include at different budgets.",
      },
      { t: "h2", v: "5. Fees, ad spend and extras" },
      {
        t: "ul",
        v: [
          "Is the management fee flat, or a percentage of ad spend?",
          "Is ad spend paid directly by you to the platform, or through the agency? Paying directly gives you transparency",
          "What counts as out of scope and billed separately, such as design, copywriting, landing pages or tools?",
          "Are there setup fees, and what do they cover?",
          "Are third-party tool costs included or passed through?",
        ],
      },
      { t: "h2", v: "6. Reporting and access to results" },
      {
        t: "p",
        v: "Agree what gets reported, how often and in what format. Reports should connect to business outcomes such as leads, calls and revenue, not just traffic and impressions. You should also have live access to your own dashboards so you never depend on the agency's summary alone. We explain what to measure in our guide to [tracking marketing ROI](/blog/how-to-track-marketing-roi-small-business).",
      },
      { t: "h2", v: "Guarantees to treat with caution" },
      {
        t: "p",
        v: "Be skeptical of guaranteed rankings, guaranteed leads or guaranteed AI citations. Search engines and AI platforms are not controlled by any agency, and honest providers promise process and transparency, not outcomes they cannot control. We cover this in [do GEO agencies guarantee AI citations](/blog/do-geo-agencies-guarantee-ai-citations). If a guarantee is offered, read what it actually requires of you and what remedy you get.",
      },
      { t: "h2", v: "Other clauses worth reading" },
      {
        t: "ul",
        v: [
          "Confidentiality and how your customer data is handled and stored",
          "Whether the agency can use your business name in case studies or portfolios",
          "Subcontracting: who actually does the work, and whether it can be outsourced",
          "Liability limits and what happens if an ad account is suspended",
          "Handover: will the agency provide documentation and access on exit?",
        ],
      },
      { t: "h2", v: "Common mistakes" },
      {
        t: "ul",
        v: [
          "Signing a twelve month contract before seeing any audit or plan",
          "Accepting verbal promises that are not written into the agreement",
          "Letting the agency register your domain or ad accounts in its own name",
          "Not asking who your day to day contact will be",
        ],
      },
      {
        t: "note",
        v: "A good agency is comfortable with you owning every account, paying ad spend directly and leaving on reasonable notice. If a contract makes exit hard, ask why before you sign.",
      },
      {
        t: "p",
        v: "If you are comparing providers, read [how to choose a digital marketing agency](/blog/how-to-choose-a-digital-marketing-agency) alongside this checklist. We start every engagement with a free audit and write scope in plain language, so [see how our SEO service works](/services/seo) or tell us what you need and we will outline a clear proposal.",
      },
    ],
  },
  {
    slug: "abandoned-cart-email-sequence-guide",
    title: "Abandoned cart emails: how to build a sequence that recovers sales.",
    excerpt:
      "A practical guide to abandoned cart email timing, what each message should say, whether to offer discounts, and the mistakes that get these emails ignored.",
    seoTitle: "Abandoned Cart Email Sequence Guide (2026)",
    seoDescription:
      "How to build an abandoned cart email sequence: timing, message by message structure, discount rules, SMS add-ons and mistakes that cost recovered sales.",
    date: "2026-12-17",
    readTime: "8 min read",
    category: "Email",
    accent: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    image: "/images/blog/email-vs-sms-marketing-small-business.webp",
    content: [
      {
        t: "p",
        v: "An abandoned cart sequence is a short series of automated emails, usually two to three, sent to shoppers who added items to a cart and left without buying. A good one reminds them what they left, answers likely objections and, only if needed, offers a small incentive. It is one of the highest-return automations an online store can set up because it targets people who already showed strong buying intent.",
      },
      { t: "h2", v: "What you need before you start" },
      {
        t: "ul",
        v: [
          "A way to capture the email address before checkout is completed, such as a checkout field, account login or an on-site popup",
          "An ecommerce platform that tracks abandoned carts, which Shopify and WooCommerce both support natively or through apps",
          "An email platform that can trigger messages from cart events",
          "Consent for marketing email where the law requires it. Rules differ by country (for example CAN-SPAM in the US, GDPR and PECR in the UK and EU, CASL in Canada), so check yours",
        ],
      },
      {
        t: "p",
        v: "If you are still choosing a platform, our comparison of [Shopify and WooCommerce](/blog/shopify-vs-woocommerce-2026) covers how each handles cart recovery and email integrations.",
      },
      { t: "h2", v: "The three-email structure" },
      { t: "h3", v: "Email 1: the reminder (within about an hour)" },
      {
        t: "p",
        v: "Send the first email soon after abandonment, while the shopper still remembers what they wanted. Keep it simple: a clear subject line, an image of the item, the name and price, and a one-click button back to the cart. Do not discount yet. Many people were simply interrupted, and giving them money for being distracted trains customers to abandon on purpose.",
      },
      { t: "h3", v: "Email 2: remove the doubts (around 24 hours later)" },
      {
        t: "p",
        v: "Most people who leave are hesitating about something specific: shipping cost, delivery time, returns, sizing or trust. Use the second email to answer those questions. Include your return policy, delivery estimate, a short review or two from real customers and a link to customer support. This email often does more work than any discount.",
      },
      { t: "h3", v: "Email 3: the last nudge (two to three days later)" },
      {
        t: "p",
        v: "The final email can add gentle urgency, such as low stock if it is true, or a modest incentive such as free shipping or a small discount. Make it the last message in the sequence. Continuing to chase beyond three emails raises unsubscribe and spam complaint rates without recovering much more.",
      },
      { t: "h2", v: "Should you offer a discount?" },
      {
        t: "p",
        v: "Sometimes, but not first. A sensible approach is to hold the incentive for the last email and consider free shipping before a percentage off, since unexpected shipping costs are a common reason for abandonment. Limit discounts to carts above a minimum value, and exclude loyal repeat customers who would have bought anyway. Test with a holdout group that gets no discount so you can see whether the incentive actually lifts sales.",
      },
      { t: "h2", v: "Writing emails that get opened and clicked" },
      {
        t: "ul",
        v: [
          "Use a plain, specific subject line that references the item or a helpful reminder, not clickbait",
          "Show the actual product image, price and variant the shopper chose",
          "Use one clear call to action button, and make it go straight to the cart",
          "Write from a real name or brand voice, with a reply-to address someone monitors",
          "Check that the email renders properly on mobile, where most opens happen",
        ],
      },
      { t: "h2", v: "Adding SMS and other channels" },
      {
        t: "p",
        v: "A text message can work well as a short reminder, but only for customers who gave explicit SMS consent, and rules for this are stricter in many regions. We compare the two in [email vs SMS marketing](/blog/email-vs-sms-marketing-small-business). For most small stores, get the email sequence working first, then test SMS as an addition.",
      },
      { t: "h2", v: "How to measure it" },
      {
        t: "p",
        v: "Track emails sent, open rate, click rate, recovered orders and recovered revenue. Open rates are less reliable than they used to be because of mail privacy features, so weigh clicks and revenue more heavily. Review performance every month and test one change at a time, such as subject line, send timing or the incentive in the last email. For broader email practices, see our [email marketing best practices](/blog/email-marketing-best-practices).",
      },
      { t: "h2", v: "Common mistakes" },
      {
        t: "ul",
        v: [
          "Offering a discount in the very first email",
          "Sending too many emails or continuing the sequence indefinitely",
          "Not excluding people who already completed their purchase from later emails",
          "Broken cart links that land on an empty cart or a logged-out page",
          "Ignoring mobile layout and slow-loading images",
          "Skipping legal consent and unsubscribe requirements",
        ],
      },
      {
        t: "note",
        v: "Always test the full flow yourself before launch. Abandon a cart on your own store, wait for each email, and confirm the cart contents, links, images and unsubscribe all work. A broken recovery email costs you the sale and your credibility.",
      },
      {
        t: "p",
        v: "Cart recovery is a small automation with a large payoff once it is set up properly and connected to your store and customer data. If you want help building and testing a sequence for your shop, tell us your platform and we can map it out in a free audit of your [CRM and email automation](/services/crm-automation) setup.",
      },
    ],
  },
];
