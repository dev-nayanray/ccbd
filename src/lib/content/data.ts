import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Bot,
  TrendingUp,
  Newspaper,
  Rocket,
  PenTool,
  Hammer,
  LineChart,
} from "lucide-react";

export type Service = {
  id: string;
  icon: LucideIcon;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  ideal: string;
  accent: "violet" | "cyan" | "magenta";
};

export const services: Service[] = [
  {
    id: "web-app",
    icon: Code2,
    name: "Web & App Development",
    tagline: "Production code that ships and scales.",
    description:
      "Custom WordPress plugins & themes, MERN stack applications, and Laravel/PHP systems — engineered for performance, not just demos.",
    features: [
      "Custom Gutenberg block plugins (WordPress.org ready)",
      "MERN stack web apps with Next.js frontends",
      "Laravel/PHP systems & REST APIs",
      "Headless WordPress + decoupled frontends",
      "Performance budgets & Core Web Vitals tuning",
    ],
    ideal: "Founders & teams who need real software, not a template.",
    accent: "violet",
  },
  {
    id: "ai-automation",
    icon: Bot,
    name: "AI Automation Systems",
    tagline: "Workflows that run while you sleep.",
    description:
      "Custom AI tools, content generation pipelines, and workflow automation that turn repetitive work into reliable systems.",
    features: [
      "AI content pipelines with SEO scoring built-in",
      "Custom GPT-powered tools & internal copilots",
      "Workflow automation across CMS, CRM & APIs",
      "RAG-based knowledge assistants",
      "Multi-platform publishing automation",
    ],
    ideal: "Operators drowning in repetitive content & data tasks.",
    accent: "cyan",
  },
  {
    id: "marketing",
    icon: TrendingUp,
    name: "Marketing & Affiliate Systems",
    tagline: "Fiverr-grade delivery, CPA scale.",
    description:
      "CPA network builds, SEO, and performance marketing — the same systems we use to grow our own brands, delivered to clients.",
    features: [
      "CPA network platforms (Affise-class architecture)",
      "Technical SEO audits & implementation",
      "Affiliate funnel design & tracking setup",
      "Fiverr-grade client delivery workflows",
      "Analytics, attribution & conversion optimization",
    ],
    ideal: "Marketers ready to own the platform, not just rent traffic.",
    accent: "magenta",
  },
  {
    id: "content",
    icon: Newspaper,
    name: "Community & Content",
    tagline: "The engine that built our 9.3K community.",
    description:
      "The CodeCreativityBD tech-news content engine itself, offered as a service — content strategy, tech community building, and newsroom automation.",
    features: [
      "Tech-news content strategy & editorial systems",
      "Automated news aggregation pipelines",
      "Facebook & dev community growth playbooks",
      "Newsletter operations & monetization",
      "Content-to-conversion funnels",
    ],
    ideal: "Brands that want an audience engine, not just blog posts.",
    accent: "violet",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  category: "Web Dev" | "AI Automation" | "Marketing" | "WordPress";
  tagline: string;
  problem: string;
  approach: string;
  stack: string[];
  result: string;
  metric: { value: string; label: string };
  accent: "violet" | "cyan" | "magenta";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "sports-pulse",
    title: "SportsPulse",
    category: "Web Dev",
    tagline: "Real-time sports news aggregator",
    problem:
      "Sports fans needed a single feed that aggregated live scores, transfer news, and match analysis across leagues without the noise of clickbait.",
    approach:
      "Built a MERN stack aggregator with scheduled crawlers, a deduplication layer, and a Next.js frontend with ISR for sub-second reads. SEO-first architecture with structured data for every article.",
    stack: ["Next.js", "Node.js", "MongoDB", "Redis", "ISR"],
    result:
      "Indexed across 4 league verticals with fresh content every few minutes and Core Web Vitals in the green.",
    metric: { value: "4 leagues", label: "live verticals" },
    accent: "cyan",
  },
  {
    slug: "go-blocks",
    title: "GoBlocks",
    category: "WordPress",
    tagline: "Gutenberg block plugin on WordPress.org",
    problem:
      "Site builders needed performant, accessible custom Gutenberg blocks without the bloat of heavyweight page builders.",
    approach:
      "Shipped a modular Gutenberg block plugin written in modern JS + PHP, with React-based editor previews and zero render-blocking assets. Published to WordPress.org for public use.",
    stack: ["WordPress", "React", "PHP", "Gutenberg"],
    result:
      "Public release on WordPress.org with a clean block library that respects core performance budgets.",
    metric: { value: "100%", label: "native Gutenberg" },
    accent: "violet",
  },
  {
    slug: "adnexus-cpa",
    title: "AdNexus CPA",
    category: "Marketing",
    tagline: "Affiliate network platform",
    problem:
      "An affiliate operator wanted to own their CPA network instead of renting space on third-party platforms.",
    approach:
      "Architected a CPA network platform inspired by Affise-class systems — offer management, smart link routing, fraud detection, real-time reporting, and advertiser/publisher dashboards.",
    stack: ["Laravel", "MySQL", "Vue", "Redis"],
    result:
      "A self-owned network platform with full control over offers, payouts, and attribution.",
    metric: { value: "Self-owned", label: "CPA platform" },
    accent: "magenta",
  },
  {
    slug: "ailico",
    title: "ailico.top",
    category: "AI Automation",
    tagline: "AI blog automation + custom WP plugin",
    problem:
      "A solo publisher couldn't keep up with daily AI news while maintaining quality and SEO.",
    approach:
      "Built an AI content pipeline that researches, drafts, scores for SEO, and publishes to a WordPress site via a custom plugin — with human-in-the-loop review before publish.",
    stack: ["OpenAI", "WordPress", "PHP", "Node.js"],
    result:
      "Daily AI news output with editorial oversight, turning a one-person newsroom into a sustainable operation.",
    metric: { value: "Daily", label: "automated output" },
    accent: "cyan",
  },
  {
    slug: "clientflow-ai",
    title: "ClientFlow AI",
    category: "AI Automation",
    tagline: "AI-assisted client CRM workflow",
    problem:
      "A service business was losing leads in a messy pipeline of spreadsheets and inbox threads.",
    approach:
      "Connected their CRM to an AI assistant that triages inbound leads, drafts follow-ups, and summarizes deal status — so the team focuses on closing, not chasing.",
    stack: ["Next.js", "Prisma", "OpenAI", "Webhooks"],
    result:
      "Cleaner pipeline with faster response times and less manual data entry.",
    metric: { value: "Faster", label: "lead response" },
    accent: "violet",
  },
];

