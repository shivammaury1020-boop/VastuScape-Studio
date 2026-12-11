export interface StudioConfig {
  brandName: string;
  tagline: string;
  primaryPhoneDisplay: string;
  primaryPhoneRaw: string;
  whatsappNumber: string;
  instagramBioPhoneDisplay: string;
  instagramBioPhoneRaw: string;
  instagramUrl: string;
  instagramHandle: string;
  regionDisplay: string;
  /** Populate via VITE_STUDIO_EMAIL once client confirms official email */
  confirmedEmail: string | null;
  /** Populate via VITE_STUDIO_ADDRESS once client confirms exact street address */
  confirmedAddress: string | null;
  /** Populate via VITE_STUDIO_DOMAIN once client confirms production domain */
  confirmedDomain: string | null;
  /** Populate via VITE_GOOGLE_MAPS_EMBED_URL once exact studio address is confirmed */
  googleMapsEmbedUrl: string | null;
}

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : ({} as Record<string, string | undefined>);

const cleanOptional = (value?: string): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const STUDIO_CONFIG: StudioConfig = {
  brandName: 'VastuScape Studio',
  tagline: 'Architecture & Interior Design',
  primaryPhoneDisplay: '+91 87004 40536',
  primaryPhoneRaw: '+918700440536',
  whatsappNumber: '918700440536',
  instagramBioPhoneDisplay: '+91 89205 94423',
  instagramBioPhoneRaw: '+918920594423',
  instagramUrl: 'https://www.instagram.com/vastuscape.studio/',
  instagramHandle: '@vastuscape.studio',
  regionDisplay: 'Delhi NCR, India',
  confirmedEmail: cleanOptional(env.VITE_STUDIO_EMAIL),
  confirmedAddress: cleanOptional(env.VITE_STUDIO_ADDRESS),
  confirmedDomain: cleanOptional(env.VITE_STUDIO_DOMAIN),
  googleMapsEmbedUrl: cleanOptional(env.VITE_GOOGLE_MAPS_EMBED_URL),
};

export const PROJECT_TYPES = [
  'Residential',
  'Commercial',
  'Renovation',
  'Architecture',
  'Modular Kitchen',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹5 Lakhs',
  '₹5–10 Lakhs',
  '₹10–20 Lakhs',
  '₹20–40 Lakhs',
  '₹40 Lakhs+',
  'Discuss Personally',
] as const;

export const PREFERRED_TIME_OPTIONS = [
  'Morning (10:00 AM – 12:30 PM)',
  'Afternoon (1:00 PM – 4:00 PM)',
  'Evening (4:30 PM – 7:00 PM)',
  'Flexible',
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'An in-depth conversation about your property, timelines, lifestyle needs, and design aspirations—either over a call or at site.',
    deliverable: 'Project brief & scope alignment',
  },
  {
    step: '02',
    title: 'Understanding Your Vision',
    description:
      'Site measurements, natural daylight analysis, spatial circulation studies, and Vastu-conscious layout considerations tailored to your family or brand.',
    deliverable: 'Measured drawings & spatial program',
  },
  {
    step: '03',
    title: 'Concept & Design Development',
    description:
      'Architectural zoning, furniture layouts, bespoke millwork concepts, and photorealistic 3D visual narratives that make every proportion tangible.',
    deliverable: '2D layouts & 3D spatial visualizations',
  },
  {
    step: '04',
    title: 'Material & Finish Selection',
    description:
      'Curating natural stones, veneers, architectural hardware, upholstery textiles, and warm lighting fixtures so every surface ages with quiet grace.',
    deliverable: 'Tactile material & finish board',
  },
  {
    step: '05',
    title: 'Design Finalization',
    description:
      'Detailed working drawings covering electrical, lighting, plumbing, joinery, ceiling profiles, and bill of quantities ready for disciplined execution.',
    deliverable: 'Good-for-construction drawing set',
  },
  {
    step: '06',
    title: 'Execution & Handover',
    description:
      'Coordinated site supervision, craftsmanship quality checks, styling, and final walkthrough so the finished space honours every drawn detail.',
    deliverable: 'Site oversight & curated handover',
  },
] as const;

export const WHY_CHOOSE_US_PILLARS = [
  {
    index: '01',
    title: 'Thoughtful Design Approach',
    description:
      'Every project begins by listening—studying how light moves through your rooms and how daily rituals unfold before a single line is drawn.',
  },
  {
    index: '02',
    title: 'Functional Space Planning',
    description:
      'Clear circulation, intelligent storage architecture, and balanced proportions ensure beauty never comes at the expense of effortless daily living.',
  },
  {
    index: '03',
    title: 'Personalized Interiors',
    description:
      'No catalogue formulas or repeated templates. Each residence or commercial environment is shaped around the character and rhythm of its occupants.',
  },
  {
    index: '04',
    title: 'Material & Finish Selection',
    description:
      'Honest natural materials—honed stone, fluted timber, lime plaster, and matte bronze—curated for tactile richness, durability, and Indian climate longevity.',
  },
  {
    index: '05',
    title: 'Attention to Detail',
    description:
      'Shadow gaps, concealed hinges, lighting color temperatures, and custom joinery intersections are resolved on paper long before fabrication.',
  },
  {
    index: '06',
    title: 'Structured Project Coordination',
    description:
      'Transparent design milestones, clear working drawings, and optional turnkey coordination aligned to your confirmed scope and schedule.',
  },
] as const;
