export interface CaseStudy {
  slug: string;
  num: string;
  title: string;
  client: string;
  industry: string;
  category: "Paid Acquisition" | "Brand & Reach" | "SEO & Local" | "Creative & Reels";
  visualType: "admissions-funnel" | "ads-dashboard" | "finance-metrics" | "textile-growth" | "seo-chart" | "creative-reels";
  accent: string;
  channels: string[];
  metrics: { value: string; label: string }[];
  summary: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  deliverables: string[];
  outcomeNote: string;
}

export interface ServicePillar {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  whatsIncluded: string[];
  process: { step: string; title: string; detail: string }[];
  goodFitFor: string[];
  tools: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  isCurrent?: boolean;
}

export const siteConfig = {
  brandName: "Kannan Digital",
  personName: "Kannan S",
  role: "Digital Marketing Manager & Performance Specialist",
  tagline: "Strategy. Creativity. Measurable Growth.",
  location: "Kothanur, Bangalore, Karnataka, India",
  email: "kannan.digitalmarketer@gmail.com",
  phone: "+91 93604 35632",
  phoneHref: "tel:+919360435632",
  whatsappHref:
    "https://wa.me/919360435632?text=Hi%20Kannan%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20growth%20marketing.",
  linkedinHref: "https://www.linkedin.com/search/results/all/?keywords=Kannan%20S%20Digital%20Marketer",
  languages: ["Tamil (Native)", "English (Fluent)", "Telugu (Conversational)"],
};

export const heroMetrics = [
  { value: 13, suffix: "M+", label: "Ad Impressions Delivered" },
  { value: 60, suffix: "+", label: "Campaigns Managed" },
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 2000, suffix: "+", label: "Students Trained" },
];

export const brands = [
  { name: "Ebenezer Group of Institutions", sector: "Higher Education", badge: "EGI" },
  { name: "YES College", sector: "Education", badge: "YES" },
  { name: "Zenvayal Pvt. Ltd.", sector: "Technology & Services", badge: "ZEN" },
  { name: "JMJ Jewellers", sector: "Jewellery & Retail", badge: "JMJ" },
  { name: "Astroblack Technologies", sector: "Software & Digital", badge: "AST" },
  { name: "Unavify", sector: "Digital Platform", badge: "UNV" },
  { name: "Wearz", sector: "Apparel & Commerce", badge: "WRZ" },
  { name: "Edblack", sector: "EdTech", badge: "EDB" },
];

