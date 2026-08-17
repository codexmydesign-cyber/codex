import { StudioInfo, Service, Project, ProcessStep, Testimonial } from '../types';

// Importing generated assets
import skincareImg from '../assets/images/skincare_brand_mockup_1786457282628.jpg';
import fragranceImg from '../assets/images/fragrance_packaging_mockup_1786457294615.jpg';
import fashionImg from '../assets/images/fashion_shopify_mockup_1786457308680.jpg';
import founderImg from '../assets/images/studio_founder_portrait_1786457323842.jpg';
import wellnessImg from '../assets/images/wellness_packaging_mockup_1786457335272.jpg';

/* 
====================================================================
  CODEX DESIGNER — EDITABLE STUDIO DATA & PLACEHOLDERS
  Replace any string values below to customize your portfolio content.
====================================================================
*/

export const STUDIO_INFO: StudioInfo = {
  name: "CODEX",
  tagline: "Luxury E-Commerce & Shopify Studio",
  heroHeadline: "Shopify Design & Brand Identity For Brands That Mean Business",
  heroSubline: "Specializing in high-converting Shopify Plus stores, editorial packaging design, and bespoke brand strategy for luxury skincare, fragrance, and lifestyle houses worldwide.",
  location: "Lagos, Nigeria",
  timezone: "GMT+1",
  founderName: "Codex",
  founderRole: "Founder & Creative Lead",
  founderBio: "Based in Lagos and serving global e-commerce clients across London, Paris, New York, and Dubai. CODEX merges meticulous European luxury typography with conversion-engineered Shopify architecture. With over 6 years of focused experience, we elevate ambitious brands from initial concept to high-volume revenue engines.",
  founderImage: "https://res.cloudinary.com/jsd7si2j/image/upload/v1786638472/my_profile_image.jpg",
  email: "codexmydesign@gmail.com", // EDITABLE: Studio contact email
  socials: {
    behance: "https://www.behance.net/Mercyoluwanifemi",
    upwork: "https://www.upwork.com/freelancers/~0194c10a4325542705",
    linkedin: "https://www.linkedin.com/in/mercy-oluwanifemi-9033153b3/",
  },
  stats: [
    {
      label: "Client Revenue Generated",
      value: "$18.4M+",
      description: "Tracked revenue growth across launched Shopify storefronts."
    },
    {
      label: "Shopify Stores Built",
      value: "42+",
      description: "Custom themes and headless storefronts developed."
    },
    {
      label: "Conversion Uplift Avg",
      value: "+46%",
      description: "Average conversion rate improvement post-redesign."
    },
    {
      label: "Client Satisfaction",
      value: "99.8%",
      description: "On-time delivery and long-term retainer partnerships."
    }
  ]
};

