export interface ClientLogo {
  name: string;
  sector: string;
  engagementNote: string;
  logoPath: string;
  alt: string;
}

export interface PendingClient {
  name: string;
  sector: string;
  engagementNote: string;
}

export interface ServiceItem {
  slug: string;
  num: string;
  iconKey:
    | "meta"
    | "google"
    | "seo"
    | "social"
    | "design"
    | "video"
    | "content"
    | "leads";
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  whatsIncluded: string[];
  process: { step: string; title: string; detail: string }[];
  goodFitFor: string[];
  tools: string[];
}

export interface CaseStudyItem {
  slug: string;
  num: string;
  title: string;
  client: string;
  industry: string;
  category:
    | "Paid Acquisition"
    | "Brand & Reach"
    | "SEO & Local"
    | "Creative & Social";
  clientLogos: { src: string; alt: string }[];
  galleryImages: { src: string; alt: string; caption: string }[];
  platforms: string[];
  verifiedMetrics: { value: string; label: string }[];
  summary: string;
  clientBackground: string;
  objective: string;
  challenges: string;
  strategy: string[];
  execution: string[];
  deliverables: string[];
  resultNote: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  statusBadge?: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
  isEditableStatus?: boolean;
}

export const siteConfig = {
  brandName: "Kannan Digital",
  brandMark: "KD",
  brandDescriptor: "Performance & Growth",
  personName: "Kannan S",
  positioning:
    "Digital Marketing Manager | Performance Marketing Specialist | Creative Strategist",
  location: "Bangalore, Karnataka, India",
  email: "kannan.digitalmarketer@gmail.com",
  phone: "+91 93604 35632",
  phoneHref: "tel:+919360435632",
  whatsappHref:
    "https://wa.me/919360435632?text=Hi%20Kannan%2C%20I%20visited%20your%20Kannan%20Digital%20portfolio%20and%20would%20like%20to%20discuss%20growth%20marketing.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://kannan-portfolio-zeta.vercel.app",
  portraitSrc: "/images/kannan-portrait.webp",
  avatarSrc: "/images/kannan-avatar.webp",
  resumePdfHref: "/Kannan-S-Resume.pdf",
  languages: ["Tamil (Native)", "English (Fluent)", "Telugu (Conversational)"],
};

export const heroStats = [
  {
    value: "13M+",
    label: "Combined Campaign Impressions",
    detail: "Finance (9.7M+), JMJ Jewellers (3.5M+) & Wearz/Textile (121K+)",
  },
  {
    value: "60+",
    label: "Campaigns Managed",
    detail: "Freelance, agency & institutional execution since 2022",
  },
  {
    value: "4+",
    label: "Years of Combined Experience",
    detail: "Freelance, Operations & Training since 2022 · 2+ Years Dedicated In-house",
  },
  {
    value: "2,000+",
    label: "Students Trained",
    detail: "Naan Mudhalvan Scheme Digital Marketing Trainer",
  },
];

// 8 Original Client Logos Recovered & Verified in /public/images/logos/
export const verifiedLogoClients: ClientLogo[] = [
  {
    name: "Ebenezer Group of Institutions",
    sector: "Higher Education",
    engagementNote: "Admissions & Multi-Campus Growth",
    logoPath: "/images/logos/ebenezer.webp",
    alt: "Ebenezer Group of Institutions original logo",
  },
  {
    name: "Livingstone Foundation College of Nursing",
    sector: "Nursing & Healthcare Education",
    engagementNote: "Admissions Campaign Support",
    logoPath: "/images/logos/livingstone.webp",
    alt: "Livingstone Foundation College of Nursing original logo",
  },
  {
    name: "Zenvayal",
    sector: "Technology & Services",
    engagementNote: "Social Strategy & Lead Campaigns",
    logoPath: "/images/logos/zenvayal.webp",
    alt: "Zenvayal original logo",
  },
  {
    name: "Astroblack Technologies",
    sector: "Software & Digital",
    engagementNote: "Content & Creative Execution",
    logoPath: "/images/logos/astroblack.webp",
    alt: "Astroblack Technologies original logo",
  },
  {
    name: "JMJ Jewellers",
    sector: "Jewellery & Retail",
    engagementNote: "3.3M+ Reach · 3.5M+ Impressions",
    logoPath: "/images/logos/jmj-jewellers.webp",
    alt: "JMJ Jewellers original logo",
  },
  {
    name: "Unavify",
    sector: "Digital Platform",
    engagementNote: "Brand & Campaign Support",
    logoPath: "/images/logos/unavify.webp",
    alt: "Unavify original logo",
  },
  {
    name: "Wearz",
    sector: "Apparel & Textiles",
    engagementNote: "105K+ Reach · Retargeting Funnels",
    logoPath: "/images/logos/wearz.webp",
    alt: "Wearz original logo",
  },
  {
    name: "Edblack",
    sector: "EdTech",
    engagementNote: "Digital Marketing Engagement",
    logoPath: "/images/logos/edblack.webp",
    alt: "Edblack original logo",
  },
];

