import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.webp', { eager: true });
const img = (name: string) => images[`../assets/work/${name}.webp`]?.default;

export type Kind = 'Websites' | 'Interactive' | '3D';

export interface Project {
  slug: string;
  name: string;
  type: string;
  kind: Kind;
  summary: string;
  lead: string;
  body: string[];
  facts: { label: string; value: string }[];
  link: { label: string; href: string };
  poster: ImageMetadata;
  wide?: ImageMetadata;
  detail?: ImageMetadata;
  mobile?: ImageMetadata;
}

// `link` points at the full case studies and live builds as currently hosted.
const live = 'https://redowl.studio/case-studies';

const entries: Omit<Project, 'poster' | 'wide' | 'detail' | 'mobile'>[] = [
  {
    slug: 'karak',
    name: 'KARAK',
    type: 'Tea house',
    kind: 'Websites',
    summary: 'A digital home for an imagined Almaty tea house, built around the ritual of brewing spiced milk tea.',
    lead: 'Make the everyday feel worth staying for.',
    body: [
      'Serving controls and a timer sit right beside the recipe, so visitors can follow along as they brew. The timer shows when to add milk and offers optional chimes.',
      'A restrained set of materials carries the whole system: a warm butter canvas, roasted tea brown type, saffron highlights, and rounded display forms.',
    ],
    facts: [
      { label: 'Format', value: 'Concept study, responsive web' },
      { label: 'Role', value: 'Art direction, interface design, interaction development' },
      { label: 'Deliverables', value: 'Visual system, ingredient explorer, blend showcase, brewing timer, scroll choreography' },
    ],
    link: { label: 'Read the full case study', href: `${live}/karak/` },
  },
  {
    slug: 'smile-gallery',
    name: 'Smile Gallery',
    type: 'Portrait gallery',
    kind: 'Interactive',
    summary: 'A portrait collection framed as a classified archive, with a second face hidden under the first.',
    lead: 'Make browsing feel like an investigation.',
    body: [
      'A second portrait appears as visitors move across the image, so uncovering it feels like finding a file. Everything around the frame stays still so the gesture carries the weight.',
      'Keyboard controls and still views let visitors see both portraits at their own pace.',
    ],
    facts: [
      { label: 'Format', value: 'Responsive gallery, four chapters' },
      { label: 'Role', value: 'Digital art direction, interface design, interaction engineering' },
      { label: 'Deliverables', value: 'Gallery interface, liquid portrait reveal, archive grid, dossier controls' },
    ],
    link: { label: 'Read the full case study', href: `${live}/smile-gallery/` },
  },
  {
    slug: 'unit-solutions',
    name: 'Unit Solutions',
    type: 'IT support',
    kind: 'Websites',
    summary: 'A friendlier front door to neighborhood IT. Less tech drama, more good days.',
    lead: 'A welcome, before a pitch.',
    body: [
      'When someone lands on an IT site, something has usually just stopped working. Leading with “Good tech. Good days.” lowers the temperature before asking anyone to compare services.',
      'Device advice, repairs, cloud setup, and security each get their own card: the benefit first, then a plain explanation, then a clear next step.',
    ],
    facts: [
      { label: 'Format', value: 'Brand identity and responsive website' },
      { label: 'Role', value: 'Web art direction, UX and UI design, interaction development' },
      { label: 'Deliverables', value: 'Visual identity, service cards, animated hero, process and FAQ flows, contact form' },
    ],
    link: { label: 'Read the full case study', href: `${live}/unit-solutions/` },
  },
  {
    slug: 'darn-good',
    name: 'Darn Good',
    type: 'Garment repair',
    kind: 'Interactive',
    summary: 'Visible mending with a thing for holes. Drag a patch, slide a button, stitch it shut.',
    lead: 'Repair you can play with.',
    body: [
      'The Patch Desk lets visitors drag patches over the holes in a denim jacket, or tap to stitch them closed.',
      'Before and after is a wooden button on a slider, and the price slip builds a repair estimate from the garment and the style of mend.',
    ],
    facts: [
      { label: 'Format', value: 'Interactive one-page site' },
      { label: 'Features', value: 'Patch Desk, before and after sliders, repair estimator' },
    ],
    link: { label: 'Visit the live site', href: `${live}/darn-good/` },
  },
  {
    slug: 'solbet',
    name: 'Solbet',
    type: 'Botanical sorbet',
    kind: 'Websites',
    summary: 'Real fruit, loud flavor. A small batch sorbet shop that is as ripe as what is in the tin.',
    lead: 'Loud, ripe, and churned cold.',
    body: [
      'Every flavor recolors the page around it, from blood orange chili to black sesame honey.',
      'Visitors pack their own tasting box, four pints at a time, and watch the flavor balance shift as they choose.',
    ],
    facts: [
      { label: 'Format', value: 'Responsive storefront' },
      { label: 'Features', value: 'Flavor switcher, tasting box builder, shop bag' },
    ],
    link: { label: 'Visit the live site', href: `${live}/solbet/` },
  },
  {
    slug: 'grassworks-meadow',
    name: 'Grassworks Meadow',
    type: 'Realtime 3D',
    kind: '3D',
    summary: 'A misty meadow and a red fox, rendered live in the browser.',
    lead: 'A field that runs in a tab.',
    body: ['Grass, trees, fog, and one low-poly fox, drawn in realtime with WebGL. Open it and wander.'],
    facts: [
      { label: 'Format', value: 'Realtime 3D scene' },
      { label: 'Technology', value: 'WebGL' },
    ],
    link: { label: 'Open the live scene', href: 'https://webgl.alwaystired.me/' },
  },
];

export const projects: Project[] = entries.map((e) => ({
  ...e,
  poster: img(e.slug)!,
  wide: img(`${e.slug}-wide`),
  detail: img(`${e.slug}-detail`),
  mobile: img(`${e.slug}-mobile`),
}));

export const getProject = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
};
