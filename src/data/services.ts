// One entry = one page at /services/<slug>/.
// Every claim here traces to PRODUCT.md, the client's brief, or a real job photo.
import { SITE, crop, photo } from "../site";

// Before and after cut from the same composite and aligned on fixed
// landmarks (grate and hearth; pot and gate), so the sweep strips back one
// scene instead of swapping two. Only pairs that genuinely line up go here.
export interface Reveal {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
}

export const fireplaceReveal: Reveal = {
  before: crop("6.webp", 137, 407, 466, 466),
  after: crop("6.webp", 865, 459, 362, 362),
  beforeAlt: "Timber fireplace mantel with a mirror, before removal, in a Perth home",
  afterAlt: "The same fireplace after the mantel came off, left intact",
  width: 466,
  height: 466,
};

export const pergolaReveal: Reveal = {
  before: crop("1.webp", 7, 150, 246, 369),
  after: crop("1.webp", 461, 150, 311, 467),
  beforeAlt: "Timber pergola over the side path of a Perth home, before removal",
  afterAlt: "The same side path with the pergola taken down, open to the sky",
  width: 246,
  height: 369,
};

export interface ServicePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  reveal?: Reveal;
}

// A Gumlet-hosted clip. `ratio` is the player's own aspect ratio, so the
// frame reserves the right box before the iframe loads.
export interface ServiceVideo {
  id: string;
  ratio: string;
  caption: string;
}

export interface Service {
  slug: string;
  name: string;
  blurb: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  listTitle: string;
  list: string[];
  // Only what the photos show stayed put. Never a general promise.
  stays?: string;
  // The first two photos are the same room, shown side by side.
  compare?: boolean;
  doneStep?: string;
  thumb: string;
  // Cards show the photo next to a text heading; this alt is what puts the
  // proof photos in Google Images.
  thumbAlt: string;
  photos: ServicePhoto[];
  videos?: ServiceVideo[];
}

const callOrText = `Call or text ${SITE.phone}.`;
const dec = (file: string) => `dec-2026/${file}.jpg`;
const decThumb = (file: string) => `${photo(dec(file))}?tr=f-auto,q-auto,w-720`;
const decPhoto = (
  file: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
): ServicePhoto => ({ src: photo(dec(file)), width, height, alt, caption });

const gardenVideos: ServiceVideo[] = [
  {
    id: "6b249b64f3a17cdfed930e0f",
    ratio: "119 / 160",
    caption: "Trimming back a hedge",
  },
  {
    id: "6b249b64f3a17cdfed930e0d",
    ratio: "9 / 16",
    caption: "Edging the grass along the kerb",
  },
  {
    id: "6b249b64f3a17cdfed930e0e",
    ratio: "479 / 640",
    caption: "Clearing weeds out of the paving",
  },
  {
    id: "6b249b64a6e648b41c11ab06",
    ratio: "9 / 16",
    caption: "Pressure washing paving beside a stone wall",
  },
];