// Additional Verified Clients (awaiting original logo files from Kannan — no fake logos generated)
export const pendingLogoClients: PendingClient[] = [
  {
    name: "YES College",
    sector: "Higher Education",
    engagementNote: "Admissions Marketing",
  },
  {
    name: "Magizhmathi",
    sector: "Brand Engagement",
    engagementNote: "Digital Marketing",
  },
  {
    name: "Virtuhive",
    sector: "Technology & Services",
    engagementNote: "Performance & Growth",
  },
  {
    name: "Sakthi Crackers",
    sector: "Seasonal Retail",
    engagementNote: "Campaign Marketing",
  },
  {
    name: "Surya Cabs",
    sector: "Local Mobility",
    engagementNote: "Lead & Local Visibility",
  },
  {
    name: "Zorba Estates",
    sector: "Real Estate",
    engagementNote: "Lead Generation",
  },
];

export const services: ServiceItem[] = [
  {
    slug: "meta-ads",
    num: "01",
    iconKey: "meta",
    title: "Meta Ads & Performance Marketing",
    shortTitle: "Meta Ads",
    tagline:
      "Full-funnel Facebook & Instagram acquisition engineered for qualified leads and brand scale.",
    description:
      "Structured prospecting, creative testing, WhatsApp/Instant Form funnels, and warm retargeting inside Meta Ads Manager.",
    deliverables: [
      "Audience architecture & Pixel / CAPI setup",
      "Creative hook & copy split-testing",
      "Weekly CPL, reach & pacing optimization",
    ],
    whatsIncluded: [
      "Campaign structure across cold, warm, and retargeting tiers",
      "Lead form, website conversion, and Click-to-WhatsApp funnels",
      "Meta Pixel & Conversion API verification",
      "Creative fatigue monitoring and weekly budget reallocation",
    ],
    process: [
      { step: "01", title: "Account & Funnel Audit", detail: "Identify wasted spend, overlap, and tracking gaps." },
      { step: "02", title: "Audience & Offer Map", detail: "Align regional, lookalike, and interest clusters to your offer." },
      { step: "03", title: "Creative Matrix Launch", detail: "Deploy multiple static and Reel hooks for fast winner discovery." },
      { step: "04", title: "Scale Winners", detail: "Shift budget toward lowest-cost, highest-intent ad sets." },
    ],
    goodFitFor: [
      "Colleges & institutions running seasonal admissions drives",
      "Jewellery, retail, and D2C brands scaling festive & evergreen demand",
      "Service businesses wanting predictable WhatsApp & call inquiries",
    ],
    tools: ["Meta Ads Manager", "Meta Pixel & CAPI", "Instagram & Facebook Placements", "GA4"],
  },
  {
    slug: "google-ads",
    num: "02",
    iconKey: "google",
    title: "Google Ads",
    shortTitle: "Google Ads",
    tagline:
      "Capture high-intent searchers actively looking for your courses, products, or services.",
    description:
      "Intent-segmented Google Search & Display campaigns with tight negative-keyword hygiene and conversion tracking.",
    deliverables: [
      "High-intent keyword & match-type architecture",
      "Responsive search ad copy & extensions",
      "Conversion tracking & search-term pruning",
    ],
    whatsIncluded: [
      "Commercial keyword research and negative keyword lists",
      "Tightly themed ad groups matched to landing sections",
      "Google Tag Manager & Google Ads conversion verification",
      "Weekly bid, Quality Score, and search-term optimization",
    ],
    process: [
      { step: "01", title: "Search Intent Mapping", detail: "Separate high-intent buyer terms from broad informational clicks." },
      { step: "02", title: "Campaign Build", detail: "Structure exact/phrase ad groups with tailored ad extensions." },
      { step: "03", title: "Tracking Setup", detail: "Track calls, form submissions, and WhatsApp clicks cleanly." },
      { step: "04", title: "Search Term Pruning", detail: "Cut irrelevant queries weekly to protect ad spend." },
    ],
    goodFitFor: [
      "Educational institutions targeting course & location searches",
      "Real estate, healthcare, and local service providers",
      "B2B teams capturing active solution demand",
    ],
    tools: ["Google Ads", "Google Tag Manager", "Google Keyword Planner", "GA4"],
  },
  {
    slug: "seo-gbp",
    num: "03",
    iconKey: "seo",
    title: "SEO & Google Business Profile",
    shortTitle: "SEO & GBP",
    tagline:
      "Compound organic search visibility and dominate local Google Maps discovery.",
    description:
      "Technical SEO, on-page keyword optimization, and Google Business Profile management built to drive inbound calls without ongoing ad spend.",
    deliverables: [
      "Technical & on-page SEO optimization",
      "Google Business Profile local map ranking",
      "Search Console tracking & intent pages",
    ],
    whatsIncluded: [
      "Site metadata, heading hierarchy, internal links & schema markup",
      "Local keyword optimization for Bangalore & regional searches",
      "Google Business Profile categories, services, posts & review workflows",
      "Google Search Console indexing & query performance tracking",
    ],
    process: [
      { step: "01", title: "Crawl & Local Audit", detail: "Spot technical blockers, duplicate titles, and GBP gaps." },
      { step: "02", title: "On-Page Restructure", detail: "Align pages to real commercial and local search queries." },
      { step: "03", title: "GBP Authority", detail: "Optimize business profile details, media, and regular updates." },
      { step: "04", title: "Measure & Compound", detail: "Track impressions, map actions, and non-branded clicks." },
    ],
    goodFitFor: [
      "Institutions, clinics, and local businesses competing on Google Maps",
      "Brands wanting sustainable organic leads alongside paid campaigns",
    ],
    tools: ["Google Search Console", "Google Business Profile", "GA4", "Technical SEO"],
  },
  {
    slug: "social-media",
    num: "04",
    iconKey: "social",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    tagline:
      "Consistent brand storytelling and platform presence that builds trust before the click.",
    description:
      "End-to-end Instagram, Facebook, and LinkedIn channel management connecting organic authority with paid campaign goals.",
    deliverables: [
      "Monthly content pillars & posting calendar",
      "Platform-native captions, hooks & hashtags",
      "Audience engagement & insights reporting",
    ],
    whatsIncluded: [
      "Channel audit and brand voice alignment",
      "Structured weekly publishing across Instagram, Facebook & LinkedIn",
      "Campaign tie-ins for admissions, launches, and seasonal offers",
      "Monthly reach, save/share, and follower growth insights",
    ],
    process: [
      { step: "01", title: "Channel Audit", detail: "Review existing engagement, bio clarity, and audience signals." },
      { step: "02", title: "Pillar Design", detail: "Balance proof, educational, culture, and offer posts." },
      { step: "03", title: "Calendar Execution", detail: "Maintain steady weekly cadence without last-minute scrambling." },
      { step: "04", title: "Amplify Winners", detail: "Identify top organic posts ready for paid boosting." },
    ],
    goodFitFor: [
      "Education groups, tech companies, and retail brands building daily trust",
      "Founders wanting cohesive social channels aligned with paid ads",
    ],
    tools: ["Meta Business Suite", "Instagram Insights", "LinkedIn", "Canva"],
  },
  {
    slug: "graphic-design",
    num: "05",
    iconKey: "design",
    title: "Graphic Design & Ad Creatives",
    shortTitle: "Ad Creatives",
    tagline:
      "High-contrast campaign posters, carousels, and ad statics built to stop the scroll.",
    description:
      "Performance-focused visual design crafted for clear hierarchy, instant offer comprehension, and multi-placement readability.",
    deliverables: [
      "Static ad visuals & A/B hook variants",
      "Festive, retail & admissions posters",
      "Carousel templates & brand-safe exports",
    ],
    whatsIncluded: [
      "Feed, Story, and Display banner sizing",
      "Typography-led offer posters for Meta & WhatsApp sharing",
      "Visual variations for testing multiple messaging angles",
    ],
    process: [
      { step: "01", title: "Offer & Angle Brief", detail: "Clarify the core promise and CTA before opening the canvas." },
      { step: "02", title: "Visual Hierarchy", detail: "Design clean focal points readable on mobile feeds in 1 second." },
      { step: "03", title: "Multi-Ratio Export", detail: "Deliver 1:1, 4:5, and 9:16 assets cleanly." },
      { step: "04", title: "Creative Refresh", detail: "Iterate winning layouts for subsequent campaign cycles." },
    ],
    goodFitFor: [
      "Ad accounts needing fast, conversion-focused poster turnarounds",
      "Jewellery, real estate, and education launches",
    ],
    tools: ["Canva Pro", "Adobe Photoshop", "Figma"],
  },
  {
    slug: "video-reels",
    num: "06",
    iconKey: "video",
    title: "Video Editing & Reels Production",
    shortTitle: "Video & Reels",
    tagline:
      "Hook-first 9:16 Reels and promotional edits built for retention and ad performance.",
    description:
      "Short-form video editing with tight pacing, readable captions, and first-3-second hooks designed for Reels and paid video placements.",
    deliverables: [
      "9:16 Reels & YouTube Shorts edits",
      "Kinetic captions & sound pacing",
      "Promotional campus & product videos",
    ],
    whatsIncluded: [
      "First-3-second hook structuring and cut pacing",
      "On-screen subtitles and clean brand lower-thirds",
      "Multiple hook openings for paid video testing",
    ],
    process: [
      { step: "01", title: "Hook Scripting", detail: "Lead with the strongest visual or question in frame one." },
      { step: "02", title: "Tight Assembly", detail: "Cut dead air and sync transitions to audio rhythm." },
      { step: "03", title: "Caption & Polish", detail: "Add high-contrast subtitles for sound-off scrollers." },
      { step: "04", title: "Export & Test", detail: "Ship crisp vertical exports for organic Reels and Meta Ads." },
    ],
    goodFitFor: [
      "Institutions & brands turning raw campus/product clips into high-performing Reels",
      "Paid media campaigns needing video creative variety",
    ],
    tools: ["Video Editing Suite", "CapCut", "Reels Storyboarding", "Canva"],
  },
  {
    slug: "content-strategy",
    num: "07",
    iconKey: "content",
    title: "Content Marketing & Strategy",
    shortTitle: "Content Strategy",
    tagline:
      "Messaging frameworks and campaign narratives that connect audience pain points to offers.",
    description:
      "Strategic content planning, ad copywriting, and landing-page messaging built to educate prospects and answer objections early.",
    deliverables: [
      "Messaging pillars & audience angles",
      "Ad & landing-page copywriting",
      "Campaign storytelling & launch themes",
    ],
    whatsIncluded: [
      "Buyer objection mapping and value-proposition refinement",
      "Ad headline/primary-text matrices for testing",
      "Cross-channel campaign narrative alignment",
    ],
    process: [
      { step: "01", title: "Audience Research", detail: "Map customer questions, doubts, and decision triggers." },
      { step: "02", title: "Angle Matrix", detail: "Craft distinct messaging hooks for awareness vs. conversion." },
      { step: "03", title: "Copy & Scripts", detail: "Write clear, scannable copy across ads, posts, and pages." },
      { step: "04", title: "Review & Refine", detail: "Keep the angles driving the highest lead quality." },
    ],
    goodFitFor: [
      "Brands with strong products whose messaging feels generic or unclear",
      "Multi-campaign teams aligning ads, social, and website copy",
    ],
    tools: ["Copywriting Frameworks", "Notion", "Search Insights", "Meta Ad Library"],
  },
  {
    slug: "lead-generation",
    num: "08",
    iconKey: "leads",
    title: "Lead Generation & Conversion Optimization",
    shortTitle: "Lead Gen & CRO",
    tagline:
      "End-to-end inquiry funnels from first ad impression to counselor or sales follow-up.",
    description:
      "Connecting ad targeting, landing UX, lead forms, WhatsApp routing, and analytics tracking so fewer high-intent prospects drop off.",
    deliverables: [
      "End-to-end lead funnel architecture",
      "Form friction & WhatsApp routing setup",
      "GA4, GTM & Pixel conversion tracking",
    ],
    whatsIncluded: [
      "Landing page clarity and CTA placement audit",
      "Lead form qualification questions to balance volume and quality",
      "Google Tag Manager, GA4, and Meta Pixel event hygiene",
      "Reporting structure linking channel spend to inbound inquiries",
    ],
    process: [
      { step: "01", title: "Drop-Off Diagnosis", detail: "Pinpoint where clicks fail to become real inquiries." },
      { step: "02", title: "Funnel Simplification", detail: "Align ad promise, landing hero, and form fields." },
      { step: "03", title: "Attribution Setup", detail: "Verify every form, WhatsApp, and phone event fires cleanly." },
      { step: "04", title: "Continuous CRO", detail: "Test form length, CTAs, and proof placement iteratively." },
    ],
    goodFitFor: [
      "Education, real estate, finance, and high-ticket local services",
      "Teams getting clicks from ads without matching inquiry volume",
    ],
    tools: ["GA4", "Google Tag Manager", "Meta Pixel & CAPI", "WhatsApp Business"],
  },
];

