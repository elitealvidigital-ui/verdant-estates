/**
 * VERDANT ESTATES — single source of truth.
 * Every brand string, project, retreat, address, contact detail and legal
 * entity name lives here. Components read from this file only.
 *
 * This is a local front-end benchmark build. Forms never send data anywhere.
 */

const BASE = (import.meta.env && import.meta.env.BASE_URL) || '/';
const img = (name) => `${BASE}images/${name.replace(/\.(jpg|png)$/, '.webp')}`;

export const brand = {
  name: 'Verdant Estates',
  short: 'Verdant',
  wordmark: 'VERDANT',
  legalName: 'Verdant Estates Private Limited (fictional)',
  tagline:
    'Setting a calmer, greener benchmark for luxury living and crafting enduring residences across Navgarh.',
  addressLines: ['Verdant Estates, 14th Floor, Arbor House,', 'Ring Road, Navgarh (Avani) 400118'],
  officeBlock: ['Verdant Estates', '14th Floor, Arbor House,', 'Ring Road, Navgarh', 'Avani 400118'],
  city: 'Navgarh',
  phone: '+91 00000 11111',
  phoneHref: 'tel:+910000011111',
  whatsappHref: 'https://wa.me/910000011111',
  email: 'hello@verdant.example',
  hours: 'Mon-Fri · 9am - 6pm',
  hoursLong: 'Monday to Friday · 9am – 6pm',
  year: 2026,
  credit: 'Designed by Verdant Studio',
  creditHref: '/about-us',
  socials: [
    { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
    { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
    { key: 'x', label: 'X', href: 'https://x.com/' },
    { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
    { key: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/910000011111' },
  ],
  seo: {
    title: 'Verdant Estates | Garden Residences in Navgarh',
    description: 'A fictional luxury residential developer — local UI/UX benchmark build.',
  },
};

/* ------------------------------------------------------------------ */
/* Residences                                                          */
/* ------------------------------------------------------------------ */
const sharedAmenities = [
  { icon: 'lift', label: 'Private Lift Access' },
  { icon: 'car', label: 'Two Covered Car Bays' },
  { icon: 'shield', label: '24×7 Gated Security' },
  { icon: 'leaf', label: 'Landscaped Courtyards' },
  { icon: 'sun', label: 'Rooftop Terrace Garden' },
  { icon: 'bolt', label: 'Full Power Back-up' },
  { icon: 'drop', label: 'Rainwater Harvesting' },
  { icon: 'home', label: 'Smart Home Ready' },
];

export const residences = [
  {
    slug: 'v3-oakmont-gardens',
    code: 'V3',
    title: 'V3 at Oakmont Gardens',
    tabSub: 'SECTOR 114, NAVGARH',
    location: 'Sector 114, Navgarh',
    builtForm: 'G + 3',
    status: 'Ready to Move',
    configuration: '4 BHK + Study',
    plot: '420 sq. yd.',
    area: '3,950 sq. ft. per floor',
    image: img('res-v3.jpg'),
    hero: img('res-v3-hero.jpg'),
    specs: [
      { icon: 'layout', label: '4 BHK GARDEN-LEVEL HOMES' },
      { icon: 'expand', label: 'WIDE OPEN LAYOUTS' },
      { icon: 'air', label: 'SMART CENTRAL AIR SYSTEM' },
      { icon: 'compass', label: 'CORNER EXPOSURE' },
    ],
    overview: [
      'V3 is a corner plot of four independent floors, each one a complete home with its own entrance foyer, private lift landing and a wraparound balcony that catches the morning light.',
      'Generous ceiling heights, deep window reveals and a planted façade give the building a calm, unhurried presence on one of the quietest streets in Oakmont Gardens.',
    ],
    gallery: ['int-01.jpg', 'int-04.jpg', 'int-07.jpg', 'int-10.jpg', 'int-03.jpg'].map(img),
  },
  {
    slug: 'v7-oakmont-gardens',
    code: 'V7',
    title: 'V7 at Oakmont Gardens',
    tabSub: 'SECTOR 114, NAVGARH',
    location: 'Sector 114, Navgarh',
    builtForm: 'G + 3',
    status: 'Under Construction',
    configuration: '4 BHK + Family Lounge',
    plot: '500 sq. yd.',
    area: '4,600 sq. ft. per floor',
    image: img('res-v7.jpg'),
    hero: img('res-v7-hero.jpg'),
    specs: [
      { icon: 'layout', label: '4 BHK + FAMILY LOUNGE' },
      { icon: 'expand', label: 'DOUBLE-HEIGHT HALL' },
      { icon: 'air', label: 'SMART CENTRAL AIR SYSTEM' },
      { icon: 'compass', label: 'PARK FACING' },
    ],
    overview: [
      'Facing a mature neighbourhood park, V7 pairs a double-height living hall on every floor with a separate family lounge, so formal and everyday life never have to compete for space.',
      'Fluted stone, bronze-toned railings and deep planters soften the elevation and keep the interiors cool through long summers.',
    ],
    gallery: ['int-02.jpg', 'int-05.jpg', 'int-08.jpg', 'int-11.jpg', 'int-06.jpg'].map(img),
  },
  {
    slug: 'v12-oakmont-gardens',
    code: 'V12',
    title: 'V12 at Oakmont Gardens',
    tabSub: 'SECTOR 114, NAVGARH',
    location: 'Sector 114, Navgarh',
    builtForm: 'G + 3',
    status: 'New Launch',
    configuration: '5 BHK Signature Floors',
    plot: '600 sq. yd.',
    area: '5,400 sq. ft. per floor',
    image: img('res-v12.jpg'),
    hero: img('res-v12-hero.jpg'),
    specs: [
      { icon: 'layout', label: '5 BHK SIGNATURE FLOORS' },
      { icon: 'expand', label: 'WIDE OPEN LAYOUTS' },
      { icon: 'air', label: 'SMART CENTRAL AIR SYSTEM' },
      { icon: 'compass', label: 'THREE-SIDE LIGHT' },
    ],
    overview: [
      'The largest of the Oakmont Gardens addresses, V12 is planned around a central courtyard void that draws light into every room and frames a view of sky from the dining table.',
      'Each floor includes a private study, staff quarters with separate access, and a terrace deep enough for an outdoor kitchen.',
    ],
    gallery: ['int-03.jpg', 'int-06.jpg', 'int-09.jpg', 'int-12.jpg', 'int-01.jpg'].map(img),
  },
  {
    slug: 'va06-ashbury',
    code: 'VA 06',
    title: 'VA 06 at Ashbury',
    tabSub: 'SECTOR 108, NAVGARH',
    location: 'Sector 108, Navgarh',
    builtForm: 'G + 4',
    status: 'Ready to Move',
    configuration: '4 BHK + Staff',
    plot: '360 sq. yd.',
    area: '3,600 sq. ft. per floor',
    image: img('res-va06.jpg'),
    hero: img('res-va06-hero.jpg'),
    specs: [
      { icon: 'layout', label: '4 BHK + STAFF QUARTERS' },
      { icon: 'expand', label: 'WIDE OPEN LAYOUTS' },
      { icon: 'air', label: 'SMART CENTRAL AIR SYSTEM' },
      { icon: 'compass', label: 'EAST FACING' },
    ],
    overview: [
      'Set within the leafy Ashbury enclave, VA 06 is a slender, east-facing building of five floors with a sculpted stair core and a shared rooftop garden for residents.',
      'Compact on the street and expansive inside, it is the most effortless way to own a Verdant home close to the city centre.',
    ],
    gallery: ['int-04.jpg', 'int-07.jpg', 'int-10.jpg', 'int-02.jpg', 'int-05.jpg'].map(img),
  },
].map((r) => ({
  ...r,
  path: `/projects/${r.slug}`,
  amenities: sharedAmenities,
  floorPlans: [
    { key: 'ground', label: 'Ground Floor', seed: 1 },
    { key: 'typical', label: 'Typical Floor', seed: 2 },
    { key: 'terrace', label: 'Terrace Level', seed: 3 },
  ],
  nearby: [
    { place: 'Navgarh Central Business District', time: '12 min' },
    { place: 'Avani International Airport', time: '25 min' },
    { place: 'Greenfield International School', time: '6 min' },
    { place: 'Lakeview Multi-speciality Hospital', time: '9 min' },
  ],
}));

/* ------------------------------------------------------------------ */
/* Retreats (Upcoming Projects)                                        */
/* ------------------------------------------------------------------ */
export const retreats = [
  {
    slug: 'ora',
    name: 'Ora',
    group: 'shore',
    region: 'WEST COAST',
    cardDesc: 'Sunlit coastal villas where the palms meet a slow Arabian Sea air.',
    heroDesc:
      'Sunlit coastal villas on a quiet stretch of the west coast — 36 courtyard homes within walking distance of the sea.',
    card: img('retreat-ora.jpg'),
    hero: img('retreat-ora-hero.jpg'),
    facts: [
      ['Homes', '36 villas'],
      ['Land', '14 acres'],
      ['Typology', '3 & 4 BHK'],
      ['Status', 'Coming soon'],
    ],
  },
  {
    slug: 'lakeshore',
    name: 'Lakeshore',
    group: 'shore',
    region: 'LAKE DISTRICT, NORTH',
    cardDesc:
      'A lakeside escape where wide horizons, still water and quiet growth meet in one calm and protected setting.',
    heroDesc:
      'A lakeside escape where wide horizons, still water and quiet growth meet — 48 plotted estates around a private reservoir.',
    card: img('retreat-lakeshore.jpg'),
    hero: img('retreat-lakeshore-hero.jpg'),
    facts: [
      ['Homes', '48 estates'],
      ['Land', '40 acres'],
      ['Typology', 'Plots & villas'],
      ['Status', 'Coming soon'],
    ],
  },
  {
    slug: 'mistral',
    name: 'Mistral',
    group: 'highland',
    region: 'PINE RIDGE, HIMALAYA',
    cardDesc: 'Timber cabins tucked into the pine-clad slopes.',
    heroDesc:
      'Timber cabins tucked into pine-clad slopes — 22 hand-built cottages with open decks facing the snowline.',
    card: img('retreat-mistral.jpg'),
    hero: img('retreat-mistral-hero.jpg'),
    facts: [
      ['Homes', '22 cottages'],
      ['Land', '9 acres'],
      ['Typology', '2 & 3 BHK'],
      ['Status', 'Coming soon'],
    ],
  },
  {
    slug: 'ridgewood',
    name: 'Ridgewood',
    group: 'highland',
    region: 'CEDAR SLOPES, HIMALAYA',
    cardDesc:
      'A private hillside enclave — 64 secluded residences across 28 acres of untouched cedar and meadow.',
    heroDesc:
      'A private hillside enclave in Ridgewood — 64 secluded residences across 28 acres of untouched cedar and meadows.',
    card: img('retreat-ridgewood.jpg'),
    hero: img('retreat-ridgewood-hero.jpg'),
    facts: [
      ['Homes', '64 residences'],
      ['Land', '28 acres'],
      ['Typology', 'Cabins & villas'],
      ['Status', 'Coming soon'],
    ],
  },
].map((r) => ({
  ...r,
  path: `/upcoming-projects/${r.slug}`,
  about: [
    `${r.name} is conceived as a slow-living retreat: low-rise homes placed carefully around existing trees, footpaths that follow the natural contours, and shared spaces designed for long evenings outdoors.`,
    'Every home is oriented for light and privacy, built with locally sourced stone and timber, and finished with the same attention to detail as our city residences.',
  ],
  highlights: [
    { icon: 'leaf', title: 'Low-density planning', text: 'Over 70% of the land kept as open, planted green.' },
    { icon: 'sun', title: 'Passive comfort', text: 'Deep overhangs, cross ventilation and solar-ready roofs.' },
    { icon: 'shield', title: 'Managed living', text: 'Optional concierge, upkeep and rental management.' },
    { icon: 'compass', title: 'Curated trails', text: 'Walking loops, viewing decks and a residents’ pavilion.' },
  ],
  why: [
    'Under a day’s drive from Navgarh, yet a world away from it.',
    'A climate that invites you outdoors in every season.',
    'Homes designed to be enjoyed by three generations together.',
  ],
}));

/* ------------------------------------------------------------------ */
/* Articles                                                             */
/* ------------------------------------------------------------------ */
const body = (topic) => [
  { type: 'p', text: `${topic} is a question we hear often from families visiting our sites, so we sat down with our design and advisory teams to put a few honest thoughts on paper.` },
  { type: 'h2', text: 'Start with how you actually live' },
  { type: 'p', text: 'Before comparing prices or square footage, map out an ordinary week: who works from home, who cooks, where the children study, how often guests stay over. The right home is the one that makes that week easier.' },
  { type: 'p', text: 'Light, ventilation and the distance you travel every day shape your quality of life far more than an extra bedroom you rarely use.' },
  { type: 'h2', text: 'Look past the brochure' },
  { type: 'p', text: 'Visit at different times of day. Notice the noise, the shade and the walk to the nearest park. Ask about structure, waterproofing and maintenance as readily as you ask about finishes.' },
  { type: 'quote', text: 'A good home should feel quieter the longer you live in it.' },
  { type: 'p', text: 'This article is placeholder editorial content written for the Verdant Estates demo build and does not constitute financial, legal or investment advice.' },
];

export const articles = [
  { slug: 'home-of-2040', type: 'NEWS', kind: 'blog', date: '12 MAR', dateLong: '12 March 2026', title: 'The Home of 2040: How Smart Systems, Green Walls and Shared Lawns Shape Our Day', excerpt: 'What will the everyday home look like in fifteen years? A look at the ideas already quietly changing how we plan residences.', cover: img('insight-1.jpg'), coverLabel: 'THE HOME OF 2040', readTime: '6 min read' },
  { slug: 'renting-or-owning-in-navgarh', type: 'NEWS', kind: 'blog', date: '04 MAR', dateLong: '4 March 2026', title: "Renting or Owning in Navgarh: How Do You Know When It's Time to Really Buy?", excerpt: 'A calm, numbers-light way to think about one of the biggest decisions a family makes.', cover: img('insight-2.jpg'), coverLabel: 'RENTING OR OWNING?', readTime: '5 min read' },
  { slug: 'designing-for-three-generations', type: 'BLOG', kind: 'blog', date: '22 FEB', dateLong: '22 February 2026', title: 'Designing for Three Generations Under One Roof', excerpt: 'Independent floors make multigenerational living feel natural. Here is how we plan for it.', cover: img('insight-3.jpg'), coverLabel: 'THREE GENERATIONS', readTime: '4 min read' },
  { slug: 'the-quiet-luxury-of-light', type: 'BLOG', kind: 'blog', date: '10 FEB', dateLong: '10 February 2026', title: 'The Quiet Luxury of Natural Light', excerpt: 'Why orientation, window depth and ceiling height matter more than any finish.', cover: img('insight-4.jpg'), coverLabel: 'NATURAL LIGHT', readTime: '4 min read' },
  { slug: 'first-home-checklist', type: 'BLOG', kind: 'blog', date: '28 JAN', dateLong: '28 January 2026', title: 'Buying Your First Home: A Calm Ten-Point Checklist', excerpt: 'Ten practical questions to ask before you sign anything.', cover: img('insight-5.jpg'), coverLabel: 'FIRST HOME', readTime: '7 min read' },
  { slug: 'gardens-as-architecture', type: 'BLOG', kind: 'blog', date: '15 JAN', dateLong: '15 January 2026', title: 'Gardens as Architecture: Planting That Shapes a Home', excerpt: 'How courtyards, planters and tree cover change the way a building feels.', cover: img('insight-6.jpg'), coverLabel: 'GARDENS', readTime: '5 min read' },
  { slug: 'v12-launch', type: 'NEWS', kind: 'news', date: '02 MAR', dateLong: '2 March 2026', title: 'Verdant Estates opens bookings for V12 at Oakmont Gardens', excerpt: 'The largest residence in the Oakmont Gardens collection opens for private previews this spring.', cover: img('insight-7.jpg'), coverLabel: 'V12 LAUNCH', readTime: '3 min read' },
  { slug: 'oakmont-gardens-milestone', type: 'NEWS', kind: 'news', date: '18 FEB', dateLong: '18 February 2026', title: 'Oakmont Gardens completes its central green and tree walk', excerpt: 'A two-acre landscaped green now links all four Oakmont Gardens addresses.', cover: img('insight-3.jpg'), coverLabel: 'OAKMONT GREEN', readTime: '3 min read' },
  { slug: 'design-recognition', type: 'NEWS', kind: 'news', date: '30 JAN', dateLong: '30 January 2026', title: 'Verdant Estates recognised for sustainable residential design', excerpt: 'An industry jury cited our passive-cooling façades and low-density planning.', cover: img('insight-6.jpg'), coverLabel: 'RECOGNITION', readTime: '2 min read' },
].map((a) => ({ ...a, path: `/${a.kind === 'news' ? 'news' : 'blog'}/${a.slug}`, body: body(a.title.split(':')[0]) }));

/* ------------------------------------------------------------------ */
/* Navigation                                                           */
/* ------------------------------------------------------------------ */
export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Corporate', to: '/about-us', children: [ { label: 'About Us', to: '/about-us' }, { label: "Director's Desk", to: '/directors-desk' } ] },
  { label: 'Projects', to: '/projects', children: residences.map((r) => ({ label: r.title, to: r.path })) },
  { label: 'Upcoming Projects', to: '/upcoming-projects', children: ['ora', 'mistral', 'lakeshore', 'ridgewood'].map((s) => { const r = retreats.find((x) => x.slug === s); return { label: r.name, to: r.path }; }) },
  { label: 'Careers', to: '/careers' },
  { label: 'Media', to: '/blog', children: [ { label: 'Blog', to: '/blog' }, { label: 'News', to: '/news' } ] },
  { label: 'Contact', to: '/contact' },
];

export const footerCols = [
  { title: 'CORPORATE', links: [ { label: 'About Us', to: '/about-us' }, { label: "Director's Desk", to: '/directors-desk' }, { label: 'Careers', to: '/careers' }, { label: 'Privacy Policy', to: '/privacy-policy' }, { label: 'Terms & Conditions', to: '/terms-and-conditions' } ] },
  { title: 'PROJECTS', links: residences.map((r) => ({ label: r.title, to: r.path })) },
  { title: 'EXPLORE', links: [ { label: 'Projects', to: '/projects' }, { label: 'Upcoming Projects', to: '/upcoming-projects' }, { label: 'News', to: '/news' }, { label: 'Contact', to: '/contact' } ] },
];

/* ------------------------------------------------------------------ */
/* Home page copy (character counts locked to the spec, Section 11)     */
/* ------------------------------------------------------------------ */
export const home = {
  hero: {
    eyebrow: 'GARDEN RESIDENCES OF CALM DISTINCTION',
    stages: [
      ['Homes Composed For', 'Every Quiet Hour'],
      ['Crafted In Stone', 'Meant To Endure'],
      ['Rising In Worth', 'Across The Years'],
    ],
    scroll: 'SCROLL',
    images: { exterior: img('hero-exterior.jpg'), balcony: img('hero-balcony.jpg'), interior: img('hero-interior.jpg') },
  },
  intro: {
    title: ['Spaces For', 'Belonging'],
    body: 'The long lunches, the late conversations, the slow Sunday mornings — the moments that matter most unfold at home. At Verdant, we design for precisely those moments. Generously planned, carefully detailed and built to a standard that steadily turns ordinary days into the ones you will remember.',
    image: img('intro-living.jpg'),
    pillars: [ ['Craft', 'Hand Finished'], ['Vision', 'Guided By Clarity'], ['Comfort', 'In Every Corner'] ],
  },
  triptych: {
    title: 'Elegance Refined',
    cta: 'LEARN MORE',
    ctaTo: '/projects',
    images: [
      { src: img('lux-1.jpg'), caption: 'V12 · Entry Foyer' },
      { src: img('lux-2.jpg'), caption: 'V3 · Living Lounge' },
      { src: img('lux-3.jpg'), caption: 'VA 06 · Kitchen' },
    ],
  },
  holiday: {
    eyebrow: 'GETAWAY HOMES',
    title: 'Retreat in green',
    subtitle: 'A handpicked set of second homes, from shorelines that steady your pace to highlands that quiet your mind.',
    groups: [ { key: 'shore', label: 'SHORE & LAKE', icon: 'wave' }, { key: 'highland', label: 'HIGHLAND', icon: 'mountain' } ],
    order: ['ora', 'lakeshore', 'mistral', 'ridgewood'],
    cta: 'EXPLORE →',
  },
  statement: { lines: ['Where Every Hour', 'Finds Its Own Rhythm'] },
  connectivity: {
    eyebrow: 'LOCATION & CONNECTIVITY',
    title: ['Northern', 'Corridor'],
    body: "Reach the city's busiest business districts, schools and the airport in minutes, then come home to a quiet, tree-lined address.",
    image: img('corridor-night.jpg'),
    items: [
      { icon: 'route', title: 'Swift Arterial Access', sub: 'MINUTES TO HUB' },
      { icon: 'shield', title: 'Guarded Gates', sub: 'ROUND-CLOCK WATCH' },
      { icon: 'tree', title: 'Verdant Grounds', sub: 'MATURE TREE CANOPIES' },
    ],
  },
  residences: { eyebrow: 'Our Residences', title: 'Find your calm place.', all: 'All residences →', cta: 'VIEW RESIDENCE' },
  valueStory: {
    image: img('value-dark.jpg'),
    heading: 'A Residence Shaped Around Your Own Story',
    stages: [
      { word: 'Refined', text: 'With hand-finished surfaces, thoughtful layouts and enduring materials — every Verdant home is resolved to the smallest joints, because craft is never an extra, it is the start.' },
      { word: 'Belonging', text: "To the city's leading schools, trusted clinics, refined dining and swift arterial routes, all just a short drive away." },
      { word: 'Timeless', text: 'Calm and generous within. Everything close without. A home your family grows in — nothing missing, nothing rushed.' },
    ],
  },
  customizer: { lines: ['Tailor Each', 'SURFACE', 'To Your Own Taste'], images: [1, 2, 3, 4, 5].map((n) => img(`custom-${n}.jpg`)) },
  insights: { title: ['NEWS &', 'PERSPECTIVE'], all: 'ALL ARTICLES', slugs: ['home-of-2040', 'renting-or-owning-in-navgarh'] },
  contact: {
    eyebrow: 'Get in Touch',
    title: ['Let us help you', 'find your place.'],
    subtitle: 'Leave your details below and a member of our team will reach out at the time that suits you.',
    consent: 'By continuing, you confirm that you have read and accept our Privacy Policy. You also agree to receive project updates, reminders and offers from us by Email, SMS and WhatsApp.',
    cta: 'REQUEST A CALLBACK',
    watercolor: img('footer-watercolor.webp'),
  },
};

export const enquiryRoles = ['Home Buyer / End User', 'Channel Partner / Broker', 'Investor', 'Corporate / Institutional', 'NRI Buyer'];
export const callTimes = ['Morning (9 am – 12 pm)', 'Afternoon (12 pm – 4 pm)', 'Evening (4 pm – 7 pm)'];
export const interestOptions = [...residences.map((r) => r.title), ...retreats.map((r) => `${r.name} (Upcoming)`), 'Not sure yet'];

/* ------------------------------------------------------------------ */
/* Inner pages                                                          */
/* ------------------------------------------------------------------ */
export const pages = {
  about: {
    hero: { eyebrow: 'ABOUT US', title: ['Building a Calmer', 'Kind of Luxury'], image: img('about-hero.jpg'), text: 'Verdant Estates is a boutique developer of low-rise garden residences, built for families who value space, light and quiet over spectacle.' },
    story: { title: ['The Ground Beneath', 'Everything We Build'], body: [
      'We began with a simple conviction: a home should get better the longer you live in it. That means honest structure, generous proportions and materials that age gracefully.',
      'Every Verdant address is planned in-house, overseen by a single project team from first sketch to handover, and supported long after the keys change hands.',
    ], image: img('about-story.jpg') },
    mission: { title: 'Our Mission', text: 'To create residences of lasting quality that give families more room to live well — inside and out.' },
    vision: { title: 'Our Vision', text: 'To be the most trusted name in boutique garden living, known as much for how our homes feel as for how they look.' },
    stats: [ ['12+', 'Years of practice'], ['40+', 'Homes delivered'], ['6', 'Active addresses'], ['70%', 'Average green cover'] ],
    values: [ ['Craft', 'Details resolved on site, not just on drawings.'], ['Clarity', 'Transparent pricing, timelines and documentation.'], ['Care', 'A dedicated relationship manager for every home.'] ],
  },
  director: {
    hero: { eyebrow: "DIRECTOR'S DESK", title: ['A Vision of Patience,', 'A Legacy of Trust'], image: img('director-hero.jpg') },
    name: 'A. R. Mehra (fictional)',
    role: 'Managing Director, Verdant Estates',
    portrait: img('director-portrait.jpg'),
    letter: [
      'When we started Verdant, we promised ourselves we would build fewer homes and build them better. That promise still shapes every decision we make.',
      'Our residences are designed for real families — for grandparents who want a garden, children who need space to grow, and working parents who deserve a quiet corner at the end of the day.',
      'We measure success not by the number of launches, but by how many of our residents would choose us again. Thank you for considering a Verdant home.',
    ],
    cta: { title: 'Be part of the story.', text: 'Visit a residence or speak with our team about what you are looking for.' },
  },
  careers: {
    hero: { eyebrow: 'CAREERS', title: ['Work That Reflects', 'The Standards You Keep'], image: img('careers-hero.jpg'), text: 'We are a small team of architects, engineers, advisors and craftspeople. We hire slowly and invest in people for the long term.' },
    perks: [
      { icon: 'leaf', title: 'Growth & Learning', text: 'Mentorship, site immersion and a learning budget for every team member.' },
      { icon: 'compass', title: 'Craft & Excellence', text: 'Work on a handful of projects at a time and see each one through properly.' },
      { icon: 'sun', title: 'A Calm Workplace', text: 'Flexible hours, a light-filled studio and no culture of late nights.' },
      { icon: 'shield', title: 'Fair Rewards', text: 'Competitive pay, health cover and performance-linked bonuses.' },
    ],
    roles: [
      { title: 'Senior Project Architect', dept: 'Design', type: 'Full-time · Navgarh' },
      { title: 'Site Engineer — Finishes', dept: 'Construction', type: 'Full-time · Navgarh' },
      { title: 'Client Relationship Manager', dept: 'Sales', type: 'Full-time · Navgarh' },
      { title: 'Landscape Designer', dept: 'Design', type: 'Contract · Hybrid' },
    ],
  },
  contact: {
    hero: { title: ['Talk to', 'our team.'], text: 'Whether you are curious about a particular residence, would like to arrange a private viewing, or are still exploring, we would be glad to help.', image: img('contact-hero.jpg') },
    formTitle: ['Share your details.', 'We will be in touch.'],
  },
  blog: { hero: { eyebrow: 'THE JOURNAL', title: ['Ideas, Notes &', 'Living Well'] }, moreTitle: 'More from the journal', cta: ['Market notes,', 'project news and more'] },
  news: { hero: { eyebrow: 'NEWSROOM', title: ['Latest', 'News.'] }, moreTitle: 'More from the newsroom.' },
  projects: { hero: { eyebrow: 'OUR RESIDENCES', title: ['Find the Residence', 'That Feels Like Yours.'], image: img('projects-hero.jpg') } },
  upcoming: { hero: { eyebrow: 'UPCOMING PROJECTS', title: ['Upcoming', 'Retreats'], image: img('upcoming-hero.jpg'), text: 'Second homes by the sea, the lake and the mountains — planned with the same care as our city residences.' } },
};

const legalIntro = `This is placeholder legal text for the ${brand.name} local demo build. It is not a real policy and must be replaced with text reviewed by a qualified professional before any public use.`;

export const legal = {
  privacy: {
    title: ['Privacy', 'Policy.'],
    updated: 'Last updated: 1 March 2026',
    intro: legalIntro,
    sections: [
      ['1. Information We Collect', 'In a live deployment, this section would describe the contact details you choose to share with us through enquiry forms, such as your name, phone number and email address. In this demo build, no form data is collected, stored or transmitted.'],
      ['2. How We Use Your Information', 'Information would be used only to respond to your enquiry, arrange site visits and share updates you have opted in to receive.'],
      ['3. Cookies & Tracking Technologies', 'This demo build sets no cookies and uses no analytics or tracking scripts.'],
      ['4. Sharing of Information', 'We would not sell personal information. Limited sharing with service providers would be described here.'],
      ['5. Data Security', 'Reasonable administrative and technical safeguards would be described here.'],
      ['6. Your Rights & Choices', 'You would be able to request access, correction or deletion of your information at any time.'],
      ['7. Third-Party Links', 'Links to third-party websites are provided for convenience; their policies apply to those sites.'],
      ["8. Children's Privacy", 'Our services are not directed at children and we would not knowingly collect their information.'],
      ['9. Changes to This Policy', 'Updates would be posted on this page with a revised date.'],
      ['10. Contact Us', `Questions about this placeholder policy can be addressed to ${brand.email}.`],
    ],
  },
  terms: {
    title: ['Terms &', 'Conditions.'],
    updated: 'Last updated: 1 March 2026',
    intro: legalIntro,
    sections: [
      ['1. Acceptance of Terms', 'By using this demo site you acknowledge that it is a fictional, non-commercial front-end build.'],
      ['2. Nature of Content', 'All projects, images, prices, specifications and people shown are fictional and for illustration only.'],
      ['3. No Offer or Contract', 'Nothing on this site constitutes an offer, invitation or agreement to sell any property.'],
      ['4. Intellectual Property', `The ${brand.name} name, emblem and copy belong to this demo project.`],
      ['5. Forms & Submissions', 'Forms on this site are front-end only and do not send or store any information.'],
      ['6. Limitation of Liability', 'The site is provided as-is, without warranties of any kind.'],
      ['7. Governing Law', 'Placeholder clause — to be completed by a qualified professional.'],
      ['8. Contact', `Questions about these placeholder terms can be addressed to ${brand.email}.`],
    ],
  },
};
