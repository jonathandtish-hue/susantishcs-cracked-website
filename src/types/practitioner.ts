/**
 * Practitioner Data Types
 * These interfaces define the structure of practitioner data throughout the application
 */

export interface Service {
  title: string;
  description: string;
  tags?: string[];
  icon?: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  address?: string;
  skype?: string;
  website?: string;
}

export interface SocialMedia {
  platform: string;
  url: string;
  handle?: string;
}

export interface Testimonial {
  name: string;
  text: string;
  role?: string;
  avatar?: string;
}

export interface ResourceLink {
  title: string;
  url: string;
  description?: string;
  category?: string;
}

export interface AudioResource {
  title: string;
  url: string;
  description?: string;
  duration?: string;
  date?: string;
}

export interface Credential {
  title: string;
  institution?: string;
  year?: string;
  description?: string;
}

export interface PractitionerData {
  // Basic Information
  name: string;
  title: string;
  tagline?: string;
  bio: string;
  longBio?: string;
  yearsExperience?: number;
  
  // Professional Information
  specialties?: string[];
  credentials?: Credential[];
  approach?: string;
  
  // Services
  services: Service[];
  
  // Contact
  contact: ContactInfo;
  socialMedia?: SocialMedia[];
  
  // Additional Content
  quote?: string;
  quoteAuthor?: string;
  testimonials?: Testimonial[];
  resources?: ResourceLink[];
  audioResources?: AudioResource[];
  
  // Media
  profileImage?: string;
  logoImage?: string;
  
  // SEO & Metadata
  seo?: {
    title: string;
    description: string;
    keywords: string[];
  };
  
  // Theme customization
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    accentColor?: string;
  };
}

