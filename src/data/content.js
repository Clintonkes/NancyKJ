import { pexels } from '@/lib/img';

/**
 * Every photo on the site. Each Pexels ID was checked to resolve, to show what
 * its alt text describes, and to be unused by any other site in this workspace.
 */
export const photos = {
  pushMowerGold: { src: pexels(6728930), alt: 'Person pushing a gas mower across a sunlit lawn in low evening light, trees behind', w: 1067, h: 1600 },
  stripedBackyard: { src: pexels(29052545), alt: 'Backyard lawn mown in light and dark stripes behind a grey two-story house with a raised deck', w: 1067, h: 1600 },
  frontYard: { src: pexels(4258282), alt: 'Blue-grey two-story house with a trimmed front lawn, young shrubs along the porch and a long concrete driveway' },
  ridingMower: { src: pexels(20534858), alt: 'Worker on a red riding mower cutting a wide, open lawn, a freshly cut pass visible behind' },
  shrubWall: { src: pexels(38843820), alt: 'Rounded, clipped shrubs above a fieldstone retaining wall with a trimmed lawn in front' },
  mulchPath: { src: pexels(12029150), alt: 'Low view along a bark-mulch path running between neatly clipped boxwood shrubs', w: 1067, h: 1600 },
  mulchFork: { src: pexels(7782975), alt: 'Gloved hands working a small hand fork through fresh bark mulch, a trowel beside them' },
  mulchPruners: { src: pexels(7782199), alt: 'Gloved hands over a freshly mulched bed, one holding pruning shears' },
  barrowClippings: { src: pexels(26827231), alt: 'Wheelbarrow piled with hedge clippings and a rake, parked on a mown lawn in front of a tall clipped hedge' },
  leafBarrow: { src: pexels(5662146), alt: 'Teal wheelbarrow filled with fallen autumn leaves on a leaf-strewn lawn', w: 1067, h: 1600 },
  weedBarrow: { src: pexels(17933004), alt: 'Wheelbarrow of pulled weeds with a garden fork on a lawn dotted with dandelion seed heads', w: 1200, h: 1600 },
  thatchHands: { src: pexels(7728043), alt: 'Person kneeling beside a house to pull matted, dead grass out of a thin patch of lawn', w: 1067, h: 1600 },
  soilGloves: { src: pexels(8543583), alt: 'Gloved hands holding a heap of dark, crumbly garden soil', w: 1067, h: 1600 },
  planting: { src: pexels(27176067), alt: 'Gloved hands settling a small plant into dark soil, a trowel lying beside it' },
  flowerbedHouse: { src: pexels(13230735), alt: 'Formal flower beds of pink and white blooms edging a lawn in front of a green-roofed house', w: 1067, h: 1600 },
  brickBackyard: { src: pexels(21297784), alt: 'Brick house with a covered back patio and a deep green, freshly cut lawn' },
  dewBright: { src: pexels(37667208), alt: 'Close view of short, dense green grass beaded with dew' },
  dewBlades: { src: pexels(12604241), alt: 'Blades of grass heavy with morning dew', w: 1067, h: 1600 },
  blueBarrow: { src: pexels(7782078), alt: 'Blue wheelbarrow of grass clippings being wheeled across a mulched yard' },
};

export const galleryCategories = ['All', 'Mowing', 'Shrubs & beds', 'Cleanups', 'Lawn repair', 'Finished yards'];

/**
 * Gallery items. Captions describe the standard each photo shows, the same
 * standard NancyKJ works to.
 */
