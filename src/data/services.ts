import type { ServiceItem } from '../types/studio';

export const GENERATED_IMAGES = {
  heroResidence: '/src/assets/images/hero_luxury_residence_1796966758730.jpg',
  kitchenMarble: '/src/assets/images/editorial_kitchen_marble_1796966761496.jpg',
  masterBedroom: '/src/assets/images/editorial_master_bedroom_1796966760844.jpg',
  livingLounge: '/src/assets/images/editorial_living_lounge_1796966766858.jpg',
  commercialStudio: '/src/assets/images/editorial_commercial_studio_1796966764177.jpg',
  modernVilla: '/src/assets/images/editorial_modern_villa_1796966761617.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: 'residential-interior-design',
    index: '01',
    title: 'Residential Interior Design',
    shortTitle: 'Residential Interiors',
    summary:
      'Cohesive, timeless home interiors tailored to how your family gathers, rests, and lives every day.',
    overview:
      'From high-rise luxury apartments to independent residences across Delhi NCR, we compose calm, deeply personal interiors where architectural clarity meets tactile warmth. Every surface, millwork profile, and daylight axis is orchestrated for enduring comfort rather than fleeting trends.',
    image: GENERATED_IMAGES.heroResidence,
    imageAlt: 'Warm luxury residential living room with travertine fireplace and walnut millwork',
    benefits: [
      'Spatial layouts calibrated to family routines, privacy gradients, and natural daylight.',
      'Custom furniture and built-in joinery detailed for seamless storage without visual clutter.',
      'Curated natural material palettes—stone, lime plaster, timber, and muted bronze—that age gracefully.',
      'Layered architectural and decorative lighting plans tailored for morning clarity and evening warmth.',
    ],
    approach: [
      'Lifestyle mapping and site daylight orientation study before drafting initial spatial zoning.',
      '3D spatial modeling paired with physical stone, veneer, and fabric sample boards.',
      'Complete good-for-construction drawings for civil, electrical, HVAC, ceiling, and bespoke millwork.',
    ],
    relatedProjectSlugs: ['veranda-travertine-residence', 'atelier-sunlit-lounge', 'linen-sanctuary-suite'],
    faqs: [
      {
        question: 'When is the ideal time to engage VastuScape Studio for a residential project?',
        answer:
          'Ideally 2 to 4 months prior to possession or structural handover. Early involvement allows us to resolve electrical points, plumbing routes, and partition adjustments cleanly without rework.',
      },
      {
        question: 'Do you design both bare-shell apartments and builder-finished homes?',
        answer:
          'Yes. We work on bare-shell residences requiring full spatial articulation as well as builder-finished homes where thoughtful joinery, lighting, finishes, and furniture transform the entire atmosphere.',
      },
      {
        question: 'Can Vastu principles be integrated subtly into contemporary interiors?',
        answer:
          'Yes. We align directional zoning, entry poise, kitchen placement, and daylight harmony thoughtfully so contemporary aesthetics and spatial balance work effortlessly together.',
      },
    ],
    seoTitle: 'Residential Interior Design in Delhi NCR | VastuScape Studio',
    seoDescription:
      'Bespoke residential interior design by VastuScape Studio. Timeless luxury homes crafted with architectural discipline, natural materials, and thoughtful space planning.',
  },
  {
    slug: 'commercial-interior-design',
    index: '02',
    title: 'Commercial Interior Design',
    shortTitle: 'Commercial Interiors',
    summary:
      'Refined studios, executive offices, and boutique hospitality spaces that express brand authority with quiet poise.',
    overview:
      'Commercial environments communicate your brand standards the moment a guest or colleague steps across the threshold. We design boutiques, executive suites, client lounges, and creative studios that balance acoustic calm, ergonomic clarity, and unmistakable architectural presence.',
    image: GENERATED_IMAGES.commercialStudio,
    imageAlt: 'Minimalist commercial reception studio with monolithic limestone desk and oak ceiling slats',
    benefits: [
      'Arrival and reception experiences crafted to build immediate client confidence.',
      'Acoustic zoning, task lighting, and ergonomic workstation flow for focused teams.',
      'High-durability commercial finishes selected to maintain luxury appeal under daily footfall.',
      'Integrated brand materiality without loud signage or short-lived decorative gimmicks.',
    ],
    approach: [
      'Workflow, client journey, and operational zoning analysis tailored to your business model.',
      'Spatial concept design balancing open collaboration areas with private meeting rooms.',
      'Coordinated MEP, acoustic, and lighting documentation for smooth contractor execution.',
    ],
    relatedProjectSlugs: ['monolith-executive-atelier', 'courtyard-sandstone-villa'],
    faqs: [
      {
        question: 'What types of commercial projects do you undertake?',
        answer:
          'We design boutique offices, design studios, client-facing advisory suites, luxury retail showrooms, and intimate hospitality lounges across Delhi NCR.',
      },
      {
        question: 'How do you balance design ambition with commercial lease timelines?',
        answer:
          'We structure design sign-offs around long-lead items—stone, glass partitions, lighting, and custom joinery—so site work progresses predictably within your handover schedule.',
      },
    ],
    seoTitle: 'Commercial Interior Design Studio | VastuScape Studio',
    seoDescription:
      'Architectural commercial interiors for executive offices, studios, and boutique retail spaces by VastuScape Studio in Delhi NCR.',
  },
  {
    slug: 'architectural-design',
    index: '03',
    title: 'Architectural Design',
    shortTitle: 'Architectural Design',
    summary:
      'Contemporary residential and villa architecture shaped around proportion, climate response, and indoor-outdoor serenity.',
    overview:
      'Great interiors begin with honest architecture. Our architectural practice designs contemporary homes and bespoke residential buildings anchored by clear structural grids, shaded transitional verandas, courtyard daylighting, and tactile stone-and-timber envelopes tailored to North India’s climate.',
    image: GENERATED_IMAGES.modernVilla,
    imageAlt: 'Contemporary luxury sandstone and concrete residence at twilight with reflection pool',
    benefits: [
      'Passive climate sensitivity—deep overhangs, vertical louvers, and cross-ventilation strategies.',
      'Seamless continuity between exterior massing, landscape courts, and interior spatial volumes.',
      'Disciplined structural coordination to maximize column-free sightlines and natural light.',
      'Enduring stone, concrete, and bronze facade expressions free from ornamental clutter.',
    ],
    approach: [
      'Site orientation, solar path, setback, and regulatory feasibility study.',
      'Volumetric massing, courtyard planning, and architectural facade articulation.',
      'Integrated architectural and interior detailing so structure and finish read as one unified work.',
    ],
    relatedProjectSlugs: ['courtyard-sandstone-villa', 'veranda-travertine-residence'],
    faqs: [
      {
        question: 'Do you handle both architecture and interior design for independent residences?',
        answer:
          'Yes. Commissioning architecture and interiors together allows window proportions, ceiling heights, and structural walls to be designed directly around the interior spatial experience.',
      },
      {
        question: 'How do you address Delhi NCR summer heat in modern glass-forward homes?',
        answer:
          'We pair recessed glazing and bronze solar louvers with thermal wall assemblies, shaded verandas, and landscape water buffers so interiors remain luminous yet cool.',
      },
    ],
    seoTitle: 'Contemporary Architectural Design | VastuScape Studio',
    seoDescription:
      'Modern luxury residential and villa architecture in Delhi NCR. Climate-responsive design, refined material envelopes, and cohesive spatial planning.',
  },
  {
    slug: 'modular-kitchen-design',
    index: '04',
    title: 'Modular Kitchen Design',
    shortTitle: 'Modular Kitchens',
    summary:
      'Precision-engineered luxury kitchens pairing natural stone islands, fluted timber cabinetry, and effortless ergonomics.',
    overview:
      'The contemporary Indian kitchen works hard—balancing heavy everyday cooking with open-plan hosting. We design bespoke modular and architectural kitchens that unite ergonomic work triangles, durable moisture-resistant carcasses, concealed appliance garages, and honed quartzite or granite counters.',
    image: GENERATED_IMAGES.kitchenMarble,
    imageAlt: 'Luxury modular kitchen with honed quartzite island and fluted smoked oak cabinetry',
    benefits: [
      'Tailored dry-kitchen and wet-utility zoning designed for real Indian culinary habits.',
      'Precision hardware systems, pull-out pantries, and soft-close joinery built for daily longevity.',
      'Task and under-cabinet linear lighting integrated cleanly into architectural millwork.',
      'Heat- and stain-conscious countertop and backsplash material curation.',
    ],
    approach: [
      'Appliance inventory, storage audit, and culinary workflow planning.',
      'Millimeter-accurate cabinetry elevations, island clearances, and ventilation detailing.',
      'Coordination of plumbing, electrical load points, and stone fabrication templates.',
    ],
    relatedProjectSlugs: ['quartzite-atelier-kitchen', 'veranda-travertine-residence'],
    faqs: [
      {
        question: 'Can you design an open kitchen that still manages Indian cooking aromas?',
        answer:
          'Yes. We design concealed high-suction ducting, pocket fluted-glass partitions, or dual dry/wet kitchen layouts so you enjoy visual openness alongside practical everyday containment.',
      },
      {
        question: 'What finishes work best for luxury kitchens in terms of maintenance?',
        answer:
          'Honed quartzite or premium engineered stone counters paired with matte PU lacquer, textured fluted oak veneers, and anodized bronze profiles offer rich aesthetics with straightforward upkeep.',
      },
    ],
    seoTitle: 'Luxury Modular Kitchen Design | VastuScape Studio',
    seoDescription:
      'Bespoke modular kitchens designed for modern Indian homes. Natural quartzite islands, fluted cabinetry, ergonomic storage, and seamless appliance integration.',
  },
  {
    slug: 'bedroom-living-room-design',
    index: '05',
    title: 'Bedroom & Living Room Design',
    shortTitle: 'Bedrooms & Living Rooms',
    summary:
      'Restful private sanctuaries and gracious living rooms defined by serene proportion, custom upholstery, and warm light.',
    overview:
      'Living rooms carry the social heartbeat of a home, while bedrooms should restore calm at the end of every day. We craft bespoke living lounges and bedroom suites using layered natural textiles, custom wardrobes, subtle acoustic softness, and low-glare evening lighting.',
    image: GENERATED_IMAGES.masterBedroom,
    imageAlt: 'Serene warm ivory master bedroom with oak platform bed and sheer daylight curtains',
    benefits: [
      'Balanced conversational seating zones and clear sightlines for living and dining spaces.',
      'Restorative bedroom palettes, blackout-plus-sheer drapery detailing, and bedside ergonomics.',
      'Walk-in and built-in wardrobe architecture organized around your actual attire and accessories.',
      'Bespoke feature walls executed through texture, stone, and fluting rather than busy wallpaper.',
    ],
    approach: [
      'Room proportion study, furniture scale calibration, and circulation clearance verification.',
      'Custom joinery design for media walls, bookshelves, headboards, and dressing suites.',
      'Textile, rug, art placement, and ambient dimming specification.',
    ],
    relatedProjectSlugs: ['linen-sanctuary-suite', 'atelier-sunlit-lounge'],
    faqs: [
      {
        question: 'Can I engage VastuScape Studio specifically for living areas and bedrooms?',
        answer:
          'Yes. While we frequently design entire homes, we also take on focused room-suite commissions where a living-dining expanse or master bedroom suite deserves complete architectural refinement.',
      },
      {
        question: 'Do you design custom beds, sofas, and side tables?',
        answer:
          'Yes. Many of our living and bedroom pieces are custom proportioned to the room so circulation paths, window heights, and architectural sightlines feel effortlessly resolved.',
      },
    ],
    seoTitle: 'Luxury Bedroom & Living Room Interior Design | VastuScape Studio',
    seoDescription:
      'Thoughtful bedroom sanctuaries and contemporary living room interiors designed with bespoke furniture, natural linen, and warm architectural lighting.',
  },
  {
    slug: 'turnkey-interior-solutions',
    index: '06',
    title: 'Turnkey Interior Solutions',
    shortTitle: 'Turnkey Solutions',
    summary:
      'Single-point design-to-delivery coordination for clients seeking disciplined craftsmanship and minimal daily friction.',
    overview:
      'Translating architectural drawings into finished stone, joinery, and light requires rigorous site coordination. Where turnkey scope is confirmed, VastuScape Studio coordinates material procurement, skilled craft teams, schedule sequencing, and quality checkpoints from civil shell to final styling.',
    image: GENERATED_IMAGES.livingLounge,
    imageAlt: 'Architectural interior vignette with curved bouclé chair, travertine table, and walnut louver screen',
    benefits: [
      'Unified accountability between design intent and on-site fabrication quality.',
      'Structured milestone schedules and transparent stage-wise scope visibility.',
      'Vetted craftsmanship across bespoke joinery, stone masonry, metal fabrication, and soft furnishings.',
      'Curated final snag resolution and handover readiness.',
    ],
    approach: [
      'Detailed Bill of Quantities (BOQ) and material specification lock before site mobilization.',
      'Sequenced execution calendar covering civil, MEP, ceiling, joinery, stone, and finishing stages.',
      'Regular studio site inspections verifying alignment with every working drawing.',
    ],
    relatedProjectSlugs: ['veranda-travertine-residence', 'monolith-executive-atelier'],
    faqs: [
      {
        question: 'Is turnkey execution mandatory, or can I hire you for design consultancy only?',
        answer:
          'Both models are available depending on your project scope and location. During our initial consultation, we clarify whether full turnkey coordination or pure design consultancy best fits your needs.',
      },
      {
        question: 'How is quality maintained on custom furniture and joinery?',
        answer:
          'Every joinery piece is drawn with exact hardware, edge-banding, and veneer grain specifications, and inspected at workshop and site milestones prior to installation.',
      },
    ],
    seoTitle: 'Turnkey Interior Design & Execution | VastuScape Studio',
    seoDescription:
      'End-to-end turnkey interior coordination from architectural concept and working drawings to bespoke execution and curated handover.',
  },
  {
    slug: 'renovation-remodeling',
    index: '07',
    title: 'Renovation & Remodeling',
    shortTitle: 'Renovation & Remodeling',
    summary:
      'Thoughtful architectural reimagining of existing homes and apartments to unlock natural light, space, and modern utility.',
    overview:
      'Older residences often possess generous bones buried beneath dated finishes, cramped kitchens, or fragmented layouts. We approach renovation with surgical clarity—respecting structural integrity while opening sightlines, modernizing plumbing and electrical infrastructure, and introducing timeless warmth.',
    image: GENERATED_IMAGES.heroResidence,
    imageAlt: 'Reimagined bright open living space with warm travertine surfaces and timber millwork',
    benefits: [
      'Careful structural assessment before proposing wall removals or layout reconfigurations.',
      'Complete modernization of concealed electrical, plumbing, waterproofing, and climate systems.',
      'Dramatic gains in daylight penetration and perceived spatial volume.',
      'Phased renovation planning designed to minimize surprises once demolition begins.',
    ],
    approach: [
      'Measured as-built survey documenting columns, beams, shafts, and service lines.',
      'Re-zoning layouts to reclaim wasted corridors and modernize kitchens and baths.',
      'Comprehensive execution drawings guiding demolition, restoration, and new architectural finishes.',
    ],
    relatedProjectSlugs: ['quartzite-atelier-kitchen', 'atelier-sunlit-lounge'],
    faqs: [
      {
        question: 'Can you remodel an older apartment without disturbing structural columns?',
        answer:
          'Yes. Every remodeling proposal begins with an on-site structural and services audit so non-load-bearing partitions, cabinetry, and lighting transform the space safely.',
      },
      {
        question: 'How long does a full residential renovation typically take?',
        answer:
          'Timelines depend on area and civil scope—typically ranging from a few months for targeted room upgrades to longer schedules for comprehensive structural and MEP overhauls. We provide a realistic roadmap after site inspection.',
      },
    ],
    seoTitle: 'Luxury Home Renovation & Remodeling | VastuScape Studio',
    seoDescription:
      'Transform existing residences with architectural renovation and interior remodeling by VastuScape Studio in Delhi NCR.',
  },
  {
    slug: 'space-planning-consultation',
    index: '08',
    title: 'Space Planning & Consultation',
    shortTitle: 'Space Planning',
    summary:
      'Focused architectural guidance on layouts, circulation, daylight, and material direction before you commit to execution.',
    overview:
      'Sound spatial planning solves 80% of interior challenges before a single brick is laid or piece of furniture is ordered. Our space planning and consultation service helps homeowners, developers, and business owners evaluate floor plans, optimize circulation, and establish a confident architectural direction.',
    image: GENERATED_IMAGES.livingLounge,
    imageAlt: 'Sunlit architectural lounge demonstrating balanced furniture proportion and timber spatial screening',
    benefits: [
      'Objective evaluation of builder floor plans before purchase or civil modification.',
      'Optimized furniture footprints, door swings, storage niches, and movement clearances.',
      'Early clarity on lighting zones, ceiling heights, and material direction.',
      'Prevents costly layout mistakes and impulse furniture purchases.',
    ],
    approach: [
      'Review of existing floor plans, orientation, and family or operational requirements.',
      'Iterative 2D spatial layout options highlighting pros, trade-offs, and ergonomic clearances.',
      'Structured consultation walkthrough summarizing actionable next steps.',
    ],
    relatedProjectSlugs: ['atelier-sunlit-lounge', 'linen-sanctuary-suite'],
    faqs: [
      {
        question: 'Can I book a space planning consultation before finalizing a property?',
        answer:
          'Yes. Reviewing floor plans prior to purchase or builder modification deadlines is one of the highest-value steps a homeowner can take.',
      },
      {
        question: 'What do I need to bring to an initial space planning consultation?',
        answer:
          'A copy of your floor plan (PDF, CAD, or clear builder brochure), site photographs if available, and a short note on how you envision using the space.',
      },
    ],
    seoTitle: 'Space Planning & Interior Design Consultation | VastuScape Studio',
    seoDescription:
      'Architectural space planning and design consultation services to optimize floor plans, natural light, and spatial flow.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