export const services: ServicePillar[] = [
  {
    slug: "paid-media",
    num: "01",
    title: "Performance Paid Media",
    shortTitle: "Meta & Google Ads",
    tagline: "Full-funnel paid acquisition engineered for qualified leads and predictable CAC.",
    description:
      "End-to-end Meta Ads and Google Search/Display management—from audience architecture and creative split-testing to WhatsApp/CRM lead routing and ROAS optimization.",
    highlights: [
      "Meta Ads & Lead Form / WhatsApp Funnels",
      "Google Search, Display & High-Intent Capture",
      "Retargeting & Weekly CPL/ROAS Optimization",
    ],
    whatsIncluded: [
      "Account audit, pixel/CAPI & conversion tracking setup",
      "Audience segmentation (broad, lookalike, interest & remarketing)",
      "Multi-variant ad copy and creative hook testing",
      "Landing page & lead-form friction optimization",
      "Weekly pacing, CPL, and conversion reporting",
    ],
    process: [
      { step: "01", title: "Audit & Funnel Map", detail: "Review historical ad data, unit economics, and conversion leaks." },
      { step: "02", title: "Tracking & Structure", detail: "Configure clean Meta Pixel/CAPI, GA4 events, and UTM governance." },
      { step: "03", title: "Creative & Copy Launch", detail: "Deploy 3–5 distinct visual hooks and intent-matched ad sets." },
      { step: "04", title: "Scale Winners", detail: "Kill underperformers early and shift budget to lowest-CPL pockets." },
    ],
    goodFitFor: [
      "Colleges & institutions scaling seasonal admissions inquiries",
      "Local & regional brands wanting qualified WhatsApp/call leads",
      "E-commerce & retail stores growing festive and evergreen sales",
    ],
    tools: ["Meta Ads Manager", "Google Ads", "Meta Pixel & CAPI", "Google Tag Manager", "GA4"],
  },
  {
    slug: "seo",
    num: "02",
    title: "Search & Local Growth",
    shortTitle: "SEO & Google Business",
    tagline: "Capture high-intent organic search demand and dominate local map packs.",
    description:
      "Unified technical SEO, content structure, and Google Business Profile optimization so customers actively searching for your services find and trust you first.",
    highlights: [
      "On-Page & Technical SEO Architecture",
      "Google Business Profile & Local Map Ranking",
      "High-Intent Service & Location Page Strategy",
    ],
    whatsIncluded: [
      "Keyword intent mapping for service and regional queries",
      "Title, meta, schema, internal linking, and speed hygiene",
      "Google Business Profile optimization, categories & posting cadence",
      "Local citation consistency and review growth workflows",
      "Search Console impressions, clicks & ranking reports",
    ],
    process: [
      { step: "01", title: "Technical & Local Audit", detail: "Identify crawl issues, keyword gaps, and map-pack opportunities." },
      { step: "02", title: "On-Page Restructure", detail: "Optimize landing pages around commercial and local search intent." },
      { step: "03", title: "GBP Authority", detail: "Upgrade photos, services, Q&A, and local posting signals." },
      { step: "04", title: "Compound & Measure", detail: "Track non-branded clicks, calls, and direction requests monthly." },
    ],
    goodFitFor: [
      "Institutions & clinics competing in Bangalore / Tamil Nadu search",
      "Multi-location service businesses relying on calls & walk-ins",
      "B2B & SaaS startups reducing dependency on paid ads alone",
    ],
    tools: ["Google Search Console", "Google Business Profile", "SEMrush", "GA4", "PageSpeed Insights"],
  },
  {
    slug: "social-media",
    num: "03",
    title: "Social Strategy & Content",
    shortTitle: "Social & Content Systems",
    tagline: "Turn brand channels into consistent trust engines that support paid conversion.",
    description:
      "Structured content pillars, editorial calendars, and community positioning built to warm up prospects before they ever click an ad.",
    highlights: [
      "Monthly Content Pillars & Editorial Calendars",
      "Founder, Campus & Brand Storytelling",
      "Organic-to-Paid Funnel Alignment",
    ],
    whatsIncluded: [
      "Channel positioning & visual tone guidelines",
      "Weekly content calendar across Instagram, LinkedIn & Facebook",
      "Hook-driven captions, carousel outlines & campaign themes",
      "Engagement tracking & top-performing format analysis",
    ],
    process: [
      { step: "01", title: "Audience & Brand Voice", detail: "Define content pillars aligned with buyer questions and objections." },
      { step: "02", title: "Calendar & Scripting", detail: "Plan monthly mix of educational, proof, and offer posts." },
      { step: "03", title: "Publish & Amplify", detail: "Coordinate organic posting with paid boost of top performers." },
      { step: "04", title: "Iterate on Retention", detail: "Double down on saves, shares, and profile-to-DM actions." },
    ],
    goodFitFor: [
      "Growing brands lacking consistent social presence or direction",
      "Educational institutions showcasing campus life & student outcomes",
      "Founders and B2B teams building authority alongside paid campaigns",
    ],
    tools: ["Meta Business Suite", "Instagram Insights", "LinkedIn", "Notion", "Canva"],
  },
  {
    slug: "creative-reels",
    num: "04",
    title: "Ad Creatives & Reels Production",
    shortTitle: "Design & Video Reels",
    tagline: "Scroll-stopping static posters and short-form Reels engineered for ad performance.",
    description:
      "Performance-minded graphic design and fast-paced Reels editing crafted specifically to win the first 3 seconds and lower acquisition costs.",
    highlights: [
      "Conversion-Focused Static Ad & Poster Design",
      "High-Retention Promotional Reels & Shorts",
      "Hook Variations for Creative Fatigue Prevention",
    ],
    whatsIncluded: [
      "Campaign key visuals, festive offers & admissions posters",
      "9:16 Reels editing with kinetic captions, pacing & sound design",
      "Multiple hook/thumbnail variants for Meta & YouTube testing",
      "Brand-consistent templates for rapid weekly turnaround",
    ],
    process: [
      { step: "01", title: "Angle & Hook Brief", detail: "Craft visual angles rooted in customer pain points and offers." },
      { step: "02", title: "Design & Edit", detail: "Produce clean high-contrast statics and punchy short-form cuts." },
      { step: "03", title: "Format Adaptation", detail: "Export native ratios for Feeds, Stories, Reels, and Display." },
      { step: "04", title: "Creative Refresh", detail: "Iterate winning frames based on thumbstop ratio and CTR." },
    ],
    goodFitFor: [
      "Ad accounts suffering from creative fatigue and rising CPMs",
      "Jewellery, fashion, and retail brands launching seasonal collections",
      "Institutions and startups needing campaign creatives without agency lag",
    ],
    tools: ["Adobe Premiere Pro", "CapCut", "Canva Pro", "Photoshop", "Figma"],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "admissions",
    num: "01",
    title: "Multi-Institution Admissions Lead Engine",
    client: "Ebenezer Group of Institutions · YES College",
    industry: "Higher Education",
    category: "Paid Acquisition",
    visualType: "admissions-funnel",
    accent: "#D4AF7A",
    channels: ["Meta Ads", "Google Search", "WhatsApp Funnel", "Video Reels"],
    metrics: [
      { value: "4", label: "Institutions Scaled" },
      { value: "Multi-Channel", label: "Meta + Google + Reels" },
      { value: "Full-Funnel", label: "Ad to Counseling CRM" },
    ],
    summary:
      "Directed multi-institution digital admissions campaigns across Ebenezer Group of Institutions, YES College, Poornaa Pragna Institute of Nursing, and Livingstone Foundation College of Nursing.",
    challenge:
      "Admissions cycles are highly seasonal with intense regional competition across Bangalore and neighboring states. Campaigns needed steady, counselor-ready inquiries rather than low-intent form fills.",
    strategy: [
      "Segmented campaigns by course program (Nursing, Allied Health, Degree) with program-specific messaging.",
      "Paired high-intent Google Search ads with Meta Lead & WhatsApp click-to-chat creatives.",
      "Used campus walkthrough Reels and student-focused visual creatives to build parent & student trust.",
    ],
    execution: [
      "Structured regional geo-targeting and vernacular-friendly creative hooks.",
      "Aligned lead capture forms with rapid counselor follow-up workflows.",
      "Continuously rotated static posters and Reels hooks to prevent seasonal ad fatigue.",
    ],
    deliverables: [
      "Multi-campus paid media architecture",
      "Program-specific landing & lead form flows",
      "Admissions posters & promotional Reels",
      "Weekly pacing & lead quality review",
    ],
    outcomeNote:
      "Sustained multi-institution inquiry flow across peak admissions windows with unified creative and performance execution.",
  },
  {
    slug: "jewellery-brand-reach",
    num: "02",
    title: "High-Reach Jewellery Brand & Festive Campaigns",
    client: "JMJ Jewellers, Salem",
    industry: "Jewellery & Retail",
    category: "Brand & Reach",
    visualType: "ads-dashboard",
    accent: "#E5C185",
    channels: ["Meta Ads", "Creative Testing", "Campaign Posters"],
    metrics: [
      { value: "3.3M+", label: "Unique Reach" },
      { value: "3.5M+", label: "Ad Impressions" },
      { value: "697+", label: "Direct Link Clicks" },
    ],
    summary:
      "Scaled regional jewellery brand visibility and festive collection discovery through disciplined Meta Ads creative testing and high-craft promotional posters.",
    challenge:
      "Standing out in a crowded regional jewellery market where generic product posts fail to hold attention or drive store/inquiry intent.",
    strategy: [
      "Designed collection-led static posters and video hooks tailored to festive and bridal buyers.",
      "Tested multiple audience clusters across Salem and surrounding districts to maximize efficient reach.",
      "Balanced broad awareness frequency with click-focused engagement ads.",
    ],
    execution: [
      "Produced festive and gold-scheme campaign creatives in-house for fast turnaround.",
      "Monitored frequency caps and creative CTR to swap low-performing placements quickly.",
    ],
    deliverables: [
      "Meta Ads campaign architecture",
      "Festive & bridal poster suites",
      "Audience & creative A/B testing logs",
    ],
    outcomeNote:
      "Delivered 3.3M+ reach, 3.5M+ impressions, and 697+ clicks across regional Meta campaigns.",
  },
  {
    slug: "finance-lead-engine",
    num: "03",
    title: "Segmented Finance Lead Generation Scale",
    client: "Financial Services Client",
    industry: "Finance",
    category: "Paid Acquisition",
    visualType: "finance-metrics",
    accent: "#34D399",
    channels: ["Meta Message Ads", "Audience Segmentation", "Retargeting"],
    metrics: [
      { value: "5.1M+", label: "Total Reach" },
      { value: "9.7M+", label: "Impressions" },
      { value: "2-Tier", label: "Prospect + Retargeting" },
    ],
    summary:
      "Built high-volume Meta awareness and message-led lead generation campaigns with segmented audience funnels for financial services.",
    challenge:
      "Financial products face strict ad compliance rules and high audience skepticism, requiring clear messaging and careful segmentation to maintain delivery efficiency.",
    strategy: [
      "Separated cold awareness education from warm message-campaign conversion sets.",
      "Built segmented audience buckets based on demographics and engagement signals.",
    ],
    execution: [
      "Launched compliant ad copy paired with clean informational creatives.",
      "Scaled winning ad sets while keeping cost-per-impression efficient across 9.7M+ impressions.",
    ],
    deliverables: [
      "Segmented Meta Ads structure",
      "Message-flow conversation starters",
      "Retargeting audience pools",
    ],
    outcomeNote:
      "Generated 5.1M+ reach and 9.7M+ impressions while maintaining steady inbound message volume.",
  },
  {
    slug: "textile-ecommerce-growth",
    num: "04",
    title: "Textile Traffic & Retargeting Funnel",
    client: "Wearz & Textile Clients",
    industry: "Textiles & Apparel",
    category: "Paid Acquisition",
    visualType: "textile-growth",
    accent: "#60A5FA",
    channels: ["Meta Traffic Ads", "Retargeting", "Product Creatives"],
    metrics: [
      { value: "105K+", label: "Targeted Reach" },
      { value: "121K+", label: "Impressions" },
      { value: "Full-Loop", label: "Catalog Retargeting" },
    ],
    summary:
      "Drove qualified store traffic and repeat product visibility for apparel and textile brands using performance campaigns and warm retargeting.",
    challenge:
      "Apparel shoppers rarely convert on first touch—requiring cohesive product visuals and warm follow-up ads to bring window-shoppers back.",
    strategy: [
      "Paired product-focused acquisition ads with dynamic warm retargeting.",
      "Refined creative framing around fabric quality, styling, and seasonal drops.",
    ],
    execution: [
      "Set up custom engagement audiences for page and post interactors.",
      "Optimized placements for mobile feed and Stories discovery.",
    ],
    deliverables: [
      "Traffic & retargeting campaign setup",
      "Product showcase visual creatives",
      "Placement & audience insights",
    ],
    outcomeNote:
      "Generated 105K+ reach and 121K+ impressions with structured warm retargeting.",
  },
  {
    slug: "search-local-visibility",
    num: "05",
    title: "Search & Local Discovery Optimization",
    client: "Education & Regional Service Brands",
    industry: "Education & Local SMB",
    category: "SEO & Local",
    visualType: "seo-chart",
    accent: "#A78BFA",
    channels: ["On-Page SEO", "Google Business Profile", "Search Console"],
    metrics: [
      { value: "Local Pack", label: "GBP Optimization" },
      { value: "On-Page", label: "Intent Mapping" },
      { value: "Organic", label: "Zero-Ad-Spend Calls" },
    ],
    summary:
      "Improved regional search presence and Google Maps discoverability through clean on-page SEO fundamentals and active Google Business Profile management.",
    challenge:
      "Local prospects searching high-intent terms like college courses or regional services were landing on competitors due to unoptimized listings and thin page metadata.",
    strategy: [
      "Mapped commercial and regional keywords to dedicated service/program sections.",
      "Standardized Google Business Profile categories, service lists, photos, and update cadence.",
    ],
    execution: [
      "Audited Search Console coverage, title tags, heading structure, and local citations.",
      "Aligned organic landing copy with paid search queries to improve Quality Score too.",
    ],
    deliverables: [
      "Keyword & technical SEO audit",
      "On-page copy & metadata updates",
      "Google Business Profile playbook",
    ],
    outcomeNote:
      "Strengthened non-paid search visibility and local discovery across Bangalore & Tamil Nadu service queries.",
  },
  {
    slug: "social-creative-reels",
    num: "06",
    title: "Social Strategy, Posters & Reels Systems",
    client: "Zenvayal · AstroBlack · Ebenezer Group",
    industry: "Tech & Education",
    category: "Creative & Reels",
    visualType: "creative-reels",
    accent: "#F472B6",
    channels: ["Instagram Reels", "Graphic Design", "Content Strategy"],
    metrics: [
      { value: "3+ Brands", label: "Active Creative Systems" },
      { value: "9:16 Reels", label: "Hook-First Edits" },
      { value: "End-to-End", label: "Script to Export" },
    ],
    summary:
      "Built consistent social content calendars, promotional Reels, and high-contrast campaign posters uniting brand storytelling with performance hooks.",
    challenge:
      "In-house teams often treat design and performance separately—resulting in pretty posts that don't convert or hard-sell ads that feel generic.",
    strategy: [
      "Combined brand-safe visual systems with performance copywriting principles.",
      "Scripted and edited short-form Reels built around a 3-second visual/caption hook.",
    ],
    execution: [
      "Managed monthly content calendars for Zenvayal, AstroBlack, and institutional channels.",
      "Delivered multi-ratio assets ready for organic publishing and paid amplification.",
    ],
    deliverables: [
      "Monthly social content calendars",
      "Reels editing & motion captions",
      "Campaign poster & carousel systems",
    ],
    outcomeNote:
      "Elevated brand consistency and creative turnaround across tech, education, and freelance engagements.",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Audit & Research",
    desc: "Diagnose account leaks, competitor positioning, and unit economics before spending a rupee.",
  },
  {
    num: "02",
    title: "Channel Strategy",
    desc: "Map the right mix of Meta, Google Search, SEO, and WhatsApp funnels to your buyer journey.",
  },
  {
    num: "03",
    title: "Creative & Launch",
    desc: "Produce scroll-stopping posters, Reels, and intent-matched copy across clean campaign tiers.",
  },
  {
    num: "04",
    title: "Track & Attribute",
    desc: "Verify Pixel/CAPI, GA4 events, and UTM hygiene so every lead ties back to its source.",
  },
  {
    num: "05",
    title: "Optimise & Scale",
    desc: "Cut wasted spend weekly, refresh creative hooks, and scale winning audience pockets.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "Nov 2025 — Present",
    role: "Digital Marketing Manager",
    company: "Ebenezer Group of Institutions",
    location: "Bangalore, India",
    summary:
      "Leading digital growth and admissions marketing across multiple institutions including YES College, Poornaa Pragna Institute of Nursing, and Livingstone Foundation College of Nursing.",
    highlights: [
      "Directing full-funnel Meta Ads, Google Search, SEO, and Reels production for admissions.",
      "Coordinating creative, content, and counseling teams for high-intent inquiry conversion.",
    ],
    tags: ["Team Leadership", "Meta Ads", "Google Ads", "Admissions Growth"],
    isCurrent: true,
  },
  {
    period: "Jul 2025 — Oct 2025",
    role: "Digital Marketing Trainer (Part-Time)",
    company: "Naan Mudhalvan Scheme",
    location: "Tamil Nadu",
    summary:
      "Trained 2,000+ college students in practical digital marketing—covering Meta Ads, Google Ads, SEO fundamentals, and campaign execution.",
    highlights: [
      "Delivered hands-on workshops translating real agency workflows into student-ready skills.",
      "Mentored cohorts on live campaign structure, analytics, and career readiness.",
    ],
    tags: ["2,000+ Students Trained", "Curriculum Delivery", "Mentorship"],
  },
  {
    period: "Dec 2024 — Nov 2025",
    role: "Digital Marketing Executive",
    company: "Zenvayal Pvt. Ltd.",
    location: "India",
    summary:
      "Executed multi-channel performance marketing, SEO, and social content strategies for Zenvayal and AstroBlack.",
    highlights: [
      "Built paid acquisition and organic social systems across B2B and tech verticals.",
      "Managed campaign optimization, creative briefs, and lead reporting.",
    ],
    tags: ["Performance Marketing", "SEO", "Social Strategy", "AstroBlack"],
  },
  {
    period: "Jun 2024 — Oct 2024",
    role: "Digital Marketing Executive",
    company: "JMJ Jewellers",
    location: "Salem, Tamil Nadu",
    summary:
      "Spearheaded regional brand awareness and festive campaigns generating 3.3M+ reach and 3.5M+ impressions through Meta Ads and custom creatives.",
    highlights: [
      "Designed campaign creatives and split-tested regional audience clusters.",
      "Tracked reach, engagement, and store-inquiry performance across festive launches.",
    ],
    tags: ["3.3M+ Reach", "Meta Ads", "Creative Direction"],
  },
  {
    period: "2022 — Present",
    role: "Freelance Digital Marketer & Content Creator",
    company: "Kannan Digital (Independent)",
    location: "Bangalore & Remote",
    summary:
      "Partnered with 60+ client campaigns across 8+ industries—spanning education, jewellery, finance, healthcare, textiles, GPS tracking, dash cams, and videography.",
    highlights: [
      "Delivered end-to-end ad management, lead funnels, SEO, posters, and Reels.",
      "Achieved 5.1M+ reach (9.7M+ impressions) in finance and 105K+ reach in textile campaigns.",
    ],
    tags: ["60+ Campaigns", "8+ Industries", "Full-Stack Growth"],
    isCurrent: true,
  },
  {
    period: "2022 — 2024",
    role: "Client Operations Executive",
    company: "Mahendra Next Wealth IT India Pvt. Ltd.",
    location: "Tamil Nadu",
    summary:
      "Managed client operations, structured communication workflows, and process adherence—building the analytical rigor behind current marketing leadership.",
    highlights: [
      "Maintained high SLA accuracy and stakeholder coordination in an IT operations environment.",
    ],
    tags: ["Client Operations", "Process Rigor", "Reporting"],
  },
];