export const services: Service[] = [
  {
    slug: "property-maintenance",
    name: "Property Maintenance",
    blurb:
      "The all-in-one: handyman jobs, end-of-lease cleans, painting, garden, renovations and licensed trades.",
    title: `Property Maintenance Perth | Handyman, Reno & Repairs | ${SITE.name}`,
    description: `Property maintenance across Perth for homeowners and property managers. Handyman jobs, end-of-lease cleaning, painting, garden, renovations and licensed trades. Free quotes. ${callOrText}`,
    heading: "Property Maintenance in Perth",
    lead: "One crew for the whole place, from a squeaky door to a full renovation. Homeowners and property managers call us to get a house ready, inside and out.",
    listTitle: "What we handle",
    list: [
      "Handyman jobs: fixes, replacements and installs",
      "End-of-lease cleaning and vacate tidy-ups",
      "Painting, inside and out",
      "Garden tidy-ups and green waste removal",
      "Kitchen, bathroom and floor renovations",
      "Strip outs and non-structural demolition",
      "Licensed electrical, plumbing and gas through our subbies",
    ],
    stays:
      "Whatever you're keeping. We work around your furniture and fittings, and leave the place clean with the rubbish gone.",
    thumb: decThumb("photo_2026-12-17_21-43-08"),
    thumbAlt: "A tidy side patio and garden after a property maintenance job in Perth",
    photos: [
      decPhoto(
        "photo_2026-12-17_21-43-08",
        600,
        800,
        "A side patio and garden tidied up beside a Perth home",
        "Side patio tidied, garden cut back",
      ),
      decPhoto(
        "photo_2026-12-17_21-43-00",
        600,
        450,
        "The area under a patio cleared and swept at a Perth home",
        "Under the patio cleared and swept",
      ),
      decPhoto(
        "photo_2026-12-17_21-40-54",
        600,
        800,
        "Green waste loaded on a trailer ready to leave a Perth property",
        "Green waste loaded and taken away",
      ),
      decPhoto(
        "photo_2026-12-17_21-44-08",
        600,
        800,
        "A carport repainted in a fresh two-tone finish at a Perth home",
        "Carport repainted",
      ),
    ],
  },
  {
    slug: "handyman",
    name: "Handyman",
    blurb:
      "The small jobs, done properly: fixes, replacements, installs and the odd-job list.",
    title: `Handyman Perth | Repairs, Installs & Odd Jobs | ${SITE.name}`,
    description: `Handyman jobs across Perth: small repairs, replacements, fixtures, shelving, patching, sealing and assembly. Part of our property maintenance service. ${callOrText}`,
    heading: "Handyman in Perth",
    lead: "The list that never gets shorter: a loose handle, a broken fitting, a shelf to hang, a door that sticks. We work through it in one visit and leave the place tidy.",
    listTitle: "What we fix",
    list: [
      "Small repairs and replacements",
      "Fixtures, fittings and shelving",
      "Patching, sealing and caulking",
      "Flat-pack and assembly",
      "Odd jobs around the house",
    ],
    stays:
      "Everything that isn't on your list. We work around your furniture and fittings, and clean up after ourselves.",
    thumb: decThumb("photo_2026-12-17_21-44-03"),
    thumbAlt: "A carport taped up and prepped for painting at a Perth home",
    photos: [
      decPhoto(
        "photo_2026-12-17_21-44-03",
        600,
        800,
        "A carport frame taped up and prepped for painting, ladder in place, at a Perth home",
        "Carport taped up and prepped",
      ),
      decPhoto(
        "photo_2026-12-17_21-44-08",
        600,
        800,
        "The same carport after painting, with fresh two-tone columns",
        "Finished and painted",
      ),
      decPhoto(
        "photo_2026-12-17_21-43-00",
        600,
        450,
        "The area under a patio cleared and swept at a Perth home",
        "Under the patio cleared and swept",
      ),
    ],
  },
  {
    slug: "end-of-lease-cleaning",
    name: "End-of-Lease Cleaning",
    blurb:
      "Vacate cleans and tidy-ups inside and out, so the property is ready for the next tenant or the sale.",
    title: `End-of-Lease Cleaning Perth | Vacate Clean & Tidy | ${SITE.name}`,
    description: `End-of-lease cleaning across Perth. Full vacate clean inside, yard tidy-up and green waste removal outside, rubbish carted away. For homeowners and property managers. ${callOrText}`,
    heading: "End-of-Lease Cleaning in Perth",
    lead: "When a tenancy ends, the place has to be ready for whoever comes next. We do the vacate clean inside and the yard tidy-up outside, and the rubbish leaves with us.",
    listTitle: "What's included",
    list: [
      "Full vacate clean: kitchen, bathrooms and living areas",
      "Walls, windows, floors and fittings",
      "Yard tidy-up and green waste removal",
      "Rubbish and leftovers carted away",
    ],
    doneStep: "We clean it and tidy the yard",
    thumb: decThumb("photo_2026-12-17_21-41-13"),
    thumbAlt: "A front garden tidied up in front of a Perth brick home",
    photos: [
      decPhoto(
        "photo_2026-12-17_21-41-13",
        600,
        450,
        "A front garden and lawn tidied up in front of a brick Perth home",
        "Front garden tidied and left presentable",
      ),
      decPhoto(
        "photo_2026-12-17_21-40-42",
        600,
        800,
        "A backyard cleared of garden waste at a Perth rental property",
        "Backyard cleared and left presentable",
      ),
      decPhoto(
        "photo_2026-12-17_21-40-54",
        600,
        800,
        "Green waste loaded on a trailer ready to leave a Perth property",
        "Green waste loaded and taken away",
      ),
    ],
  },
  {
    slug: "renovations",
    name: "Renovations & Refreshes",
    blurb:
      "Kitchen reno or refresh, bathroom refresh, new floors and cabinets. Light work, done properly.",
    title: `Renovations & Refreshes Perth | Kitchen Reno, Bathroom Refresh | ${SITE.name}`,
    description: `Kitchen reno or refresh, bathroom refresh, floor replacement and cabinet work across Perth. From light internal work and strip outs to a full renovation. ${callOrText}`,
    heading: "Renovations & Refreshes in Perth",
    lead: "A kitchen that needs a reno or just a refresh, a bathroom that's dated, a floor that's had it. We strip out what's going, get the new work in, and leave the place clean. Some jobs are a light refresh. Others are a full renovation.",
    listTitle: "What we renovate",
    list: [
      "Kitchen reno and refresh: cabinets, benchtops, splashbacks",
      "Bathroom refresh: tiles, fixtures and fittings",
      "Floor replacement and new flooring",
      "Internal strip outs and non-structural demolition",
      "Painting and finishing",
    ],
    stays:
      "Whatever isn't in the plan. On the kitchen pictured, the window stayed put from start to finish.",
    compare: true,
    doneStep: "We get the renovation done",
    thumb: photo("Renovations/6257921321014595422.jpg"),
    thumbAlt:
      "A renovated Perth kitchen with new cabinets and a marble-look splashback",
    photos: [
      {
        src: photo("Renovations/6257921321014595423.jpg"),
        width: 720,
        height: 1280,
        alt: "Old Perth kitchen with cream cabinets, before the renovation",
        caption: "Before",
      },
      {
        src: photo("Renovations/6257921321014595422.jpg"),
        width: 875,
        height: 1280,
        alt: "The same Perth kitchen after renovation, with new cabinets and a marble-look splashback under the same window",
        caption: "After",
      },
      {
        src: photo("Renovations/6257921321014595426.jpg"),
        width: 591,
        height: 1280,
        alt: "Renovated floor in a Perth living room with sliding doors",
        caption: "New floor through the living room",
      },
      {
        src: photo("Renovations/6257921321014595429.jpg"),
        width: 591,
        height: 1280,
        alt: "New flooring laid through a Perth home during a floor renovation",
        caption: "Floor renovation",
      },
      {
        src: photo("Renovations/6257921321014595405.jpg"),
        width: 875,
        height: 1280,
        alt: "Renovated Perth kitchen with new cabinetry, after the refresh",
        caption: "Kitchen after the refresh",
      },
    ],
    videos: [
      {
        id: "6b249b64f3a17cdfed930e0b",
        ratio: "479 / 640",
        caption: "Old wall tiles coming off",
      },
      {
        id: "6b249b64f3a17cdfed930e0c",
        ratio: "9 / 16",
        caption: "Fresh tiles on the wall",
      },
    ],
  },
  {
    slug: "painting",
    name: "Painting",
    blurb:
      "Interior and exterior painting, prepped properly and cut in clean.",
    title: `Painting Perth | Interior & Exterior House Painting | ${SITE.name}`,
    description: `Interior and exterior painting across Perth: walls, ceilings, trim, eaves, carports and patios. Proper prep, clean edges, part of our property maintenance service. ${callOrText}`,
    heading: "Painting in Perth",
    lead: "A fresh coat is the quickest way to make a house look kept. We prep properly, paint inside and out, and leave the edges clean.",
    listTitle: "What we paint",
    list: [
      "Interior walls, ceilings and trim",
      "Exterior walls, eaves and fascia",
      "Carports, patios and pergolas",
      "Doors, frames and gates",
      "Prep, patching and masking",
    ],
    doneStep: "We prep and paint it",
    thumb: decThumb("photo_2026-12-17_21-44-08"),
    thumbAlt: "A freshly painted carport at a Perth home",
    photos: [
      decPhoto(
        "photo_2026-12-17_21-44-03",
        600,
        800,
        "A carport frame taped up and prepped for painting, ladder in place, at a Perth home",
        "Taped up and prepped",
      ),
      decPhoto(
        "photo_2026-12-17_21-44-08",
        600,
        800,
        "The same carport after painting, with fresh two-tone columns",
        "Painted and finished",
      ),
    ],
    videos: [
      {
        id: "6b249b64a6e648b41c11ab04",
        ratio: "3 / 4",
        caption: "Painting the carport frame",
      },
    ],
  },
  {
    slug: "garden-maintenance",
    name: "Garden & Yard Maintenance",
    blurb:
      "Whipper snipping, weeding, garden tidy-ups and green waste carted away.",
    title: `Garden & Yard Maintenance Perth | Green Waste Removal | ${SITE.name}`,
    description: `Garden and yard maintenance across Perth: whipper snipping, edging, weeding, garden tidy-ups, pressure washing and green waste removal. ${callOrText}`,
    heading: "Garden & Yard Maintenance in Perth",
    lead: "The yard is the first thing anyone sees. We cut it back, tidy it up and cart the green waste away.",
    listTitle: "Jobs in the yard",
    list: [
      "Whipper snipping and edging",
      "Weeding and garden bed tidy-ups",
      "Pruning and cutting back",
      "Green waste loaded and carted away",
      "Pressure washing paving and patios",
    ],
    doneStep: "We tidy it and take the green waste",
    thumb: decThumb("photo_2026-12-17_21-40-42"),
    thumbAlt: "A Perth backyard cleared of garden waste and left tidy",
    photos: [
      decPhoto(
        "photo_2026-12-17_21-40-35",
        600,
        800,
        "A pile of cut garden waste in a Perth backyard before the tidy-up",
        "Garden waste piled up, before",
      ),
      decPhoto(
        "photo_2026-12-17_21-40-42",
        600,
        800,
        "The same backyard cleared, with the green waste gone",
        "Backyard cleared, green waste gone",
      ),
      decPhoto(
        "photo_2026-12-17_21-40-54",
        600,
        800,
        "Green waste loaded on a trailer ready to leave a Perth property",
        "Green waste loaded and taken away",
      ),
      decPhoto(
        "photo_2026-12-17_21-42-53",
        600,
        800,
        "Loppers cutting back a plant in a garden bed in Perth",
        "Cutting back a garden bed",
      ),
      decPhoto(
        "photo_2026-12-17_21-43-08",
        600,
        800,
        "A side patio and garden tidied up beside a Perth home",
        "Side patio tidied, garden cut back",
      ),
      decPhoto(
        "photo_2026-12-17_21-41-13",
        600,
        450,
        "A front garden and lawn tidied up in front of a brick Perth home",
        "Front garden tidied",
      ),
    ],
    videos: gardenVideos,
  },
  {
    slug: "bathroom-strip-out",
    name: "Bathroom Strip Outs",
    blurb: "Fixtures and tiles out, walls back to render, rubbish gone.",
    title: `Bathroom Strip Outs Perth | ${SITE.name}`,
    description: `Bathroom strip outs across Perth. Fixtures and tiles out, rubbish taken away, room left clean for the next trade. ${callOrText}`,
    heading: "Bathroom Strip Outs in Perth",
    lead: "Your old bathroom comes out, right back to bare walls and floor. The rubbish goes with us, and the room is left clean and ready for the next trade.",
    listTitle: "What comes out",
    list: [
      "Vanity, toilet, bath and shower",
      "Shower screens, mirrors and towel rails",
      "Wall and floor tiles",
      "Tile adhesive, with walls taken back to render",
      "All the rubbish, carted away",
    ],
    stays:
      "The door and its frame stayed put in the bathroom pictured. Anything else you're keeping, we work around.",
    thumb: crop("2.webp", 272, 706, 560, 560),
    thumbAlt:
      "Bathroom strip out in Perth: tiles off and walls taken back to render",
    photos: [
      {
        src: photo("2.webp"),
        width: 1280,
        height: 1280,
        alt: "Bathroom walls before and after tile removal, taken back to render in a Perth home",
        caption: "Tiles and adhesive off, walls back to render",
      },
    ],
  },
  {
    slug: "kitchen-removal",
    name: "Kitchen Removal",
    blurb: "Cabinets, benchtops and tiles out so the new kitchen can go in.",
    title: `Kitchen Removal Perth | ${SITE.name}`,
    description: `Kitchen removal in Perth. Cabinets, benchtops and tiles out, rubbish taken away, space left clean for the new kitchen. ${callOrText}`,
    heading: "Kitchen Removal in Perth",
    lead: "The old kitchen comes out so the new one can go straight in. Cabinets, benchtops and tiles out, the rubbish goes with us, and the space is left clean.",
    listTitle: "What gets pulled",
    list: [
      "Base and overhead cabinets",
      "Benchtops and sink",
      "Splashback tiles",
      "Floor tiles, if they're going too",
      "All the rubbish, carted away",
    ],
    stays:
      "In the kitchen pictured, the floor tiles and window stayed put. Whatever else you're keeping, we work around.",
    compare: true,
    thumb: photo("Renovations/6257921321014595423.jpg"),
    thumbAlt:
      "Old kitchen with cream cabinets in a Perth home, ready for removal",
    photos: [
      {
        src: photo("Renovations/6257921321014595424.jpg"),
        width: 720,
        height: 1280,
        alt: "Old Perth kitchen with cream cabinets and a sink under the window, before renovation",
        caption: "Before",
      },
      {
        src: photo("Renovations/6257921321014595422.jpg"),
        width: 875,
        height: 1280,
        alt: "The same Perth kitchen after renovation, with new cabinets and a marble-look splashback under the same window",
        caption: "After",
      },
    ],
  },
  {
    slug: "floor-tile-removal",
    name: "Floor & Tile Removal",
    blurb: "Tiles and old flooring up, glue scraped back, slab left clean.",
    title: `Floor & Tile Removal Perth | ${SITE.name}`,
    description: `Floor and tile removal across Perth. Tiles and old flooring up, adhesive scraped back, slab left clean for your new floor. ${callOrText}`,
    heading: "Floor & Tile Removal in Perth",
    lead: "Tiles and old flooring come up, the glue gets scraped back, and the slab is left clean and ready for your new floor.",
    listTitle: "What comes up",
    list: [
      "Floor tiles",
      "Old flooring and underlay",
      "Glue and adhesive, scraped back",
      "All the rubbish, carted away",
    ],
    thumb: `${photo("4.webp")}?tr=f-auto,q-auto,w-720`,
    thumbAlt:
      "Worker scraping old floor adhesive off a concrete slab in a Perth home",
    photos: [
      {
        src: photo("4.webp"),
        width: 960,
        height: 1280,
        alt: "Worker scraping the remains of an old floor off a concrete slab in a Perth home",
        caption: "Scraping back what's left of the old floor",
      },
      {
        src: photo("11.webp"),
        width: 591,
        height: 1280,
        alt: "Empty room stripped back to a clean concrete slab, Perth",
        caption: "Slab left clean, ready for the new floor",
      },
    ],
  },
  {
    slug: "non-structural-demolition",
    name: "Non-Structural Demolition",
    blurb: "Pergolas and fireplace surrounds, taken down and carted away.",
    title: `Non-Structural Demolition Perth | ${SITE.name}`,
    description: `Light, non-structural demolition in Perth. Pergolas and fireplace surrounds taken down carefully and carted away. ${callOrText}`,
    heading: "Non-Structural Demolition in Perth",
    lead: "The small demo jobs that come before a reno. Non-structural only: taken down carefully, without wrecking what's staying, and carted away.",
    listTitle: "What we take down",
    list: [
      "Pergolas",
      "Fireplace mantels and surrounds",
      "Light non-structural demolition only",
      "All the rubbish, carted away",
    ],
    stays:
      "On the jobs pictured, the fireplace and hearth tiles stayed intact. So did the fence, paving and garden bed.",
    thumb: fireplaceReveal.before,
    thumbAlt:
      "Timber fireplace mantel in a Perth home, before removal",
    photos: [
      {
        src: photo("6.webp"),
        width: 1280,
        height: 1280,
        alt: "Before and after of a timber fireplace mantel removed with the fireplace left intact, Perth",
        caption: "Mantel off, fireplace left intact",
        reveal: fireplaceReveal,
      },
      {
        src: photo("1.webp"),
        width: 800,
        height: 800,
        alt: "Before and after of a pergola taken down beside a Perth home",
        caption: "Pergola down and gone",
        reveal: pergolaReveal,
      },
    ],
  },
  {
    slug: "floor-grinding",
    name: "Floor Grinding & Surface Prep",
    blurb: "Slab ground back and cracks repaired, ready for the next trade.",
    title: `Floor Grinding & Surface Prep Perth | ${SITE.name}`,
    description: `Concrete floor grinding, crack repair and surface prep in Perth, so new tiles or flooring go down on a clean, flat base. ${callOrText}`,
    heading: "Floor Grinding & Surface Prep in Perth",
    lead: "New tiles or flooring are only as good as what's under them. We grind the slab back, repair cracks and leave a clean surface for the next trade.",
    listTitle: "What's involved",
    list: [
      "Concrete floor grinding",
      "Crack repair",
      "Old adhesive ground off",
      "Walls taken back to render",
      "Concrete cutting",
    ],
    doneStep: "We prep the surface",
    thumb: `${photo("12.webp")}?tr=f-auto,q-auto,w-720`,
    thumbAlt:
      "Worker grinding and preparing a bare concrete floor on a Perth job",
    photos: [
      {
        src: photo("12.webp"),
        width: 960,
        height: 1280,
        alt: "Worker preparing a bare concrete floor on a Perth job",
        caption: "Surface prep on a bare slab",
      },
      {
        src: photo("2.webp"),
        width: 1280,
        height: 1280,
        alt: "Walls before and after tile adhesive removal, taken back to render in a Perth home",
        caption: "Walls taken back to render",
      },
    ],
  },
];