// 6 Prioritized Case Studies (Verified Data Only — Zero Fabricated Screenshots or Numbers)
export const caseStudies: CaseStudyItem[] = [
  {
    slug: "admissions",
    num: "01",
    title: "Ebenezer Group & YES College — Admissions Lead Generation",
    client: "Ebenezer Group of Institutions · YES College",
    industry: "Higher Education & Nursing",
    category: "Paid Acquisition",
    clientLogos: [
      { src: "/images/logos/ebenezer.webp", alt: "Ebenezer Group of Institutions logo" },
      { src: "/images/logos/livingstone.webp", alt: "Livingstone Foundation College of Nursing logo" },
    ],
    galleryImages: [],
    platforms: ["Meta Ads", "Google Ads", "SEO", "Social Media", "Reels & Creatives"],
    verifiedMetrics: [
      { value: "4", label: "Institutions Managed" },
      { value: "Multi-Channel", label: "Meta + Google + Reels" },
      { value: "Full-Funnel", label: "Ad to Admissions Team" },
    ],
    summary:
      "Directed digital marketing for admissions, branding, and lead generation across Ebenezer Group of Institutions, YES College, Poornaa Pragna Institute of Nursing, and Livingstone Foundation College of Nursing (Nagaland).",
    clientBackground:
      "Multi-campus higher education and nursing institutions recruiting students across Bangalore and regional outreach corridors.",
    objective:
      "Build consistent admissions inquiry flow across multiple college brands and nursing programs through coordinated paid media, search visibility, website updates, and promotional Reels.",
    challenges:
      "Peak admissions seasons require managing several course verticals simultaneously while keeping inquiry relevance high for counseling teams—without relying on a single channel.",
    strategy: [
      "Separated campaigns across Meta Ads and Google Ads by institution and program stream.",
      "Paired regional search demand capture with campus-life Reels and admissions posters.",
      "Supported campaign landing updates, social platforms, and SEO hygiene concurrently.",
    ],
    execution: [
      "Executed ongoing Google Ads and Meta Ads admissions campaigns across 4 institutions.",
      "Produced promotional creatives, Reels, and video assets aligned with seasonal deadlines.",
      "Monitored campaign performance and adjusted creatives and targeting across cycles.",
    ],
    deliverables: [
      "Multi-institution Meta & Google Ads management",
      "Admissions posters, Reels & video content",
      "Website updates & SEO alignment",
      "Ongoing performance monitoring",
    ],
    resultNote:
      "Delivered integrated multi-campus admissions campaigns across 4 educational institutions. Campaign-level financial/CPL figures are kept private per institutional policy.",
  },
  {
    slug: "jmj-jewellers",
    num: "02",
    title: "JMJ Jewellers — Brand Reach & Festive Campaigns",
    client: "JMJ Jewellers, Salem",
    industry: "Jewellery & Retail",
    category: "Brand & Reach",
    clientLogos: [
      { src: "/images/logos/jmj-jewellers.webp", alt: "JMJ Jewellers original logo" },
    ],
    galleryImages: [],
    platforms: ["Meta Ads", "Social Media", "Graphic Design", "Creative Testing"],
    verifiedMetrics: [
      { value: "3.3M+", label: "Verified Reach" },
      { value: "3.5M+", label: "Verified Impressions" },
      { value: "697+", label: "Verified Link Clicks" },
    ],
    summary:
      "Executed brand awareness and promotional Meta Ads campaigns for JMJ Jewellers in Salem, combining creative testing with high-visibility retail messaging.",
    clientBackground:
      "Regional jewellery retailer in Salem, Tamil Nadu seeking wider digital brand recall and customer engagement across festive and collection cycles.",
    objective:
      "Expand regional brand awareness and drive engagement through targeted Meta advertising and custom jewellery campaign creatives.",
    challenges:
      "Standing out in a competitive jewellery retail market where generic product uploads get scrolled past quickly.",
    strategy: [
      "Developed promotional marketing creatives and digital advertisements tailored for regional buyers.",
      "Structured audience targeting and creative split-testing inside Meta Ads Manager.",
    ],
    execution: [
      "Designed and launched brand awareness creatives and promotional social content.",
      "Monitored reach, impressions, and click delivery to sustain efficient regional visibility.",
    ],
    deliverables: [
      "Meta Ads brand awareness campaigns",
      "Custom marketing creatives & digital ads",
      "Social media promotional calendar",
    ],
    resultNote:
      "Verified campaign delivery reached 3.3M+ people with 3.5M+ impressions and 697+ clicks across Meta awareness campaigns.",
  },
  {
    slug: "finance-lead-generation",
    num: "03",
    title: "Finance Lead Generation Campaigns",
    client: "Financial Services Client",
    industry: "Finance",
    category: "Paid Acquisition",
    clientLogos: [],
    galleryImages: [],
    platforms: ["Meta Message Campaigns", "Audience Segmentation", "Performance Ads"],
    verifiedMetrics: [
      { value: "5.1M+", label: "Verified Reach" },
      { value: "9.7M+", label: "Verified Impressions" },
      { value: "Message-Led", label: "Segmented Funnel" },
    ],
    summary:
      "Scaled segmented Meta awareness and message-led lead generation campaigns in the finance sector, delivering high-volume reach and impressions.",
    clientBackground:
      "Financial services engagement requiring wide market education paired with direct message-based inquiry capture.",
    objective:
      "Generate large-scale qualified visibility and inbound conversation leads through segmented Meta message campaigns.",
    challenges:
      "Financial marketing demands clear, compliant ad messaging and careful audience segmentation to prevent wasted impressions.",
    strategy: [
      "Segmented cold and warm audience clusters inside Meta Ads Manager.",
      "Used direct message-campaign objectives to lower friction between ad discovery and inquiry.",
    ],
    execution: [
      "Built segmented ad sets tailored to distinct prospect profiles.",
      "Continuously tracked impression efficiency and message-campaign delivery at scale.",
    ],
    deliverables: [
      "Segmented Meta message campaign structure",
      "Compliance-safe ad messaging & targeting",
      "Scale & frequency management",
    ],
    resultNote:
      "Achieved 5.1M+ verified reach and 9.7M+ verified impressions across finance lead generation campaigns.",
  },
  {
    slug: "wearz-retargeting",
    num: "04",
    title: "Wearz — Textile Retargeting & Traffic Funnel",
    client: "Wearz & Textile Vertical",
    industry: "Textiles & Apparel",
    category: "Paid Acquisition",
    clientLogos: [
      { src: "/images/logos/wearz.webp", alt: "Wearz original logo" },
    ],
    galleryImages: [],
    platforms: ["Meta Traffic Ads", "Retargeting", "Visual Creatives"],
    verifiedMetrics: [
      { value: "105K+", label: "Verified Reach" },
      { value: "121K+", label: "Verified Impressions" },
      { value: "Retargeting", label: "Warm Follow-Up Loop" },
    ],
    summary:
      "Managed performance traffic and warm retargeting campaigns for textile and apparel promotion, turning initial browsers into repeat touchpoints.",
    clientBackground:
      "Apparel and textile brand (Wearz) building online visibility and repeat storefront/product consideration.",
    objective:
      "Drive targeted apparel traffic and build a warm retargeting pool for ongoing collection visibility.",
    challenges:
      "Apparel buyers typically compare styles across multiple touches before inquiring or purchasing.",
    strategy: [
      "Paired cold traffic campaigns with warm engagement retargeting ad sets.",
      "Focused creative presentation on mobile Feed and Story placements.",
    ],
    execution: [
      "Set up custom engagement retargeting layers for page and post visitors.",
      "Balanced traffic optimization with product visibility creatives.",
    ],
    deliverables: [
      "Meta traffic & retargeting setup",
      "Apparel campaign creative formatting",
      "Audience engagement pooling",
    ],
    resultNote:
      "Delivered 105K+ verified reach and 121K+ verified impressions across prospecting and retargeting ad sets.",
  },
  {
    slug: "seo-gbp",
    num: "05",
    title: "SEO & Google Business Profile Projects",
    client: "Education & Regional Service Clients",
    industry: "Education & Local SMB",
    category: "SEO & Local",
    clientLogos: [],
    galleryImages: [],
    platforms: ["Technical & On-Page SEO", "Google Business Profile", "Search Console"],
    verifiedMetrics: [
      { value: "Local + Search", label: "Dual Visibility" },
      { value: "On-Page", label: "Intent Mapping" },
      { value: "GBP", label: "Map Pack Hygiene" },
    ],
    summary:
      "Implemented on-page SEO updates, keyword-intent alignment, and Google Business Profile optimization across educational and regional service engagements.",
    clientBackground:
      "Institutions and local service businesses looking to capture organic Google Search and Google Maps inquiries alongside paid media.",
    objective:
      "Improve discoverability for commercial and regional search terms through clean website SEO fundamentals and Google Business Profile structure.",
    challenges:
      "Many local websites lack proper heading structure, metadata clarity, and active Google Business Profile updates—losing high-intent searchers to competitors.",
    strategy: [
      "Audited metadata, heading hierarchy, internal links, and local service descriptions.",
      "Standardized Google Business Profile categories, service listings, and media updates.",
    ],
    execution: [
      "Implemented website SEO updates coordinated with Search Console monitoring.",
      "Aligned organic page messaging with paid Google Search themes for consistent user experience.",
    ],
    deliverables: [
      "On-page SEO & metadata cleanup",
      "Google Business Profile optimization",
      "Keyword-to-page intent mapping",
    ],
    resultNote:
      "Strengthened organic search and local Google Maps readiness across regional and institutional campaigns without publishing unverified ranking percentages.",
  },
  {
    slug: "zenvayal-astroblack",
    num: "06",
    title: "Zenvayal & AstroBlack — Social Media and Creative Campaigns",
    client: "Zenvayal Pvt. Ltd. · AstroBlack",
    industry: "Technology & Digital Services",
    category: "Creative & Social",
    clientLogos: [
      { src: "/images/logos/zenvayal.webp", alt: "Zenvayal original logo" },
      { src: "/images/logos/astroblack.webp", alt: "Astroblack Technologies original logo" },
    ],
    galleryImages: [],
    platforms: ["Social Media Marketing", "Content Strategy", "Graphic Design", "Video & Reels"],
    verifiedMetrics: [
      { value: "2 Brands", label: "Zenvayal + AstroBlack" },
      { value: "12 Months", label: "Dec 2024 – Nov 2025" },
      { value: "Multi-Format", label: "Social, Video & Leads" },
    ],
    summary:
      "Managed social media marketing, content campaigns, digital creatives, videos, and lead-generation support for both Zenvayal and AstroBlack during a full-year tenure at Zenvayal Pvt. Ltd.",
    clientBackground:
      "Multi-brand technology and service organization managing distinct brand identities across Zenvayal and AstroBlack.",
    objective:
      "Maintain consistent brand visibility, produce promotional visuals and videos, and support customer engagement and lead-generation initiatives across both brands.",
    challenges:
      "Balancing two distinct brand voices and visual identities simultaneously while shipping steady social and promotional content.",
    strategy: [
      "Built separate content and visual creative workflows for Zenvayal and AstroBlack.",
      "Connected organic social storytelling with lead generation and engagement initiatives.",
    ],
    execution: [
      "Managed social media calendars, graphic creatives, videos, and promotional materials.",
      "Coordinated content marketing efforts to steadily elevate brand visibility.",
    ],
    deliverables: [
      "Multi-brand social media management",
      "Digital creatives & promotional videos",
      "Content marketing & lead-gen support",
    ],
    resultNote:
      "Sustained multi-brand content and promotional execution across Zenvayal and AstroBlack from Dec 2024 to Nov 2025.",
  },
];

