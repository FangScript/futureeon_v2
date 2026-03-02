// ============================================================================
// Site Configuration
// ============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Futureon - AI Engineering",
  description: "We engineer the future with AI. Production-grade AI infrastructure, autonomous agents, and scalable data solutions for startups and enterprises.",
  language: "en",
};

// ============================================================================
// Navigation Configuration
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  items: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  logo: "Futureon",
  items: [
    { label: "Work", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "AI Lab", href: "#ai-lab" },
    { label: "Insights", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};

// ============================================================================
// Hero Section Configuration
// ============================================================================

export interface HeroConfig {
  title: string;
  subtitle: string;
  backgroundImage: string;
  servicesLabel: string;
  copyright: string;
}

export const heroConfig: HeroConfig = {
  title: "Engineering AI Systems That Redefine the Future.",
  subtitle: "We design, build, and deploy intelligent automation, AI agents, and scalable data infrastructure for startups and enterprises.",
  backgroundImage: "/hero-portrait.jpg",
  servicesLabel: "AI Engineering | Automation | Data Intelligence",
  copyright: "© 2026 Futureon",
};

// ============================================================================
// About Section Configuration
// ============================================================================

export interface AboutConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  authorImage: string;
  authorName: string;
  authorBio: string;
}

export const aboutConfig: AboutConfig = {
  titleLine1: "Building Intelligence Into Every System",
  titleLine2: "We don't just implement AI—we architect it as core infrastructure.",
  description: "Futureon is an AI engineering company focused on scalability, performance, and production-ready systems. We partner with startups and enterprises to build autonomous agents, workflow automation, and data pipelines that drive real business outcomes. Our approach treats AI as foundational infrastructure—not an add-on.",
  image1: "/philosophy-portrait.jpg",
  image1Alt: "Futureon AI Engineering",
  image2: "/ai-lab-portrait.jpg",
  image2Alt: "AI Innovation Lab",
  authorImage: "/cta-portrait.jpg",
  authorName: "Alex Chen",
  authorBio: "Founder & Lead AI Engineer. Former infrastructure architect with 10+ years building scalable systems. Passionate about autonomous agents, LLM orchestration, and production-grade AI deployment.",
};

// ============================================================================
// Works Section Configuration
// ============================================================================

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface WorksConfig {
  title: string;
  subtitle: string;
  projects: WorkItem[];
}

export const worksConfig: WorksConfig = {
  title: "Featured Case Studies",
  subtitle: "Real systems. Real outcomes.",
  projects: [
    { 
      id: 1, 
      title: "AI Lead Intelligence Engine", 
      category: "Lead Intelligence", 
      image: "/case-study-a.jpg" 
    },
    { 
      id: 2, 
      title: "Enterprise LLM Assistant", 
      category: "Enterprise AI", 
      image: "/case-study-b.jpg" 
    },
    { 
      id: 3, 
      title: "Autonomous Data Pipeline", 
      category: "Data Infrastructure", 
      image: "/service-3.jpg" 
    },
    { 
      id: 4, 
      title: "Multi-Agent Workflow System", 
      category: "Automation", 
      image: "/service-2.jpg" 
    },
  ],
};

// ============================================================================
// Services Section Configuration
// ============================================================================

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  title: "Services",
  subtitle: "End-to-end delivery. Production-grade by default.",
  services: [
    { 
      id: "01", 
      title: "AI Agent Development", 
      description: "Autonomous agents, multi-agent orchestration, memory + vector DB integration, tool calling, and API connections.", 
      image: "/service-1.jpg" 
    },
    { 
      id: "02", 
      title: "Workflow Automation", 
      description: "n8n automation, CRM integrations, email automation, data sync pipelines, and business process automation.", 
      image: "/service-2.jpg" 
    },
    { 
      id: "03", 
      title: "Data Scraping & Intelligence", 
      description: "Large-scale web scraping, anti-bot bypass systems, data pipelines, cleaning + transformation, real-time dashboards.", 
      image: "/service-3.jpg" 
    },
  ],
};

// ============================================================================
// Testimonials Section Configuration
// ============================================================================

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface TestimonialsConfig {
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  title: "Client Voices",
  testimonials: [
    {
      id: 1,
      name: "Michael Torres",
      title: "CTO, B2B SaaS",
      quote: "Futureon shipped a lead intelligence system in weeks—something we estimated would take months. The quality and speed were exceptional.",
      image: "/testimonial-1.jpg",
    },
    {
      id: 2,
      name: "Sarah Chen",
      title: "Head of Engineering, Fintech",
      quote: "They treat AI like infrastructure: observable, secure, and maintainable. Exactly what we needed for our enterprise deployment.",
      image: "/testimonial-2.jpg",
    },
  ],
};

// ============================================================================
// Pricing Section Configuration
// ============================================================================

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  unit: string;
  featured: boolean;
  features: string[];
}