export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

export const stats: Stat[] = [
  { value: 9.3, suffix: "K+", decimals: 1, label: "Community members" },
  { value: 40, suffix: "+", label: "Projects shipped" },
  { value: 4, suffix: "+", label: "Years building & marketing" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
];

export type ProcessStep = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    icon: Rocket,
    step: "01",
    title: "Discover",
    description:
      "We map your goals, audience, and constraints. No assumptions — we dig into the real problem before writing a line of code.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    description:
      "Architecture, UX, and brand systems come together. You see the shape of the solution before the build begins.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Build",
    description:
      "Production code, shipped in increments. WordPress, MERN, Laravel, or AI pipelines — engineered to last.",
  },
  {
    icon: LineChart,
    step: "04",
    title: "Launch & Grow",
    description:
      "We don't just deploy — we instrument. SEO, analytics, and marketing loops go live with the product, not after.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: "violet" | "cyan" | "magenta";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They didn't just build the plugin — they thought about the WordPress.org review process, performance, and future updates from day one. That's rare.",
    name: "Imran H.",
    role: "WordPress Product Owner",
    initials: "IH",
    accent: "violet",
  },
  {
    quote:
      "Our AI newsroom went from a weekend struggle to a daily operation. The pipeline respects editorial quality while still being fast.",
    name: "Sadia R.",
    role: "Independent Publisher",
    initials: "SR",
    accent: "cyan",
  },
  {
    quote:
      "Having someone who understands both the code and the marketing funnel changed how we launch. The CPA platform was built to convert, not just to exist.",
    name: "Tanvir A.",
    role: "Affiliate Operator",
    initials: "TA",
    accent: "magenta",
  },
];