// Editable Employment Timeline — Ebenezer Group status kept non-assumed & pending user confirmation
export const experiences: ExperienceItem[] = [
  {
    id: "ebenezer",
    period: "Nov 2025 — Official Relieving Date Pending",
    statusBadge: "Transition Pending",
    role: "Digital Marketing Manager",
    company: "Ebenezer Group of Institutions",
    location: "Bangalore, Karnataka",
    summary:
      "Directed digital marketing across Ebenezer Group of Institutions, YES College, Poornaa Pragna Institute of Nursing, and Livingstone Foundation College of Nursing (Nagaland). Transition status is kept editable pending official relieving confirmation.",
    responsibilities: [
      "Managed digital marketing for admissions, branding, and lead generation.",
      "Executed Google Ads and Meta Ads campaigns across institutions.",
      "Handled social media platforms, SEO, and website updates.",
      "Created creatives, reels, videos, and promotional content; monitored and optimized campaign performance.",
    ],
    tags: ["Admissions Growth", "Meta Ads", "Google Ads", "SEO & Reels"],
    isEditableStatus: true,
  },
  {
    id: "naan-mudhalvan",
    period: "Jul 2025 — Oct 2025",
    role: "Digital Marketing Trainer (Part-Time)",
    company: "Naan Mudhalvan Scheme",
    location: "Tamil Nadu",
    summary:
      "Trained 2,000+ college students in practical Digital Marketing fundamentals and live campaign workflows.",
    responsibilities: [
      "Trained 2,000+ students in Digital Marketing.",
      "Conducted hands-on sessions on SEO, Google Ads, Meta Ads, and Social Media Marketing.",
      "Managed program reporting and student engagement.",
    ],
    tags: ["2,000+ Students Trained", "SEO & Paid Ads Training", "Mentorship"],
  },
  {
    id: "zenvayal",
    period: "Dec 2024 — Nov 2025",
    role: "Digital Marketing Executive",
    company: "Zenvayal Pvt. Ltd.",
    location: "India",
    summary:
      "Managed multi-brand digital marketing, social media, and creative campaigns for Zenvayal and AstroBlack.",
    responsibilities: [
      "Managed social media marketing and content campaigns across Zenvayal & AstroBlack.",
      "Created digital creatives, videos, and promotional materials.",
      "Supported lead generation, customer engagement, and strategic content visibility.",
    ],
    tags: ["Zenvayal & AstroBlack", "Social Media", "Creatives & Lead Gen"],
  },
  {
    id: "jmj-jewellers",
    period: "Jun 2024 — Oct 2024",
    role: "Digital Marketing Executive",
    company: "JMJ Jewellers",
    location: "Salem, Tamil Nadu",
    summary:
      "Executed brand awareness and promotional Meta Ads campaigns generating 3.3M+ reach and 3.5M+ impressions.",
    responsibilities: [
      "Executed digital marketing campaigns for brand awareness and engagement.",
      "Managed social media content and promotional activities.",
      "Created marketing creatives, digital advertisements, and targeted customer-engagement campaigns.",
    ],
    tags: ["3.3M+ Reach", "Meta Ads", "Marketing Creatives"],
  },
  {
    id: "freelance",
    period: "2022 — Present",
    statusBadge: "Ongoing Practice",
    role: "Freelance Digital Marketer & Content Creator",
    company: "Kannan Digital (Independent)",
    location: "Bangalore & Remote",
    summary:
      "Managed 60+ client marketing campaigns across education, finance, healthcare, retail, real estate, textiles, and local services.",
    responsibilities: [
      "Managed 60+ client marketing campaigns end to end.",
      "Delivered SEO, paid ads, social media marketing, and branding services.",
      "Created creatives, videos, and promotional content tailored to client growth goals.",
    ],
    tags: ["60+ Campaigns", "Multi-Industry", "Full-Stack Execution"],
  },
  {
    id: "mahendra",
    period: "2022 — 2024",
    role: "Client Operations Executive",
    company: "Mahendra Next Wealth IT India Pvt. Ltd.",
    location: "Tamil Nadu",
    summary:
      "Supported international client operations, backend coordination, and structured reporting workflows.",
    responsibilities: [
      "Supported international client operations and reporting processes.",
      "Managed customer support, documentation, and backend workflow coordination.",
      "Ensured quality service delivery and operational efficiency.",
    ],
    tags: ["Client Operations", "Reporting", "Workflow Management"],
  },
];