export const gallery = [
  { ...photos.stripedBackyard, category: 'Mowing', title: 'Stripes on request', caption: 'Alternate passes bend the blades toward and away from you; that’s all a stripe is.', shape: 'tall' },
  { ...photos.frontYard, category: 'Finished yards', title: 'Curb side, done right', caption: 'Even height, trimmed porch beds and a driveway edge cut clean.', shape: 'wide' },
  { ...photos.shrubWall, category: 'Shrubs & beds', title: 'Rounded, not boxed', caption: 'Shrubs shaped to their natural form, kept back off the stone.' },
  { ...photos.leafBarrow, category: 'Cleanups', title: 'Leaves off before they mat', caption: 'Wet leaves left over winter turn into snow mold by April.', shape: 'tall' },
  { ...photos.pushMowerGold, category: 'Mowing', title: 'Tall and often', caption: 'Three inches and up through summer keeps the soil shaded and the weeds out.', shape: 'tall' },
  { ...photos.mulchPath, category: 'Shrubs & beds', title: 'Two to three inches', caption: 'Enough mulch to hold moisture, not so much it smothers roots.', shape: 'tall' },
  { ...photos.thatchHands, category: 'Lawn repair', title: 'Pulling the thatch', caption: 'Dead, matted grass out so new seed can reach the soil.', shape: 'tall' },
  { ...photos.brickBackyard, category: 'Finished yards', title: 'Backyard, finished', caption: 'Mown, trimmed tight to the patio and blown clean.', shape: 'wide' },
  { ...photos.barrowClippings, category: 'Cleanups', title: 'Clippings hauled', caption: 'A hedge trim isn’t finished until the clippings are out of the bed.' },
  { ...photos.soilGloves, category: 'Lawn repair', title: 'Soil first', caption: 'Bare patches get loosened soil before any seed goes down.', shape: 'tall' },
  { ...photos.ridingMower, category: 'Mowing', title: 'Room to roam', caption: 'Bigger lots get a riding mower; tight backyards get one that fits the gate.' },
  { ...photos.mulchFork, category: 'Shrubs & beds', title: 'Loosen the old layer', caption: 'Matted mulch sheds water. Breaking it up comes before the top-up.' },
  { ...photos.weedBarrow, category: 'Cleanups', title: 'Spring weeding', caption: 'Dandelions out by the root before they set seed across the lawn.', shape: 'tall' },
  { ...photos.flowerbedHouse, category: 'Finished yards', title: 'Beds that frame the lawn', caption: 'A crisp bed edge makes everything inside it look sharper.', shape: 'tall' },
  { ...photos.dewBright, category: 'Lawn repair', title: 'New growth, thick and low', caption: 'Fall-seeded grass filling in before its first winter.' },
  { ...photos.planting, category: 'Shrubs & beds', title: 'Settled in, not buried', caption: 'New plants set at the depth they grew in the pot, mulch kept off the stem.' },
];

/** How a season with NancyKJ works (home page). */
export const process = [
  { n: '01', title: 'Tell us about the yard', text: 'Use the lawn planner or call. A few questions about size, condition and what you want done.' },
  { n: '02', title: 'A free look at the lawn', text: 'We walk it with you or on our own: grass type, soil, slopes, gates, trouble spots. No charge, no pressure.' },
  { n: '03', title: 'Your lawn calendar', text: 'A written quote laid out by season, so you know what happens in spring, summer and fall, and when.' },
  { n: '04', title: 'On the route', text: 'A regular visit day, adjusted for weather and growth. Seasonal jobs get scheduled ahead in their right window.' },
];

/** What NancyKJ works by (about page). */
export const values = [
  {
    title: 'The calendar, not the clock',
    text: 'Lawns don’t care what’s convenient. Aeration belongs in September, mulch in spring, the last leaf pass after the last big drop. We schedule by the season and say so when a request is out of its window.',
  },
  {
    title: 'Cut tall, cut sharp',
    text: 'A sharp blade at three inches and up does more for a lawn than any product. It shades out weeds, holds moisture and heals clean instead of browning at the tips.',
  },
  {
    title: 'Leave it tidier than we found it',
    text: 'Clippings off the walks, gates latched, beds raked out. Every visit ends with a look back over the whole yard, not just the part we worked on.',
  },
  {
    title: 'Straight answers',
    text: 'If a lawn doesn’t need dethatching, we’ll say so. If a thin patch is a shade problem rather than a seed problem, you’ll hear that too, before any money is spent.',
  },
];