// The home page's ruled services table — the whole offer, in one glance.
export interface ServiceRow {
  name: string;
  covers: string;
  who: string;
  href?: string;
}

export const serviceRows: ServiceRow[] = [
  {
    name: "Property maintenance",
    covers: "The all-in-one: handyman jobs, repairs, upkeep and tenant-ready fixes",
    who: "Homeowners · Property managers",
    href: "/services/property-maintenance/",
  },
  {
    name: "Handyman",
    covers: "Small repairs, replacements, fixtures, shelving, patching and assembly",
    who: "Homeowners · Property managers",
    href: "/services/handyman/",
  },
  {
    name: "End-of-lease cleaning",
    covers: "Vacate clean inside, yard tidy-up outside, rubbish gone",
    who: "Property managers · Homeowners",
    href: "/services/end-of-lease-cleaning/",
  },
  {
    name: "Renovations & refreshes",
    covers: "Kitchen reno or refresh, bathroom refresh, new floors and cabinets",
    who: "Homeowners",
    href: "/services/renovations/",
  },
  {
    name: "Strip outs",
    covers: "Bathroom, kitchen, floor and tile removal before the new work goes in",
    who: "Homeowners · Renovators",
    href: "/services/",
  },
  {
    name: "Non-structural demolition",
    covers: "Pergolas, fireplace surrounds and light internal work, non-structural only",
    who: "Homeowners",
    href: "/services/non-structural-demolition/",
  },
  {
    name: "Painting",
    covers: "Interior and exterior walls, trim, eaves, carports and patios",
    who: "Homeowners · Property managers",
    href: "/services/painting/",
  },
  {
    name: "Garden & yard maintenance",
    covers: "Whipper snipping, weeding, green waste removal and pressure washing",
    who: "Property managers · Homeowners",
    href: "/services/garden-maintenance/",
  },
  {
    name: "Licensed trades",
    covers: "Electrical, plumbing and gas, through our licensed subcontractors",
    who: "Property managers · Homeowners",
  },
];