export interface PricingConfig {
  title: string;
  subtitle: string;
  ctaButtonText: string;
  plans: PricingPlan[];
}

export const pricingConfig: PricingConfig = {
  title: "Engagement Models",
  subtitle: "Flexible partnerships tailored to your needs.",
  ctaButtonText: "Get Started",
  plans: [
    {
      id: 1,
      name: "Project-Based",
      price: 25000,
      unit: "starting",
      featured: false,
      features: [
        "Defined scope & deliverables",
        "Milestone-based payments",
        "3–6 month timeline",
        "Full documentation",
        "30-day support",
      ],
    },
    {
      id: 2,
      name: "Retainer",
      price: 15000,
      unit: "per month",
      featured: true,
      features: [
        "Dedicated engineering team",
        "Priority support",
        "Continuous iteration",
        "Monthly strategy reviews",
        "24/7 monitoring",
      ],
    },
    {
      id: 3,
      name: "Enterprise",
      price: 0,
      unit: "custom",
      featured: false,
      features: [
        "Tailored SLA",
        "On-premise deployment",
        "Custom compliance",
        "Dedicated account manager",
        "Training & enablement",
      ],
    },
  ],
};

// ============================================================================
// FAQ Section Configuration
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  title: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  title: "FAQ",
  faqs: [
    {
      question: "What industries do you specialize in?",
      answer: "We work across B2B SaaS, fintech, healthcare, e-commerce, and logistics. Our AI systems are designed to be industry-agnostic while meeting sector-specific compliance requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "MVP deployments typically take 4–8 weeks. Full production systems range from 3–6 months depending on complexity, integrations, and data requirements.",
    },
    {
      question: "Do you handle data security and compliance?",
      answer: "Absolutely. We implement SOC 2, GDPR, and HIPAA-compliant architectures by default. Security is baked into our infrastructure layer, not bolted on.",
    },
    {
      question: "What technologies do you use?",
      answer: "We leverage OpenAI, LangChain, Pinecone, PostgreSQL, FastAPI, n8n, AWS, and Docker—combined with custom orchestration layers for optimal performance.",
    },
    {
      question: "Can you integrate with our existing systems?",
      answer: "Yes. We design APIs and connectors for seamless integration with your CRM, ERP, data warehouse, and internal tools.",
    },
  ],
};

// ============================================================================
// Blog Section Configuration
// ============================================================================

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface BlogConfig {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel: string;
  readTimePrefix: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  title: "Insights",
  subtitle: "Deep dives into AI engineering, automation, and system architecture.",
  allPostsLabel: "All Posts",
  readMoreLabel: "Read More",
  readTimePrefix: "Read ",
  posts: [
    {
      id: 1,
      title: "Designing Production-Ready LLM Architectures",
      excerpt: "Key patterns for building scalable, observable, and cost-effective LLM systems that don't break in production.",
      readTime: "8 min",
      date: "Feb 18, 2026",
      image: "/blog-1.jpg",
      category: "AI Engineering",
    },
    {
      id: 2,
      title: "How to Build Scalable AI Agents",
      excerpt: "From single agents to multi-agent orchestration: patterns for autonomous systems that scale.",
      readTime: "12 min",
      date: "Feb 10, 2026",
      image: "/blog-2.jpg",
      category: "Automation",
    },
    {
      id: 3,
      title: "Vector Databases Explained for Engineers",
      excerpt: "A technical deep dive into vector DBs: when to use them, how to optimize, and common pitfalls.",
      readTime: "10 min",
      date: "Jan 28, 2026",
      image: "/blog-3.jpg",
      category: "Data Architecture",
    },
  ],
};

// ============================================================================
// Contact Section Configuration
// ============================================================================

export interface ContactFormOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  projectTypeLabel: string;
  projectTypePlaceholder: string;
  projectTypeOptions: ContactFormOption[];
  messageLabel: string;
  submitButtonText: string;
  image: string;
}

export const contactConfig: ContactConfig = {
  title: "Ready to Build the Future?",
  subtitle: "Tell us what you're building. We'll respond within 24 hours with next steps.",
  nameLabel: "Name *",
  emailLabel: "Email *",
  projectTypeLabel: "Project Type",
  projectTypePlaceholder: "Select...",
  projectTypeOptions: [
    { value: "ai-agent", label: "AI Agent Development" },
    { value: "automation", label: "Workflow Automation" },
    { value: "data", label: "Data Intelligence" },
    { value: "consulting", label: "Strategy Consulting" },
    { value: "other", label: "Other" },
  ],
  messageLabel: "Message",
  submitButtonText: "Request a Call",
  image: "/cta-portrait.jpg",
};

// ============================================================================
// Footer Configuration
// ============================================================================

export interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export interface FooterConfig {
  marqueeText: string;
  marqueeHighlightChars: string[];
  navLinks1: FooterLink[];
  navLinks2: FooterLink[];
  ctaText: string;
  ctaHref: string;
  copyright: string;
  tagline: string;
}

