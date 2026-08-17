export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'Shopify Development' | 'Brand Identity & Packaging' | 'Shopify Design' | 'Copywriting';
  categoryTag: string;
  year: string;
  summary: string;
  coverImage: string;
  galleryImages: string[];
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  deliverables: string[];
  techStack: string[];
  liveUrl?: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  iconName: string;
  highlightTag?: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  duration: string;
  description: string;
  keyOutputs: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
  metricHighlight?: string;
  projectCategory: string;
}

export interface StudioInfo {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSubline: string;
  location: string;
  timezone: string;
  founderName: string;
  founderRole: string;
  founderBio: string;
  founderImage: string;
  email: string;
  socials: {
    behance?: string;
    upwork?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    github?: string;
  };
  stats: { label: string; value: string; description: string }[];
}
