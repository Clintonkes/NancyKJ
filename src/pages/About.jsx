import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaBand, PageHead, Reveal, SectionHead, Spray } from '@/components/ui';
import { site } from '@/config/site';
import { photos, values } from '@/data/content';

const ground = [
  {
    k: 'Soil',
    title: 'Heavy lake-plain clay',
    text: 'Much of the ground around Sandusky is dense clay laid down by the old lake. It holds water in spring, bakes hard in August and compacts under every footstep, which is why aeration matters so much here.',
  },
  {
    k: 'Grass',
    title: 'Cool-season blends',
    text: 'Kentucky bluegrass, tall fescue and perennial ryegrass. They surge in spring and fall, slow in summer heat, and want to be cut tall.',
  },
  {
    k: 'Weather',
    title: 'Lake wind and long winters',
    text: 'Wind off the bay dries lawns faster than you’d think, and snow cover that lingers into March makes fall cleanup the most important visit of the year.',
  },
  {
    k: 'Shade',
    title: 'Big old street trees',
    text: 'Mature maples and oaks shade lawns, drop a lot of leaves and compete for water. Shady spots need a different seed and a gentler hand.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="NancyKJ LLC is a Sandusky, Ohio lawn care company that schedules every job by the season: mowing, cleanups, aeration, shrubs and beds for local clay soil and cool-season grass."
      />
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        eyebrow="About NancyKJ"
        title="A lawn company that works by the almanac."
        intro={`${site.name} looks after lawns in ${site.address.city}, Ohio, from a base on Peterson Lane. The idea behind the business is simple: do each job when the lawn is ready for it, and do it properly.`}
        aside={
          <div className="relative">
            <Spray className="absolute -right-4 -top-8 h-32 w-32 rotate-90" arcs={4} />
            <div className="ticket-v overflow-hidden rounded-[24px] bg-cream p-2.5 shadow-xl" style={{ '--notch': '14px' }}>
              <Img {...photos.flowerbedHouse} width={photos.flowerbedHouse.w} height={photos.flowerbedHouse.h} priority sizes="(min-width:1024px) 34vw, 100vw" className="aspect-[4/3] w-full rounded-[18px]" />
            </div>
          </div>
        }
      />

      {/* Story: why a calendar */}
      <section aria-labelledby="story-title" className="py-20 md:py-28">
        <div className="frame grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-32">
            <div className="ticket-v overflow-hidden rounded-[24px]" style={{ '--notch': '14px' }}>
              <Img {...photos.thatchHands} width={photos.thatchHands.w} height={photos.thatchHands.h} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-full" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-clay">The thinking</p>
            <h2 id="story-title" className="mt-4 text-title">
              Most lawn problems are timing problems.
            </h2>
            <div className="prose-nkj mt-8">
              <p>
                Seed spread in June that cooks before it roots. Hedges sheared in October that push soft growth right before a frost. Leaves left on the
                lawn into December, then a patch of grey, matted snow mold in April. None of these are about effort. They’re about doing the right job in
                the wrong month.
              </p>
              <p>
                NancyKJ was set up to fix that. Every lawn we look after gets a calendar: mowing from mid-April, beds and mulch in spring, shrubs after
                their first flush, aeration and seed in the September window, and leaves cleared in two passes before the snow. You know what’s coming and
                when, and nothing gets done just because the schedule had a gap.
              </p>
              <p>
                The rest is care in the details: a sharp blade, a mower set high, a spade-cut bed edge, gates latched behind us and clippings blown off the
                walk. It’s the kind of work you notice from the street.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Local ground */}
      <section aria-labelledby="ground-title" className="border-y-2 border-dashed border-line bg-cream py-20 md:py-24">
        <div className="frame">
          <SectionHead eyebrow="Local ground" id="ground-title" title="What a Sandusky lawn is up against." />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ground.map((g, i) => (
              <Reveal key={g.k} delay={i * 80} className="ticket rounded-[20px] bg-butter p-6" style={{ '--notch': '10px' }}>
                <dt>
                  <span className="stamp bg-blush text-clay">{g.k}</span>
                  <span className="mt-4 block font-display text-[1.35rem] leading-tight">{g.title}</span>
                </dt>
                <dd className="mt-3 text-muted">{g.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="py-20 md:py-28">
        <div className="frame grid gap-12 lg:grid-cols-[0.8fr_1.5fr]">
          <div>
            <SectionHead eyebrow="What we work by" id="values-title" title="Four rules for every yard." />
            <Spray className="mt-10 hidden h-48 w-48 lg:block" arcs={6} color="#2F5D3A" />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className={`rounded-[22px] p-7 ${i % 3 === 0 ? 'on-dark' : 'border-2 border-bay'}`}>
                <span className={`num text-[2.4rem] leading-none ${i % 3 === 0 ? 'text-dandelion' : 'text-clay'}`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-sans text-[1.2rem] font-bold">{v.title}</h3>
                <p className={`mt-2 ${i % 3 === 0 ? 'text-mist' : 'text-muted'}`}>{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand variant="bay" title="Want your lawn on the calendar?" text="A free look at the yard, then a quote laid out by season." />
    </>
  );
}