export const footerConfig: FooterConfig = {
  marqueeText: "Engineering the Future with AI",
  marqueeHighlightChars: ["F", "A", "I"],
  navLinks1: [
    { label: "Home", href: "#hero" },
    { label: "Work", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "AI Lab", href: "#ai-lab" },
  ],
  navLinks2: [
    { label: "Insights", href: "#blog" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
  ctaText: "Book a Call",
  ctaHref: "#contact",
  copyright: "© 2026 Futureon. All rights reserved.",
  tagline: "Engineering the future with AI.",
};

// ============================================================================
// AI Lab Section Configuration
// ============================================================================

export interface AILabConfig {
  title: string;
  subtitle: string;
  description: string;
  experiments: string[];
  ctaText: string;
  image: string;
}

export const aiLabConfig: AILabConfig = {
  title: "Where Intelligence Evolves.",
  subtitle: "AI LAB",
  description: "We run continuous R&D on autonomous systems, document intelligence, and multi-agent coordination. The AI Lab is where we experiment, learn, and push boundaries.",
  experiments: [
    "Autonomous research bots",
    "Trading signal analysis pipelines",
    "Document intelligence systems",
    "AI summarization at scale",
    "Multi-agent experiments",
  ],
  ctaText: "Explore Experiments",
  image: "/ai-lab-portrait.jpg",
};

// ============================================================================
// Tech Stack Section Configuration
// ============================================================================

export interface TechStackConfig {
  title: string;
  subtitle: string;
  technologies: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
}

export const techStackConfig: TechStackConfig = {
  title: "Built With Modern AI Infrastructure",
  subtitle: "Enterprise-grade tools. Production-ready stacks.",
  technologies: [
    "OpenAI",
    "LangChain",
    "Pinecone",
    "PostgreSQL",
    "FastAPI",
    "n8n",
    "AWS",
    "Docker",
  ],
  capabilities: [
    {
      title: "Cloud-native",
      description: "Containerized, scalable, observable infrastructure designed for the cloud.",
    },
    {
      title: "Security-first",
      description: "Auth, encryption, audit logging, and compliance built into every layer.",
    },
    {
      title: "Performance-tuned",
      description: "Latency optimization, caching strategies, and cost control by design.",
    },
  ],
};

// ============================================================================
// What We Do Section Configuration
// ============================================================================

export interface WhatWeDoConfig {
  title: string;
  subtitle: string;
  items: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const whatWeDoConfig: WhatWeDoConfig = {
  title: "What We Do",
  subtitle: "Production-grade AI infrastructure—not experiments.",
  items: [
    {
      title: "AI Agents & LLM Systems",
      description: "Autonomous agents, multi-agent orchestration, memory, and tool use.",
      icon: "Brain",
    },
    {
      title: "Automation & Workflow Engineering",
      description: "End-to-end process automation with robust error handling and monitoring.",
      icon: "Workflow",
    },
    {
      title: "Data Scraping & Intelligence",
      description: "Large-scale extraction, anti-bot resilience, real-time pipelines.",
      icon: "Database",
    },
  ],
};

// ============================================================================
// Philosophy Section Configuration
// ============================================================================

export interface PhilosophyConfig {
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  image: string;
}

export const philosophyConfig: PhilosophyConfig = {
  title: "AI is not a tool. It's an infrastructure layer.",
  subtitle: "PHILOSOPHY",
  description: "We treat AI as core architecture—integrated via orchestration, vector databases, APIs, and secure deployment patterns that scale.",
  bullets: [
    "Orchestration & APIs",
    "Vector databases & retrieval",
    "Automation & monitoring",
    "Model optimization",
    "Secure deployment",
    "Observability",
  ],
  image: "/philosophy-portrait.jpg",
};

// ============================================================================
// Process Section Configuration
// ============================================================================

export interface ProcessConfig {
  title: string;
  steps: {
    number: string;
    title: string;
    description: string;
  }[];
}

export const processConfig: ProcessConfig = {
  title: "How We Work",
  steps: [
    {
      number: "01",
      title: "Discover",
      description: "Map workflows, define success metrics, and identify automation opportunities.",
    },
    {
      number: "02",
      title: "Build",
      description: "Design architecture, implement agents, integrate APIs, and secure the pipeline.",
    },
    {
      number: "03",
      title: "Scale",
      description: "Deploy with observability, optimize costs, and iterate based on real usage.",
    },
  ],
};

// ============================================================================
// Metrics Section Configuration
// ============================================================================

export interface MetricsConfig {
  title: string;
  metrics: {
    value: string;
    label: string;
  }[];
}

export const metricsConfig: MetricsConfig = {
  title: "Impact",
  metrics: [
    {
      value: "10M+",
      label: "Data points processed monthly",
    },
    {
      value: "99.9%",
      label: "Uptime across agent systems",
    },
    {
      value: "40%",
      label: "Average support cost reduction",
    },
  ],
};