export const SERVICES: Service[] = [
  {
    id: "shopify-dev",
    number: "01",
    title: "Shopify Development",
    shortDesc: "CustomLiquid theme architecture, headless Shopify, fast performance, and subscription integrations built for scale.",
    fullDesc: "We build bespoke, lightning-fast Shopify themes engineered for high conversion rates. Zero bloat, custom liquid code, seamlessly integrated with Recharge, Klaviyo, and custom app integrations.",
    deliverables: [
      "Bespoke Shopify Theme Build",
      "Mobile-First Speed Optimization (<1.2s)",
      "Custom Product Configurator / Bundles",
      "Cart Drawer & Upsell Engine",
      "ERP & Inventory Sync Integration"
    ],
    iconName: "Code2",
    highlightTag: "Core Expertise"
  },
  {
    id: "brand-packaging",
    number: "02",
    title: "Brand Identity & Packaging",
    shortDesc: "Tactile packaging design, luxury typography systems, metallic foil detailing, and unboxing experiences.",
    fullDesc: "Position your skincare or luxury brand above the noise. We create holistic brand guidelines, print-ready packaging dies, foil embossing specs, and physical unboxing journeys that turn first-time buyers into brand advocates.",
    deliverables: [
      "Visual Identity System & Style Guide",
      "Secondary & Primary Box Packaging Dies",
      "Bottles, Jars & Dropper Label Artwork",
      "Foil Embossing & Special Printing Specs",
      "3D Product Photorealistic Renderings"
    ],
    iconName: "PackageCheck",
    highlightTag: "Luxury Focus"
  },
  {
    id: "shopify-design",
    number: "03",
    title: "Shopify Design & Redesign",
    shortDesc: "Transforming stale e-commerce layouts into captivating, editorial digital flagships that command premium pricing.",
    fullDesc: "Is your existing store underperforming? We conduct deep UX audits, redesign every key touchpoint (Homepage, PDP, Collection Grids, Cart Drawer), and craft bespoke interfaces that resonate with luxury consumers.",
    deliverables: [
      "Full UX/UI Store Redesign (Figma)",
      "Conversion-Rate Optimization (CRO)",
      "Custom Editorial Storytelling Sections",
      "Interactive Before/After & Shade Finders",
      "Design System & UI Component Library"
    ],
    iconName: "LayoutTemplate",
    highlightTag: "High ROI"
  },
  {
    id: "copywriting",
    number: "04",
    title: "E-Commerce Copywriting",
    shortDesc: "Persuasive product copy, brand voice formulation, headline craft, and high-converting email campaign messaging.",
    fullDesc: "Words that sell without sounding pushy. We craft confident, editorial brand copy that speaks directly to high-net-worth consumers, highlights ingredient science, and drives add-to-cart velocity.",
    deliverables: [
      "Brand Voice & Messaging Manifesto",
      "Product Description Pages (PDP) Copy",
      "Hero Value Proposition Headlines",
      "Klaviyo Automated Welcome Flows",
      "Packaging Copy & Regulatory Layouts"
    ],
    iconName: "Feather",
    highlightTag: "Conversion Driver"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "beauty-skincare",
    title: "Beauty & Skincare Website",
    client: "Aurora Skin Paris",
    category: "Shopify Development",
    categoryTag: "SHOPIFY • BEAUTY",
    year: "2026",
    summary: "Complete visual identity, sustainable amber glass bottle packaging with gold hot-stamping, and custom Shopify store launch.",
    coverImage: "https://res.cloudinary.com/jsd7si2j/image/upload/v1786958305/imageye___-_imgi_90_0c1f2b252462027.6a4fdabb72ba9.jpg",
    galleryImages: [
      "https://res.cloudinary.com/jsd7si2j/image/upload/v1786958305/imageye___-_imgi_90_0c1f2b252462027.6a4fdabb72ba9.jpg",
      wellnessImg
    ],
    metrics: [
      { label: "Sales Increase", value: "+180%" },
      { label: "Avg Order Value", value: "$145" }
    ],
    challenge: "Aurora Skin needed to transition from an artisanal apothecary brand to a global luxury skincare house capable of competing with top beauty brands.",
    solution: "We designed a refined monogram brand mark, bespoke matte glass packaging specs with 24k gold leaf typography, and a minimalist Shopify flagship store highlighting ingredient purity and clinical trials.",
    deliverables: [
      "Brand Guidelines & Monogram",
      "Custom Amber Dropper Bottles & Boxes",
      "Custom Shopify Liquid Theme",
      "Subscription Bundling Engine"
    ],
    techStack: ["Shopify Plus", "Liquid", "Tailwind CSS", "Figma", "3D Blender"],
    liveUrl: "https://example.com/aurora-demo",
    testimonial: {
      quote: "CODEX DESIGNER transformed our brand overnight. Our relaunch generated $240k in the first month alone. The craftsmanship is unmatched.",
      author: "Élodie Laurent",
      role: "Co-Founder",
      company: "Aurora Skin Paris"
    }
  },
  {
    id: "jewellery-ecommerce",
    title: "Ecommerce For Jewellery Website",
    client: "Maison Solène London",
    category: "Brand Identity & Packaging",
    categoryTag: "SHOPIFY • JEWELLERY",
    year: "2025",
    summary: "Bespoke fine jewellery e-commerce experience with 360-degree gem preview, ring size finder, and velvet unboxing packaging.",
    coverImage: "https://res.cloudinary.com/jsd7si2j/image/upload/v1786965965/imageye___-_imgi_104_d73e59250199097.6a1969fb21e60.png",
    galleryImages: [
      "https://res.cloudinary.com/jsd7si2j/image/upload/v1786965965/imageye___-_imgi_104_d73e59250199097.6a1969fb21e60.png",
      fragranceImg
    ],
    metrics: [
      { label: "Conversion Rate", value: "4.8%" },
      { label: "Return Customer Rate", value: "38%" }
    ],
    challenge: "Selling high-ticket fine jewellery online requires an uncompromised digital aesthetic and virtual try-on clarity that establishes immediate trust.",
    solution: "We developed a custom ring customizer on Shopify alongside dark velvet packaging boxes with gold foil embossing that customers cherish.",
    deliverables: [
      "Jewellery Box & Packaging Design",
      "Ring Size Finder Custom Shopify App",
      "Editorial Brand Photography Guidelines",
      "Klaviyo Automated Post-Purchase Sequences"
    ],
    techStack: ["Shopify", "JavaScript", "Custom Liquid", "Klaviyo"],
    liveUrl: "https://example.com/maison-solene",
    testimonial: {
      quote: "Working with Codex was the single best investment we made for Maison Solène. Our online jewellery store receives daily praise.",
      author: "Julian Vance",
      role: "Creative Director",
      company: "Maison Solène London"
    }
  },
  {
    id: "furniture-interior",
    title: "Ecommerce For Furniture Interior Design",
    client: "Atelier Kuro Studio",
    category: "Shopify Development",
    categoryTag: "SHOPIFY • FURNITURE",
    year: "2025",
    summary: "Minimalist luxury furniture & interior design flagship store with interactive room planner, swatch ordering, and freight checkout.",
    coverImage: "https://res.cloudinary.com/jsd7si2j/image/upload/v1786967265/Shopify_Ecommerce_For_Interior_Design____Behance.png",
    galleryImages: [
      "https://res.cloudinary.com/jsd7si2j/image/upload/v1786967265/Shopify_Ecommerce_For_Interior_Design____Behance.png",
      fashionImg
    ],
    metrics: [
      { label: "Mobile Checkout Speed", value: "0.9s" },
      { label: "YoY Revenue Growth", value: "+210%" }
    ],
    challenge: "Atelier Kuro was losing high-end interior designer orders due to a slow store that failed to present custom furniture textures effectively.",
    solution: "We re-architected their digital flagship with a sleek, high-contrast dark UI, seamless room planner lookbooks, and material swatch sample ordering.",
    deliverables: [
      "Custom Shopify Plus Development",
      "Interactive Room & Furniture Lookbook",
      "Trade & Designer VIP Portal",
      "Multi-Currency & Global Freight Integration"
    ],
    techStack: ["Shopify Plus", "React", "GraphQL Storefront API", "Tailwind CSS"],
    liveUrl: "https://example.com/kuro-demo",
    testimonial: {
      quote: "The store runs as smoothly as a fine Italian watch. CODEX DESIGNER understands true luxury ecommerce better than big agencies.",
      author: "Kenji Sato",
      role: "Head of Digital",
      company: "Atelier Kuro Tokyo"
    }
  },
  {
    id: "health-wellness",
    title: "Health & Wellness Supplement Brand",
    client: "Botanique Wellness Co",
    category: "Shopify Design",
    categoryTag: "SHOPIFY • HEALTH & WELLNESS",
    year: "2025",
    summary: "Shopify store redesign for clinical wellness supplements, focusing on ingredient transparency, subscription bundling, and routine quiz.",
    coverImage: "https://res.cloudinary.com/jsd7si2j/image/upload/v1786968584/Shopify_Ecommerce_For_Health_Wellness_Website____Behance_1.png",
    galleryImages: [
      "https://res.cloudinary.com/jsd7si2j/image/upload/v1786968584/Shopify_Ecommerce_For_Health_Wellness_Website____Behance_1.png",
      fragranceImg
    ],
    metrics: [
      { label: "AOV Uplift", value: "+$42" },
      { label: "Cart Abandonment Drop", value: "-24%" }
    ],
    challenge: "High cart abandonment rates due to cluttered product pages that failed to explain complex clinical botanical supplement ingredients.",
    solution: "We restructured the Product Detail Page (PDP) with sticky add-to-cart drawer, ingredient popup modals, clinical trial charts, and an instant 3-step supplement routine builder.",
    deliverables: [
      "PDP Conversion Redesign",
      "Custom Supplement Routine Builder Widget",
      "Recharge Subscription Portal Customization",
      "Clean Wellness Seal Badging System"
    ],
    techStack: ["Shopify", "AlpineJS", "Recharge API", "Figma"],
    liveUrl: "https://example.com/botanique-demo",
    testimonial: {
      quote: "Our AOV jumped by $42 in less than 30 days after launching CODEX's supplement routine builder. Highly recommended!",
      author: "Dr. Clara Mercer",
      role: "Founder & Lead Chemist",
      company: "Botanique Wellness"
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    phase: "Discover & Audit",
    title: "Deep Dive & Strategy Brief",
    duration: "Week 1",
    description: "We analyze your brand positioning, target customer psychographics, competitor gaps, and existing store metrics to formulate a bulletproof project roadmap.",
    keyOutputs: [
      "Brand Positioning Brief",
      "UX & Conversion Audit",
      "E-Commerce Architecture Map",
      "Project Timeline & Milestones"
    ]
  },
  {
    number: "02",
    phase: "Identity & Design",
    title: "Editorial Design & Prototypes",
    duration: "Weeks 2–3",
    description: "Creating high-fidelity Figma prototypes and tactile packaging specifications. We refine typography, color palettes, micro-interactions, and 3D renders until perfection.",
    keyOutputs: [
      "Figma Desktop & Mobile Prototypes",
      "Packaging Die-line Specifications",
      "3D Product Mockups",
      "Copywriting & Headline Book"
    ]
  },
  {
    number: "03",
    phase: "Shopify Build",
    title: "Clean Liquid & Custom Code",
    duration: "Weeks 4–5",
    description: "Translating approved designs into ultra-fast, custom Liquid code on Shopify. Rigorous cross-browser testing, mobile responsiveness, and app integration.",
    keyOutputs: [
      "Bespoke Shopify Theme",
      "Custom Cart Drawer & Upsells",
      "Speed Optimization (<1.2s PageSpeed)",
      "App Setup (Klaviyo, Recharge, Yotpo)"
    ]
  },
  {
    number: "04",
    phase: "Launch & Scale",
    title: "Quality Assurance & Go-Live",
    duration: "Week 6",
    description: "Seamless domain migration, 301 redirect mapping to preserve SEO rankings, payment gateway testing, and a 30-day post-launch warranty period.",
    keyOutputs: [
      "Live Shopify Store Launch",
      "Client Video Training Portal",
      "SEO & Analytics Audit",
      "30-Day Post-Launch Support"
    ]
  }
];

export const CLIENT_LOGOS = [
  { name: "Aurora Skin Paris", location: "France" },
  { name: "Maison Solène", location: "UK" },
  { name: "Atelier Kuro", location: "Japan" },
  { name: "Botanique Elixirs", location: "USA" },
  { name: "Lagos Atelier", location: "Nigeria" },
  { name: "Verve Beauty", location: "UAE" }
];

export const FAQS = [
  {
    question: "Where is CODEX DESIGNER located?",
    answer: "We are an independent creative studio based in Lagos, Nigeria, working seamlessly with international luxury and e-commerce brands in London, Paris, New York, Los Angeles, and Dubai."
  },
  {
    question: "What is your typical project timeline?",
    answer: "A full brand identity + custom Shopify store development project typically takes 4 to 6 weeks from kickoff to launch. Single service projects (e.g. store redesign or packaging design only) usually take 2 to 3 weeks."
  },
  {
    question: "Do you work with existing Shopify stores or only new builds?",
    answer: "Both! We frequently perform complete Shopify theme redesigns, speed optimizations, and CRO updates for established brands generating over $50k/month, as well as launching flagship stores for new luxury ventures."
  },
  {
    question: "How do we get started?",
    answer: "Simply click 'Start a Project' or email codexmydesign@gmail.com with your project brief. We will schedule a 20-minute strategy call to discuss your goals, scope, and timeline."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "aurora",
    quote: "CODEX DESIGNER transformed our brand overnight. Our relaunch generated $240,000 in the first 30 days alone. The typography, custom Liquid theme, and amber glass packaging design are world-class.",
    author: "Élodie Laurent",
    role: "Co-Founder & CEO",
    company: "Aurora Skin Paris",
    location: "Paris, France",
    metricHighlight: "+180% First-Month Sales",
    projectCategory: "Brand Identity & Shopify Build"
  },
  {
    id: "solene",
    quote: "Working with Codex was the single best investment we made for Maison Solène. Selling $280 fragrances online without scent testing is tough, but the custom scent quiz and velvet unboxing packaging yielded immediate trust.",
    author: "Julian Vance",
    role: "Creative Director",
    company: "Maison Solène London",
    location: "London, UK",
    metricHighlight: "4.8% Conversion Rate",
    projectCategory: "Luxury Fragrance & Packaging"
  },
  {
    id: "kuro",
    quote: "The store runs as smoothly as a fine Swiss chronograph. CODEX DESIGNER understands luxury e-commerce at a level far exceeding big traditional agencies. Mobile checkout speed and VIP portals were executed flawlessly.",
    author: "Kenji Sato",
    role: "Head of Digital Strategy",
    company: "Atelier Kuro Studio",
    location: "Tokyo & Milan",
    metricHighlight: "<0.9s Mobile Speed",
    projectCategory: "Shopify Plus Development"
  }
];
