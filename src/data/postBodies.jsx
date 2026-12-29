import { Link } from 'react-router-dom';
import { Callout, FallChecklist, MulchCalculator } from '@/components/PostParts';

/* Almanac article bodies, keyed by slug. Rendered inside .prose-nkj. */

export const postBodies = {
  'putting-the-lawn-to-bed-before-snow': () => (
    <>
      <p>
        In Sandusky the lawn usually stops growing sometime in November, and the first lasting snow isn’t far behind. Whatever is on the grass when
        that snow lands stays there, pressed flat and damp, until March. That’s why the last few weeks of fall matter more than any other stretch of
        the year.
      </p>
      <p>Here’s what to get done before the ground freezes, in the order it should happen.</p>

      <h2>1. Keep mowing until the grass stops</h2>
      <p>
        Cool-season grass keeps growing well into fall, often until the soil drops into the low 40s. Stopping in September because the leaves have
        started is the most common mistake we see. Long grass going into winter flops over, mats under the snow and becomes a home for disease.
      </p>
      <p>
        Through October, keep cutting at your summer height. Then lower the deck about half an inch at a time over the last few cuts, finishing
        around <strong>2½ inches</strong>. Don’t scalp it: very short grass has less stored energy for spring, and bare soil invites weeds.
      </p>

      <h2>2. Get the leaves off, twice</h2>
      <p>
        A light scatter of leaves can be shredded into the lawn with a mulching mower; the pieces fall between the blades and break down over
        winter. But once you can’t see the grass through them, they need to come off.
      </p>
      <p>
        One big cleanup after every leaf is down sounds efficient, but by then the first leaves have been sitting wet on the lawn for weeks. Two
        passes work better: one when roughly half the trees are bare, and a final one with the last mow.
      </p>

      <Callout title="What snow mold looks like">
        <p>
          In early spring, look for roughly circular patches of matted, straw-colored grass, sometimes with a grey or pinkish crust at the edges.
          That’s snow mold, a fungus that thrives under long-lasting snow on top of long grass or leaves.
        </p>
        <p>
          Most lawns recover once you lightly rake the patches to lift the matted blades and let them dry. Prevention is simpler: short-ish grass
          and no leaves going into winter.
        </p>
      </Callout>

      <FallChecklist />

      <h2>3. Think about where the snow will go</h2>
      <p>
        Lake-effect snow means shoveling, and shoveling means piles. A pile that sits on the same patch of lawn until April compacts the soil and
        keeps that spot cold and wet long after the rest has greened up.
      </p>
      <ul>
        <li>
          <strong>Choose a pile spot now</strong>, ideally on a bed or the least-used corner of the lawn, not the front strip.
        </li>
        <li>
          <strong>Stake the edges</strong> of the driveway and walk so plows and snow blowers don’t peel up the turf along them.
        </li>
        <li>
          <strong>Watch the salt.</strong> Rock salt thrown onto the grass beside drives and walks burns it. Shovel before you salt, use as little
          as works, and keep it on the pavement.
        </li>
      </ul>

      <h2>4. Clear the lawn of everything else</h2>
      <p>
        Furniture, toys, hoses, the kiddie pool, a forgotten tarp: anything left on the grass over winter leaves a dead, yellow rectangle in spring.
        Store it, and drain and coil hoses while you’re at it.
      </p>

      <h2>5. What can wait until spring</h2>
      <p>
        Seeding, dethatching and heavy raking all belong to warmer soil. If you missed the September window for{' '}
        <Link to="/services/aeration-overseeding">aeration and overseeding</Link>, mark it for late summer next year rather than forcing it in
        November: seed that sprouts just before a freeze rarely survives.
      </p>
      <p>
        Want the last mows and both leaf passes handled? A <Link to="/services/leaf-cleanups">fall cleanup</Link> covers all of it, timed to your
        trees.
      </p>
    </>
  ),

  'how-deep-should-mulch-go': () => (
    <>
      <p>
        Every spring, beds around Sandusky get another fresh layer of mulch on top of last year’s, and the year’s before that. It looks great for a
        month. But after a few seasons, the beds are sitting under six or eight inches of bark, and the shrubs in them start to struggle.
      </p>
      <p>Mulch is one of the best things you can do for a bed. It’s also very easy to overdo.</p>

      <h2>The number: 2 to 3 inches, total</h2>
      <p>
        That’s the total depth, including whatever is already there. A layer in this range holds moisture in the soil, evens out temperature
        swings and blocks enough light to slow most weed seeds, while still letting water and air through to the roots.
      </p>
      <p>
        Before adding anything, push a finger or a trowel into the bed and see how much is already down. If there are two inches of decent mulch,
        you may only need to loosen it and add a thin top-dressing for color.
      </p>

      <h2>Why more mulch hurts</h2>
      <ul>
        <li>
          <strong>Roots get smothered.</strong> Thick, matted mulch sheds rain and slows air exchange. Roots creep up into the mulch looking for
          oxygen, and those shallow roots dry out fast in a hot August.
        </li>
        <li>
          <strong>Bark rots.</strong> Mulch piled against trunks and stems holds moisture against the bark, which invites rot, disease and
          gnawing rodents over winter.
        </li>
        <li>
          <strong>It can get sour and hot.</strong> Very deep piles of fresh wood mulch can heat up and turn anaerobic in the middle, with a sharp,
          sour smell.
        </li>
      </ul>

      <Callout title="Spot the mulch volcano">
        <p>
          If a tree looks like it’s growing out of a cone of mulch, with no visible flare where the trunk widens at the base, that’s a mulch
          volcano. Pull the mulch back until you can see the flare, and keep a gap of about three inches between the mulch and the bark. Think donut,
          not volcano.
        </p>
      </Callout>

      <h2>When to mulch</h2>
      <p>
        Mid-spring is ideal here, once the soil has warmed a bit and you’ve cleared out the winter debris and early weeds. Mulching cold, wet soil
        in March keeps it cold longer. A light top-up in early fall is fine if spring’s layer has thinned.
      </p>

      <h2>Which mulch?</h2>
      <p>
        <strong>Shredded hardwood</strong> knits together and stays put on slopes, which matters in wind off the lake. <strong>Pine bark
        nuggets</strong> last longer but float away in heavy rain. <strong>Dyed mulches</strong> hold their color through the season; the dye itself
        does nothing for the plants. Whatever you choose, the depth rule is the same.
      </p>

      <h2>How much to buy</h2>
      <p>
        Mulch is sold by the cubic yard in bulk, or in two-cubic-foot bags. Multiply the bed’s length and width in feet by the depth you’re adding in
        inches, then divide by 324 for cubic yards. Or use this:
      </p>
      <MulchCalculator />
      <p>
        Prefer not to haul it? <Link to="/services/mulch-beds">Mulch and bed care</Link> includes weeding, a fresh spade-cut edge, and mulch measured
        to depth, never piled on.
      </p>
    </>
  ),
};