export const education = [
  {
    degree: "MBA — Marketing Management",
    institution: "Alagappa University",
    period: "2025 — 2027",
  },
  {
    degree: "B.Com (Bachelor of Commerce)",
    institution: "Mahendra Arts & Science College",
    period: "2019 — 2022",
  },
];

export const certifications = [
  { title: "Digital Marketing Certification", issuer: "GUVI Zen Class", focus: "Performance, SEO & Analytics" },
  { title: "Digital Marketing Specialization", issuer: "IPCS Global Institute", focus: "Paid Media & Campaign Strategy" },
  { title: "Meta Ads & Blueprint Ecosystem", issuer: "Meta", focus: "Audience Architecture & CAPI" },
  { title: "Google Ads & Analytics (GA4)", issuer: "Google", focus: "Search Intent & Conversion Tracking" },
];

export const toolkitCategories = [
  {
    id: "performance",
    label: "Performance Ads",
    headline: "Built to lower CPL and scale profitable acquisition.",
    description:
      "Hands-on media buying across Meta and Google ecosystems—structuring campaigns cleanly so algorithms optimize toward real business outcomes.",
    tools: ["Meta Ads Manager", "Google Ads (Search & Display)", "Meta Pixel & CAPI", "Audience Segmentation", "A/B Creative Testing", "Retargeting Funnels"],
  },
  {
    id: "seo",
    label: "SEO & Local",
    headline: "Capture ready-to-buy searchers without paying for every click.",
    description:
      "Practical technical hygiene, search intent mapping, and Google Business Profile optimization built for regional and service-based visibility.",
    tools: ["Google Search Console", "Google Business Profile", "On-Page & Schema SEO", "Keyword Intent Mapping", "Local Map Pack Strategy", "SEMrush"],
  },
  {
    id: "creative",
    label: "Creative & Video",
    headline: "Creative is the lever that makes media buying work.",
    description:
      "Rapid design and short-form video production focused on thumbstop hooks, clear value props, and visual consistency across placements.",
    tools: ["Adobe Premiere Pro", "Canva Pro", "CapCut", "Photoshop", "9:16 Reels Storytelling", "Carousel & Poster Systems"],
  },
  {
    id: "analytics",
    label: "Analytics & CRO",
    headline: "Decisions driven by attribution, not guesswork.",
    description:
      "Clean tracking infrastructure from click to WhatsApp or CRM lead—giving stakeholders clear visibility into cost, volume, and funnel drop-offs.",
    tools: ["Google Analytics 4 (GA4)", "Google Tag Manager", "UTM Governance", "Lead Funnel Audits", "Looker / Reporting Sheets", "Landing Page UX"],
  },
];

export const impactHighlights = [
  {
    tag: "Institutional Leadership",
    metric: "4+ Campuses Unified",
    title: "Ebenezer Group & YES College",
    detail:
      "Centralized paid media, creative production, and admissions tracking across multiple nursing and degree institutions—replacing scattered vendor work with one accountable growth engine.",
  },
  {
    tag: "Verified Ad Scale",
    metric: "13M+ Impressions",
    title: "Finance, Jewellery & Textile Verticals",
    detail:
      "Delivered 9.7M+ impressions in finance lead campaigns, 3.5M+ impressions for JMJ Jewellers, and structured retargeting funnels across 60+ freelance client campaigns.",
  },
  {
    tag: "Education & Mentorship",
    metric: "2,000+ Students Trained",
    title: "Naan Mudhalvan Digital Marketing Trainer",
    detail:
      "Selected to train 2,000+ students in practical Meta Ads, Google Ads, and SEO execution—proving mastery by teaching real-world campaign mechanics clearly.",
  },
];
