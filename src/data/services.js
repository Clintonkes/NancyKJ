import { photos } from './content';

/**
 * The six services. `window` is the part of the year each one belongs to in
 * north-central Ohio, as [startMonth, endMonth] pairs (1 = January, fractions
 * for mid-month). The season wheel, service pages and quote planner read it.
 */
export const services = [
  {
    slug: 'mowing-trimming',
    name: 'Mowing & trimming',
    short: 'Mowing',
    glyph: 'mower',
    color: '#2F5D3A',
    window: [[4, 11]],
    when: 'Mid-April to early November',
    lede: 'A weekly or every-other-week cut at the height your grass type wants, with string-trimmed fence lines and edged walks.',
    summary:
      'Most Sandusky lawns are cool-season blends of Kentucky bluegrass, tall fescue and perennial rye. They look best and resist weeds when they are cut tall and often, so a mowing visit here is built around height, not speed.',
    photo: photos.pushMowerGold,
    includes: [
      'Mowing at 3 to 3½ inches through summer, lower only for the first and last cuts',
      'Never more than a third of the blade off in one visit',
      'String trimming along fences, beds, posts and the house line',
      'Edging driveways, walks and curbs every visit',
      'Clippings mulched back into the lawn; walks and drives blown clean',
    ],
    steps: [
      { t: 'First visit', d: 'We walk the lawn, note the grass type, slopes, gates and anything buried in the turf, and set the cutting height.' },
      { t: 'On the route', d: 'You get a regular day. Heavy spring growth suits weekly visits; July heat often slows the lawn to every other week.' },
      { t: 'Height through the year', d: 'Taller in summer heat to shade the soil, a little lower for the final cut so leaves and snow don’t mat the blades.' },
    ],
    note: 'Wet clay tears under mower wheels. After heavy rain the visit moves a day rather than rutting the lawn.',
  },
  {
    slug: 'leaf-cleanups',
    name: 'Spring & fall cleanups',
    short: 'Cleanups',
    glyph: 'leaf',
    color: '#A8462A',
    window: [[3.5, 5], [10, 12]],
    when: 'Late March to April, and mid-October to early December',
    lede: 'Leaves, sticks and winter debris cleared off the lawn and out of the beds, so the grass goes into winter breathing and comes out of it growing.',
    summary:
      'A blanket of wet leaves left on the lawn through winter is a recipe for snow mold and thin, matted patches in April. A spring cleanup takes off what winter left behind; a fall cleanup keeps it from happening at all.',
    photo: photos.leafBarrow,
    includes: [
      'Leaves cleared from the lawn, beds, along fences and out of corners',
      'Sticks, fallen branches and winter debris picked up',
      'Perennials and spent annuals cut back in fall (or left standing for winter interest, if you prefer)',
      'Beds raked out in spring before mulching',
      'Debris bagged for yard-waste pickup or hauled, as arranged on the walk-through',
    ],
    steps: [
      { t: 'Spring', d: 'Once the ground firms up: debris off, a light rake to lift matted grass, beds cleared and ready for mulch.' },
      { t: 'Fall, first pass', d: 'When the maples and oaks are about half down, so leaves never sit long enough to smother the grass.' },
      { t: 'Fall, final pass', d: 'After the last big leaf drop, paired with the final mow of the season.' },
    ],
    note: 'Light leaf cover can be mulched into the lawn with the mower. A thick layer needs to come off.',
  },
  {
    slug: 'aeration-overseeding',
    name: 'Core aeration & overseeding',
    short: 'Aeration',
    glyph: 'plugs',
    color: '#14313A',
    window: [[8.5, 10]],
    when: 'Late August through September',
    lede: 'Plugs pulled from compacted ground, then fresh seed into the holes while the soil is still warm and the nights are cooling.',
    summary:
      'The lake-plain soils around Sandusky lean heavily toward clay. Clay packs down under foot traffic and mowers until water and roots can barely get in. Core aeration pulls out finger-sized plugs so air, water and seed reach the root zone again.',
    photo: photos.dewBright,
    includes: [
      'Sprinkler heads, shallow lines and invisible-fence wire flagged before we start',
      'Core aeration across the lawn, with extra passes on compacted paths',
      'Plugs left on the surface to break down and feed the soil',
      'Overseeding with a cool-season blend matched to sun and shade',
      'Simple watering instructions for the next three weeks',
    ],
    steps: [
      { t: 'Flag and check', d: 'We mark anything below the surface and check the soil isn’t bone-dry or waterlogged.' },
      { t: 'Aerate', d: 'Two passes in different directions on the worst spots, one everywhere else.' },
      { t: 'Seed and water', d: 'Seed goes down right away so it falls into the holes. You keep the top inch damp until it’s up and growing.' },
    ],
    note: 'Fall seeding beats spring seeding in Ohio: young grass gets two cool seasons to root before its first summer.',
  },
  {
    slug: 'shrub-shaping',
    name: 'Shrub & hedge shaping',
    short: 'Shrubs',
    glyph: 'shrub',
    color: '#2F5D3A',
    window: [[6, 7], [9, 9.75]],
    when: 'June, after the spring flush, and again in September',
    lede: 'Hedges, foundation shrubs and evergreens trimmed to a clean shape that still looks like the plant, not a box.',
    summary:
      'Most shrubs want trimming after their spring growth hardens off, with a lighter tidy in early fall. Cut too late and the new growth won’t harden before frost. We shape to keep windows clear, walks open and plants healthy.',
    photo: photos.shrubWall,
    includes: [
      'Hedges trimmed straight and level, a little narrower at the top so light reaches the base',
      'Foundation shrubs pulled back off siding, windows and walkways',
      'Hand pruning for flowering shrubs, so next year’s buds aren’t sheared off',
      'Dead and crossing branches removed',
      'All clippings raked out of beds and off the lawn',
    ],
    steps: [
      { t: 'Look before cutting', d: 'Spring bloomers like lilac and forsythia are pruned right after flowering, not in fall.' },
      { t: 'Shape', d: 'Power trimmers for long hedges, hand shears and pruners for the finish.' },
      { t: 'Clean up', d: 'Tarps under the work, then a rake and blow through the bed.' },
    ],
    note: 'Taking a heavily overgrown hedge down hard is a job for late winter, before birds nest. Ask about it on the walk-through.',
  },
  {
    slug: 'mulch-beds',
    name: 'Mulch & bed care',
    short: 'Beds',
    glyph: 'bed',
    color: '#A8462A',
    window: [[4, 5.5], [9.5, 10]],
    when: 'April into May, with a fall top-up if needed',
    lede: 'Beds weeded, edged with a crisp spade-cut line and mulched to the right depth, which is shallower than most people think.',
    summary:
      'Mulch holds moisture, keeps soil temperatures even and slows weeds. Too much of it smothers roots and rots bark. We aim for two to three inches across the bed and keep it pulled back from trunks and stems.',
    photo: photos.mulchPath,
    includes: [
      'Weeds pulled by hand, roots and all',
      'A spade-cut edge between lawn and bed, renewed each spring',
      'Old mulch loosened or raked down before new mulch goes on',
      'Fresh mulch at 2 to 3 inches, kept off trunks and stems',
      'Light fall weeding and edge touch-up on request',
    ],
    steps: [
      { t: 'Clear', d: 'Weeds, leaves and debris out. Matted old mulch broken up so water gets through.' },
      { t: 'Edge', d: 'A clean vertical cut along the lawn with a sloped back, so grass can’t creep in.' },
      { t: 'Mulch', d: 'Spread by hand and checked for depth, then a final blow-off of walks and siding.' },
    ],
    note: 'If last year’s mulch is still two inches deep, you may only need a thin refresh. We’ll tell you.',
  },
  {
    slug: 'dethatching-patch-repair',
    name: 'Dethatching & patch repair',
    short: 'Lawn repair',
    glyph: 'patch',
    color: '#14313A',
    window: [[4, 5], [8.75, 9.75]],
    when: 'Late April into May, or September',
    lede: 'Thatch pulled out where it’s choking the lawn, and thin or bare spots rebuilt with soil and seed.',
    summary:
      'A thin layer of thatch is normal. Past about half an inch it starts holding water at the surface and shading out new growth. Bare patches from dogs, salt along the drive or a summer of drought come back with the right soil prep and seed.',
    photo: photos.thatchHands,
    includes: [
      'Thatch depth checked before anything is pulled',
      'Power raking or hand raking, depending on the lawn',
      'Bare spots loosened, topped with fresh soil and seeded',
      'Salt-damaged strips along drives and walks reworked',
      'Watering and first-mow guidance for the new grass',
    ],
    steps: [
      { t: 'Diagnose', d: 'Cut a small plug to measure thatch and look at the soil underneath. Not every thin lawn needs dethatching.' },
      { t: 'Remove and prep', d: 'Thatch raked out and hauled; patches loosened and leveled with soil.' },
      { t: 'Seed', d: 'Seed worked into the surface, lightly covered and left for you to keep damp.' },
    ],
    note: 'Dethatching is hard on a lawn. It’s timed for when the grass can recover, never in midsummer heat.',
  },
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);
