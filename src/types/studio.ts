export type ProjectCategory =
  | 'All Projects'
  | 'Residential'
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Kitchens'
  | 'Commercial'
  | 'Architecture';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  aspect?: 'landscape' | 'portrait' | 'wide';
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  secondaryCategories?: Array<Exclude<ProjectCategory, 'All Projects'>>;
  /** Location shown only when verified; concept studies omit fake client addresses */
  verifiedLocation?: string;
  scopeLabel: string;
  isConceptStudy: boolean;
  shortDescription: string;
  overview: string;
  designConcept: string;
  materialsAndFinishes: string[];
  coverImage: ProjectImage;
  gallery: ProjectImage[];
  featured: boolean;
  gridSpan?: 'large' | 'tall' | 'standard';
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  approach: string[];
  relatedProjectSlugs: string[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export type ConsultationProjectType =
  | 'Residential'
  | 'Commercial'
  | 'Renovation'
  | 'Architecture'
  | 'Modular Kitchen'
  | 'Other';

export type BudgetRange =
  | 'Under ₹5 Lakhs'
  | '₹5–10 Lakhs'
  | '₹10–20 Lakhs'
  | '₹20–40 Lakhs'
  | '₹40 Lakhs+'
  | 'Discuss Personally';

export type PreferredTimeWindow =
  | 'Morning (10:00 AM – 12:30 PM)'
  | 'Afternoon (1:00 PM – 4:00 PM)'
  | 'Evening (4:30 PM – 7:00 PM)'
  | 'Flexible';

export interface ConsultationFormInput {
  name: string;
  phone: string;
  email: string;
  projectType: ConsultationProjectType | '';
  propertyType: string;
  location: string;
  budget: BudgetRange | '';
  preferredDate: string;
  preferredTime: PreferredTimeWindow | '';
  description: string;
  honeypot?: string;
  formOpenedAt?: number;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  honeypot?: string;
  formOpenedAt?: number;
}

export interface ValidationResult<T> {
  valid: boolean;
  errors: Partial<Record<keyof T, string>>;
}