/** Grouped FAQ (full page). The home page shows the `teaser` items. */
export const faqGroups = [
  {
    id: 'starting',
    title: 'Getting started',
    items: [
      {
        q: 'How do I get a quote?',
        a: 'Fill in the lawn planner on this site, call or text, or email. We then take a free look at the yard and send a written quote laid out by season.',
        teaser: true,
      },
      {
        q: 'Do I need to be home for the walk-through?',
        a: 'No. Many people are at work during the day. If the yard is open or the gate is unlocked we can look on our own and call you with questions. If you’d like to walk it together, we’ll find a time.',
      },
      {
        q: 'Can I book just one service, like a fall cleanup?',
        a: 'Yes. Every service can be booked on its own. Some people only want a spring cleanup and mulch, others want the whole year handled.',
        teaser: true,
      },
      {
        q: 'Where do you work?',
        a: 'NancyKJ is based on Peterson Lane in Sandusky and works lawns in and around the city. If you’re not sure whether you’re close enough, just ask.',
      },
    ],
  },
  {
    id: 'mowing',
    title: 'Mowing visits',
    items: [
      {
        q: 'Weekly or every other week?',
        a: 'Spring growth in May and June usually needs weekly cuts to keep to the one-third rule. In July and August heat, many lawns slow down enough for every other week. We’ll suggest a rhythm on the walk-through and adjust it with the season.',
        teaser: true,
      },
      {
        q: 'What height do you cut at?',
        a: 'Around 3 to 3½ inches through summer for the bluegrass, fescue and rye blends common in Sandusky. Taller grass shades the soil, keeps roots deeper and crowds out crabgrass. The first and last cuts of the year go a little lower.',
      },
      {
        q: 'Do you bag the clippings?',
        a: 'Normally no. Short clippings mulched back into the lawn return nutrients and don’t cause thatch. If the grass gets long after a rain delay, or you’d rather have them bagged, we’ll collect them.',
      },
      {
        q: 'What happens when it rains?',
        a: 'Cutting soaked clay soil leaves ruts and tears the grass. After heavy rain the visit moves to the next workable day, and we let you know.',
      },
    ],
  },
  {
    id: 'seasonal',
    title: 'Seasonal work',
    items: [
      {
        q: 'When is the best time to aerate and overseed?',
        a: 'Late August through September. The soil is still warm enough for fast germination, the nights are cooling, and the new grass gets two cool seasons to root before summer. Spring seeding works but has to race the heat and crabgrass.',
        teaser: true,
      },
      {
        q: 'Do I really need to remove leaves from the lawn?',
        a: 'A light scatter can be mulched in with the mower. A thick, wet layer left over winter mats the grass and invites snow mold, which shows up as grey or pink matted circles in spring.',
      },
      {
        q: 'How much mulch should go down?',
        a: 'Two to three inches in total, including what’s already there, and pulled back a few inches from trunks and stems. Piling mulch against trees (the “mulch volcano”) traps moisture against the bark and invites rot.',
      },
      {
        q: 'When should hedges be trimmed?',
        a: 'Most hedges and evergreens in June, after the spring growth firms up, with a lighter tidy in early September. Spring-flowering shrubs like lilac and forsythia should be pruned right after they bloom, or you cut off next year’s flowers.',
      },
    ],
  },
  {
    id: 'quotes',
    title: 'Quotes & scheduling',
    items: [
      {
        q: 'Why don’t you publish prices?',
        a: 'Because two lawns the same size can take very different time: slopes, gates, beds to trim around, how overgrown it is. A free look means the price you get is the price for your yard. The pricing page explains what goes into it.',
      },
      {
        q: 'How far ahead should I book seasonal work?',
        a: 'Fall aeration and overseeding windows are short, so it helps to get on the calendar by mid-August. Spring cleanups fill up in late March. Mowing can start any time in the season.',
      },
      {
        q: 'Can I change or pause my mowing schedule?',
        a: 'Yes. Going on vacation, or the lawn has gone dormant in a dry spell? Call, text or email and we’ll adjust the visits.',
      },
    ],
  },
];

/** "How pricing works": the visit rhythms compared (pricing page). */
export const plans = [
  {
    id: 'route',
    name: 'Mowing route',
    tagline: 'Regular cuts, nothing else to think about.',
    rhythm: 'Weekly or every other week, mid-April to early November',
  },
  {
    id: 'keeper',
    name: 'Season keeper',
    tagline: 'The whole lawn year on one calendar.',
    rhythm: 'Mowing plus seasonal work, each in its window',
    featured: true,
  },
  {
    id: 'visit',
    name: 'Single visits',
    tagline: 'One job, done properly, when you need it.',
    rhythm: 'Booked one at a time',
  },
];

export const planRows = [
  { label: 'Free look at the lawn and written quote', route: true, keeper: true, visit: true },
  { label: 'Mowing at the right height for the season', route: true, keeper: true, visit: 'One-time cut' },
  { label: 'Trimming and edging every visit', route: true, keeper: true, visit: 'With a cut' },
  { label: 'Spring cleanup', route: false, keeper: true, visit: true },
  { label: 'Fall leaf cleanup, two passes', route: false, keeper: true, visit: 'One or two passes' },
  { label: 'Core aeration and overseeding', route: false, keeper: true, visit: true },
  { label: 'Shrub and hedge shaping', route: false, keeper: 'June & September', visit: true },
  { label: 'Mulch and bed care', route: false, keeper: 'Spring', visit: true },
  { label: 'Seasonal work booked ahead in its window', route: false, keeper: true, visit: false },
  { label: 'A written lawn calendar for the year', route: false, keeper: true, visit: false },
];

/** What moves a quote up or down (pricing page). */
export const priceFactors = [
  { title: 'Lawn size', text: 'Measured on the walk-through, not guessed from the street. Front, back and side strips all count.' },
  { title: 'How often', text: 'Weekly visits take less time each than every-other-week visits, because the grass never gets ahead.' },
  { title: 'Starting condition', text: 'A lawn that’s missed a month of cuts or a bed buried in weeds takes a first catch-up visit.' },
  { title: 'Access and obstacles', text: 'Narrow gates, steep slopes, lots of beds, trees and play sets to trim around all add time.' },
  { title: 'Volume of debris', text: 'For cleanups, how many trees drop on the lawn and whether debris is bagged or hauled.' },
  { title: 'Materials', text: 'Mulch, seed and soil are quoted by what your beds and bare spots actually need.' },
];