export type PricingTier = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  accent: "violet" | "cyan" | "magenta";
};

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$499",
    cadence: "one-time",
    description: "For small businesses that need a real site or plugin — not a template.",
    features: [
      "5-page marketing site or single plugin",
      "WordPress or Next.js",
      "Mobile-first responsive build",
      "Basic SEO setup",
      "2 rounds of revisions",
      "2 weeks delivery",
    ],
    cta: "Start with Starter",
    highlighted: false,
    accent: "violet",
  },
  {
    name: "Growth",
    price: "$1,999",
    cadence: "one-time",
    description: "Full web app or AI automation system, built to scale with you.",
    features: [
      "Custom MERN / Laravel / AI system",
      "Up to 12 screens or core workflows",
      "API integrations & automation",
      "SEO + analytics instrumentation",
      "3 rounds of revisions",
      "4–6 weeks delivery",
      "30 days post-launch support",
    ],
    cta: "Build with Growth",
    highlighted: true,
    accent: "cyan",
  },
  {
    name: "Enterprise / Custom",
    price: "Custom",
    cadence: "scoped quote",
    description: "CPA platforms, large systems, and retained automation partnerships.",
    features: [
      "CPA network platforms & marketplaces",
      "Multi-team, multi-phase delivery",
      "Dedicated architecture & roadmap",
      "Retained AI automation & content ops",
      "SLA & priority support",
      "Custom integrations & migrations",
    ],
    cta: "Request a Quote",
    highlighted: false,
    accent: "magenta",
  },
];

export type FAQ = { q: string; a: string };

export const faqs: FAQ[] = [
  {
    q: "How long does a typical project take?",
    a: "Starter sites ship in about 2 weeks. Growth-tier apps and automation systems take 4–6 weeks. Enterprise and CPA platforms are scoped per project — we'll give you a realistic timeline before any contract.",
  },
  {
    q: "How many revisions are included?",
    a: "Starter includes 2 rounds, Growth includes 3. We define 'a round' clearly in the scope so there are no surprises. Additional rounds are billed transparently.",
  },
  {
    q: "Do you handle hosting and domains?",
    a: "We deploy to Vercel, Hostinger, or your preferred host. We'll set up your domain, SSL, and DNS, then hand over full ownership — you own everything we build.",
  },
  {
    q: "What about post-launch support?",
    a: "Growth and Enterprise tiers include a support window. After that, we offer monthly retainers for ongoing automation, content ops, and feature work.",
  },
  {
    q: "How does payment work?",
    a: "50% to start, 50% on delivery for project work. Enterprise and retained engagements are billed monthly. We invoice via Fiverr, direct transfer, or Wise — whatever works for you.",
  },
  {
    q: "Can you work with my existing WordPress site?",
    a: "Absolutely. A lot of our work extends existing WordPress installs — custom blocks, performance tuning, headless migrations, and plugin development on top of what you already run.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: "Tech News" | "Coding" | "AI Tools" | "Digital Marketing";
  excerpt: string;
  date: string;
  readTime: string;
  accent: "violet" | "cyan" | "magenta";
};

export const blogPosts: BlogPost[] = [
  {
    slug: "bangladesh-dev-ecosystem-2025",
    title: "The Bangladesh Dev Ecosystem Is Quietly Booming — Here's Where",
    category: "Tech News",
    excerpt:
      "From Fiverr top-rated freelancers to homegrown SaaS, the numbers behind Bangladesh's rise as a dev export hub.",
    date: "2025-01-12",
    readTime: "6 min read",
    accent: "violet",
  },
  {
    slug: "ai-content-pipelines-that-respect-editors",
    title: "Building AI Content Pipelines That Editors Actually Trust",
    category: "AI Tools",
    excerpt:
      "The architecture behind a human-in-the-loop newsroom — SEO scoring, deduplication, and editorial gates.",
    date: "2025-01-05",
    readTime: "8 min read",
    accent: "cyan",
  },
  {
    slug: "wordpress-gutenberg-performance-budgets",
    title: "Gutenberg Performance Budgets: Shipping Blocks That Don't Bloat",
    category: "Coding",
    excerpt:
      "How we keep GoBlocks lean — zero render-blocking assets, native editor previews, and Core Web Vitals in the green.",
    date: "2024-12-20",
    readTime: "7 min read",
    accent: "magenta",
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const socials = {
  facebook: "https://www.facebook.com/codecreativitybd",
  fiverr: "https://www.fiverr.com/",
  github: "https://github.com/",
  messenger: "https://m.me/codecreativitybd",
};

export const contactEmail = "hello@codecreativitybd.top";