export const educationItems = [
  {
    degree: "MBA — Marketing Management (Distance Education)",
    institution: "Alagappa University, Karaikudi",
    period: "2025 — 2027",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "Mahendra Arts & Science College",
    period: "2019 — 2022",
  },
];

export const certifications = [
  {
    title: "Advanced Digital Marketing Certification",
    issuer: "GUVI Zen Class",
    focus: "Performance Marketing, SEO & Analytics",
  },
  {
    title: "Digital Marketing Certification",
    issuer: "IPCS Global Institute, Salem",
    focus: "Paid Ads, Social Media & Campaign Strategy",
  },
];

export const toolkitCategories = [
  {
    id: "performance",
    label: "Performance Marketing",
    headline: "Media buying structured around real inquiries and cost efficiency.",
    description:
      "Hands-on campaign architecture across Meta and Google ecosystems—balancing audience targeting, budget pacing, and lead-funnel quality.",
    items: [
      "Meta Ads",
      "Google Ads",
      "Campaign Management",
      "Lead Generation",
    ],
  },
  {
    id: "seo",
    label: "SEO",
    headline: "Organic search visibility and local discovery that compound over time.",
    description:
      "Practical technical and on-page search hygiene paired with Google Business Profile optimization for high-intent regional queries.",
    items: [
      "Technical SEO",
      "On-Page SEO",
      "Keyword Research",
      "Google Business Profile",
    ],
  },
  {
    id: "creative",
    label: "Creative",
    headline: "Scroll-stopping visuals and Reels engineered for ad performance.",
    description:
      "In-house graphic design and short-form video production built to maintain visual quality and prevent ad creative fatigue.",
    items: [
      "Canva",
      "Graphic Design",
      "Video Editing",
      "Reels Production",
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    headline: "Attribution clarity from first impression to inbound lead.",
    description:
      "Clean measurement setup ensuring every Meta, Google, and website action is tracked accurately for weekly optimization.",
    items: [
      "Google Analytics 4",
      "Google Tag Manager",
      "Meta Pixel",
      "CAPI",
      "Reporting",
    ],
  },
];
