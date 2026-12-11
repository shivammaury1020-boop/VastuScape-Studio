import type { ProjectCategory, ProjectItem } from '../types/studio';
import { GENERATED_IMAGES } from './services';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Residential',
  'Living Rooms',
  'Bedrooms',
  'Kitchens',
  'Commercial',
  'Architecture',
];

/**
 * NOTE FOR CLIENT REVIEW:
 * These entries are clearly designated Studio Concept Studies created for the
 * VastuScape Studio website redesign presentation. Replace image paths, titles,
 * and verified locations with approved completed project assets prior to public launch.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    slug: 'veranda-travertine-residence',
    title: 'The Travertine Veranda Residence',
    category: 'Residential',
    secondaryCategories: ['Living Rooms'],
    scopeLabel: 'Concept Study · Full Residence Interiors',
    isConceptStudy: true,
    shortDescription:
      'A sunlit contemporary residence anchored by monolithic honed travertine, fluted walnut joinery, and quiet indoor-outdoor transitions.',
    overview:
      'Conceived as a calm sanctuary away from urban visual noise, this residential concept centers on proportion, tactile honesty, and warm afternoon daylight. Full-height bronze-framed glazing opens the principal living volume toward landscaped greenery, allowing natural light to trace across lime-washed plaster and stone floors throughout the day.',
    designConcept:
      'Rather than decorating walls with ornament, the architecture itself becomes the focal point: a floor-to-ceiling honed travertine hearth anchors the seating ensemble while concealed fluted dark walnut paneling integrates media storage and library niches into one serene plane.',
    materialsAndFinishes: [
      'Honed Roman-cut travertine flooring & monolith hearth',
      'Hand-troweled warm ivory mineral lime plaster',
      'Custom fluted American walnut architectural millwork',
      'Brushed muted bronze window frames & table luminaires',
      'Natural oatmeal linen & textured ivory bouclé upholstery',
    ],
    coverImage: {
      src: GENERATED_IMAGES.heroResidence,
      alt: 'Sunlit luxury residence living room with travertine fireplace and fluted walnut millwork',
      caption: 'Principal living salon opening onto landscaped garden terrace',
      aspect: 'wide',
    },
    gallery: [
      {
        src: GENERATED_IMAGES.heroResidence,
        alt: 'Principal living room with honed travertine fireplace and bronze windows',
        caption: 'Living Salon — Honed travertine hearth and bronze-framed garden glazing',
      },
      {
        src: GENERATED_IMAGES.livingLounge,
        alt: 'Intimate reading corner with bouclé chair and timber louver partition',
        caption: 'Reading Alcove — Sculptural bouclé seating filtered through walnut louvers',
      },
      {
        src: GENERATED_IMAGES.kitchenMarble,
        alt: 'Open architectural kitchen with quartzite island',
        caption: 'Culinary Pavilion — Taj Mahal quartzite island adjoining the dining court',
      },
      {
        src: GENERATED_IMAGES.masterBedroom,
        alt: 'Quiet master bedroom in warm ivory and natural oak',
        caption: 'Primary Suite — Calm tactile palette with filtered daylight drapery',
      },
    ],
    featured: true,
    gridSpan: 'large',
  },
  {
    id: 'proj-02',
    slug: 'quartzite-atelier-kitchen',
    title: 'Taj Quartzite Culinary Atelier',
    category: 'Kitchens',
    secondaryCategories: ['Residential'],
    scopeLabel: 'Concept Study · Bespoke Modular Kitchen',
    isConceptStudy: true,
    shortDescription:
      'A sculptural monolithic quartzite kitchen island balanced by full-height fluted smoked oak cabinetry and warm concealed task lighting.',
    overview:
      'Designed as both a serious everyday workspace and an effortless social gathering table, this kitchen concept pairs durable natural stone craftsmanship with precision modular ergonomics. Full-height fluted oak volumes conceal ovens, pantry storage, and coffee stations behind clean uninterrupted vertical lines.',
    designConcept:
      'A continuous waterfall-edge island in honed Taj Mahal quartzite grounds the center of the room. Warm linear LED grazing recessed beneath the overhang lightens the stone mass visually while subtle antique bronze tapware introduces quiet material richness.',
    materialsAndFinishes: [
      'Honed Taj Mahal quartzite waterfall island & prep counter',
      'Fluted smoked oak veneer tall cabinetry with concealed handles',
      'Brushed antique bronze faucet and architectural hardware',
      'Warm 2700K recessed under-counter linear task lighting',
      'Micro-cement seamless matte flooring and taupe leather stools',
    ],
    coverImage: {
      src: GENERATED_IMAGES.kitchenMarble,
      alt: 'Luxury modular kitchen with waterfall quartzite island and fluted oak tall cabinets',
      caption: 'Monolithic honed quartzite island with concealed linear under-lighting',
      aspect: 'landscape',
    },
    gallery: [
      {
        src: GENERATED_IMAGES.kitchenMarble,
        alt: 'Waterfall quartzite island and fluted smoked oak cabinetry',
        caption: 'Island Elevation — Waterfall stone mitering and tall appliance wall',
      },
      {
        src: GENERATED_IMAGES.heroResidence,
        alt: 'Adjacent living and entertaining salon in cohesive warm materials',
        caption: 'Material Continuity — Seamless stone and timber transition into the living zone',
      },
      {
        src: GENERATED_IMAGES.livingLounge,
        alt: 'Warm timber architectural detailing and natural daylight shadows',
        caption: 'Joinery Rhythm — Vertical timber fluting echoed across adjoining spaces',
      },
    ],
    featured: true,
    gridSpan: 'standard',
  },
  {
    id: 'proj-03',
    slug: 'atelier-sunlit-lounge',
    title: 'The Louvered Sunlight Lounge',
    category: 'Living Rooms',
    secondaryCategories: ['Residential'],
    scopeLabel: 'Concept Study · Living Room & Partition Architecture',
    isConceptStudy: true,
    shortDescription:
      'An intimate living corner shaped by shadow play, solid walnut vertical louvers, a travertine plinth table, and sculptural bouclé seating.',
    overview:
      'Created to celebrate stillness within an open-plan home, this lounge study demonstrates how architectural screening can define intimacy without blocking breeze or daylight. Afternoon sun moves across the timber slats, painting shifting geometric shadow compositions across lime-washed walls.',
    designConcept:
      'Every piece is pared back to pure form and honest weight: a single monolithic travertine plinth table, a soft curved armchair that invites pause, and a slender matte-bronze floor lamp providing warm evening glow against deep slate stone floors.',
    materialsAndFinishes: [
      'Solid seasoned walnut floor-to-ceiling architectural louvers',
      'Hand-textured warm grey-ivory mineral lime wash',
      'Solid cut honed travertine side table with cruciform base',
      'Natural charcoal Kotah / slate honed stone flooring',
      'Antique brass stem lamp with woven linen shade',
    ],
    coverImage: {
      src: GENERATED_IMAGES.livingLounge,
      alt: 'Vertical editorial view of luxury lounge with curved bouclé armchair and slatted timber screen',
      caption: 'Filtered afternoon daylight across slatted walnut screens and bouclé upholstery',
      aspect: 'portrait',
    },
    gallery: [
      {
        src: GENERATED_IMAGES.livingLounge,
        alt: 'Curved bouclé armchair beside travertine table and wooden louver screen',
        caption: 'Quiet Corner — Tactile contrast between raw plaster, stone, and soft bouclé',
      },
      {
        src: GENERATED_IMAGES.heroResidence,
        alt: 'Broader living room ensemble with custom walnut millwork',
        caption: 'Expanded Salon — Full seating perspective and garden daylight axis',
      },
    ],
    featured: true,
    gridSpan: 'tall',
  },
  {
    id: 'proj-04',
    slug: 'linen-sanctuary-suite',
    title: 'Oatmeal Linen Master Sanctuary',
    category: 'Bedrooms',
    secondaryCategories: ['Residential'],
    scopeLabel: 'Concept Study · Primary Bedroom Suite',
    isConceptStudy: true,
    shortDescription:
      'A gallery-quiet primary bedroom wrapped in organic oatmeal linen, natural white oak, cantilevered fluted travertine nightstands, and warm bronze sconces.',
    overview:
      'Designed around restorative sleep and unhurried mornings, the Oatmeal Linen Master Sanctuary strips away visual clutter in favor of layered softness. Full-height sheer woven drapery softens exterior glare into diffused luminous warmth across wide-plank natural oak floors.',
    designConcept:
      'A low-profile solid oak platform bed anchors the room, flanked by cantilevered fluted travertine bedside drawers that keep the floor plane visually open. Custom brushed-bronze wall sconces cast gentle upward and downward pools of warm light across mineral plaster walls.',
    materialsAndFinishes: [
      'Custom solid European white oak platform bed frame',
      'Cantilevered fluted travertine stone bedside tables',
      'Sculptural brushed matte-bronze architectural wall sconces',
      'Double-layer woven linen sheers & concealed blackout tracks',
      'Hand-knotted wool-jute area rug over matte wide-plank timber',
    ],
    coverImage: {
      src: GENERATED_IMAGES.masterBedroom,
      alt: 'Serene luxury master bedroom with oak platform bed and cantilevered fluted stone nightstands',
      caption: 'Primary bedroom suite bathed in soft filtered afternoon light',
      aspect: 'landscape',
    },
    gallery: [
      {
        src: GENERATED_IMAGES.masterBedroom,
        alt: 'Master bedroom suite with linen bedding and bronze wall sconces',
        caption: 'Bed Elevation — Cantilevered fluted stone nightstands and mineral artwork',
      },
      {
        src: GENERATED_IMAGES.livingLounge,
        alt: 'Private lounge seating corner with warm floor lamp',
        caption: 'Dressing Lounge — Intimate seating niche in matching neutral palette',
      },
    ],
    featured: true,
    gridSpan: 'standard',
  },
  {
    id: 'proj-05',
    slug: 'monolith-executive-atelier',
    title: 'The Monolith Executive Studio',
    category: 'Commercial',
    scopeLabel: 'Concept Study · Boutique Office & Client Reception',
    isConceptStudy: true,
    shortDescription:
      'A quiet luxury commercial workspace featuring a carved rough-hewn limestone reception monolith, oak acoustic ceiling baffles, and bronze-framed fluted glass.',
    overview:
      'Designed for advisory firms, architectural studios, or luxury private offices, this commercial concept replaces cold corporate glass boxes with hospitality-grade calm. Visitors arrive beside a hand-chiseled limestone reception desk set against dark honed slate flooring and rhythmic oak ceiling fins.',
    designConcept:
      'Fluted translucent glass set within slim muted-bronze frames allows natural daylight to reach deep into the reception hall while preserving visual privacy for executive workrooms beyond. Overhead timber baffles naturally dampen reverberation for serene acoustics.',
    materialsAndFinishes: [
      'Rough-split and honed monolithic limestone reception desk',
      'Continuous white oak architectural acoustic ceiling slats',
      'Slimline matte-bronze partitions with fluted privacy glazing',
      'Large-format honed dark charcoal basalt floor tiles',
      'Minimalist low-profile linen waiting chairs & gallery pin-spots',
    ],
    coverImage: {
      src: GENERATED_IMAGES.commercialStudio,
      alt: 'Luxury commercial studio reception with sculpted limestone desk and oak ceiling slats',
      caption: 'Arrival gallery with carved limestone desk and bronze fluted-glass studio partitions',
      aspect: 'landscape',
    },
    gallery: [
      {
        src: GENERATED_IMAGES.commercialStudio,
        alt: 'Executive studio reception and translucent workspace partitions',
        caption: 'Reception Threshold — Material interplay of raw stone, warm oak, and bronze',
      },
      {
        src: GENERATED_IMAGES.livingLounge,
        alt: 'Client hospitality lounge detail with travertine plinth table',
        caption: 'Client Waiting Alcove — Hospitality-grade warmth for private discussions',
      },
    ],
    featured: true,
    gridSpan: 'standard',
  },
  {
    id: 'proj-06',
    slug: 'courtyard-sandstone-villa',
    title: 'Cantilevered Sandstone Pavilion',
    category: 'Architecture',
    secondaryCategories: ['Residential'],
    scopeLabel: 'Concept Study · Contemporary Villa Architecture',
    isConceptStudy: true,
    shortDescription:
      'A contemporary residence defined by cantilevered board-formed concrete and warm sandstone volumes hovering above a tranquil reflection court.',
    overview:
      'Conceived for an independent residential plot, the Cantilevered Sandstone Pavilion responds directly to intense seasonal sunlight and the desire for serene outdoor living. Deep cantilevered slabs shelter expansive lower living glazing while vertical dark-bronze louvers screen upper private suites.',
    designConcept:
      'The arrival sequence crosses stepping stones over a calm shallow reflection pool framed by mature olive trees. As twilight settles, warm interior architectural illumination reflects across the water, turning the residence into a quiet lantern of stone, timber, and shadow.',
    materialsAndFinishes: [
      'Warm split-face and honed local sandstone cladding',
      'Architectural board-formed exposed concrete cantilevers',
      'Anodized dark-bronze vertical solar-shading louver screens',
      'Low-E thermally insulated floor-to-ceiling glazing',
      'Natural rough-cut stone garden pavers & shallow water court',
    ],
    coverImage: {
      src: GENERATED_IMAGES.modernVilla,
      alt: 'Contemporary cantilevered sandstone and concrete villa glowing warmly over a reflection pool at twilight',
      caption: 'Twilight elevation overlooking the shallow reflection court and stone entry pavers',
      aspect: 'wide',
    },
    gallery: [
      {
        src: GENERATED_IMAGES.modernVilla,
        alt: 'Contemporary sandstone and concrete villa exterior at blue hour',
        caption: 'Evening Architecture — Warm interior luminance reflected across the water court',
      },
      {
        src: GENERATED_IMAGES.heroResidence,
        alt: 'Double-height warm interior living room viewed through bronze glazing',
        caption: 'Interior Continuation — Garden-facing living salon inside the ground pavilion',
      },
      {
        src: GENERATED_IMAGES.masterBedroom,
        alt: 'Upper suite sheltered behind vertical bronze louvers',
        caption: 'Upper Sanctuary — Shaded primary bedroom opening to private greenery',
      },
    ],
    featured: true,
    gridSpan: 'large',
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    src: GENERATED_IMAGES.heroResidence,
    alt: 'Travertine fireplace and warm walnut millwork living room study',
    caption: 'Travertine & Walnut Study',
    projectSlug: 'veranda-travertine-residence',
  },
  {
    id: 'ig-2',
    src: GENERATED_IMAGES.livingLounge,
    alt: 'Curved bouclé armchair with afternoon louver shadow patterns',
    caption: 'Daylight & Louver Rhythm',
    projectSlug: 'atelier-sunlit-lounge',
  },
  {
    id: 'ig-3',
    src: GENERATED_IMAGES.kitchenMarble,
    alt: 'Monolithic honed Taj Mahal quartzite kitchen island',
    caption: 'Honed Quartzite Craft',
    projectSlug: 'quartzite-atelier-kitchen',
  },
  {
    id: 'ig-4',
    src: GENERATED_IMAGES.masterBedroom,
    alt: 'Warm ivory and oatmeal linen primary bedroom sanctuary',
    caption: 'Restful Spatial Calm',
    projectSlug: 'linen-sanctuary-suite',
  },
  {
    id: 'ig-5',
    src: GENERATED_IMAGES.commercialStudio,
    alt: 'Monolithic carved limestone commercial reception desk',
    caption: 'Sculptural Commercial Spaces',
    projectSlug: 'monolith-executive-atelier',
  },
  {
    id: 'ig-6',
    src: GENERATED_IMAGES.modernVilla,
    alt: 'Contemporary sandstone and concrete residence at twilight',
    caption: 'Quiet Architectural Form',
    projectSlug: 'courtyard-sandstone-villa',
  },
] as const;

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All Projects') return projects;
  return projects.filter(
    (project) =>
      project.category === category ||
      Boolean(project.secondaryCategories?.includes(category))
  );
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: ProjectItem, count = 3): ProjectItem[] {
  const others = PROJECTS.filter((item) => item.slug !== project.slug);
  const sameCategory = others.filter(
    (item) =>
      item.category === project.category ||
      item.secondaryCategories?.includes(project.category)
  );
  const remaining = others.filter((item) => !sameCategory.includes(item));
  return [...sameCategory, ...remaining].slice(0, count);
}
