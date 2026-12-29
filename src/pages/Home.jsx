import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { AccordionItem } from '@/components/Accordion';
import { ServiceGlyph, SeasonWheel } from '@/components/Illustrations';
import { ArrowLink, CtaBand, Eyebrow, QuoteButtons, Reveal, SectionHead, Spray } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { faqGroups, gallery, photos, process } from '@/data/content';

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Which services are in season right now, read from each service's window. */
function useThisMonth() {
  return useMemo(() => {
    const d = new Date();
    const m = d.getMonth() + 1 + (d.getDate() - 1) / 31;
    const due = services.filter((s) => s.window.some(([a, b]) => m >= a && m < b));
    return { month: MONTH_NAMES[d.getMonth()], due };
  }, []);
}

function ThisMonth() {
  const { month, due } = useThisMonth();
  return (
    <div className="ticket relative mt-10 max-w-md rounded-[18px] bg-cream p-5 pl-6 shadow-[0_18px_40px_-28px_rgba(20,49,58,0.7)]" style={{ '--notch': '11px' }}>
      <p className="eyebrow text-clay">On the lawn in {month}</p>
      {due.length ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {due.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-meadow px-3.5 text-[0.95rem] font-bold hover:bg-bay hover:text-butter">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[0.98rem] text-muted">
          The grass is resting. It’s the month to plan the year ahead: spring cleanup spots fill up in March.
        </p>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="dots relative overflow-hidden">
      <div className="frame grid items-center gap-12 pb-20 pt-10 md:pt-14 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pb-28">
        <div className="relative z-10">
          <Eyebrow className="text-clay">
            Lawn care · {site.address.city}, Ohio
          </Eyebrow>
          <h1 id="hero-title" className="mt-5 text-poster">
            Lawn care that keeps time with the{' '}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">seasons.</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.32em] rounded-full bg-dandelion" />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.15rem] text-muted">
            NancyKJ mows, cleans up, aerates, shapes and mulches lawns across Sandusky. Every job goes in its proper window, from the first spring rake
            to the last leaf pass before snow.
          </p>
          <QuoteButtons className="mt-9" label="Plan my lawn year" />
          <ThisMonth />
        </div>

        {/* Stacked cards: three ticket-cut photos fanned like seed packets. */}
        <div className="relative mx-auto h-[22rem] w-full max-w-[34rem] xs:h-[28rem] sm:h-[36rem]">
          <Spray className="absolute -left-4 bottom-4 h-40 w-40 sm:h-56 sm:w-56" arcs={5} />
          <figure className="ticket-v absolute right-0 top-0 w-[58%] rotate-[7deg] overflow-hidden rounded-[22px] bg-cream p-2 shadow-xl animate-rise [animation-delay:240ms]" style={{ '--notch': '12px' }}>
            <Img {...photos.stripedBackyard} width={photos.stripedBackyard.w} height={photos.stripedBackyard.h} sizes="(min-width:1024px) 20vw, 50vw" priority className="aspect-[3/4] w-full rounded-[16px]" />
            <figcaption className="px-2 pb-1 pt-2.5 text-[0.82rem] font-bold uppercase tracking-tag text-clover">Summer · stripes</figcaption>
          </figure>
          <figure className="ticket-v absolute bottom-6 left-[8%] w-[50%] -rotate-[6deg] overflow-hidden rounded-[22px] bg-cream p-2 shadow-xl animate-rise [animation-delay:360ms]" style={{ '--notch': '12px' }}>
            <Img {...photos.leafBarrow} width={photos.leafBarrow.w} height={photos.leafBarrow.h} sizes="(min-width:1024px) 18vw, 45vw" priority className="aspect-[3/4] w-full rounded-[16px]" />
            <figcaption className="px-2 pb-1 pt-2.5 text-[0.82rem] font-bold uppercase tracking-tag text-clay">Fall · leaves off</figcaption>
          </figure>
          <figure className="ticket-v absolute left-[30%] top-[12%] w-[46%] overflow-hidden rounded-[22px] bg-bay p-2 shadow-2xl animate-rise [animation-delay:120ms]" style={{ '--notch': '12px' }}>
            <Img {...photos.pushMowerGold} width={photos.pushMowerGold.w} height={photos.pushMowerGold.h} sizes="(min-width:1024px) 18vw, 45vw" priority className="aspect-[3/4] w-full rounded-[16px]" />
            <figcaption className="px-2 pb-1 pt-2.5 text-[0.82rem] font-bold uppercase tracking-tag text-dandelion">Spring · first cut</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function ServicesBento() {
  const [lead, ...rest] = services;
  const tints = ['bg-meadow', 'bg-blush', 'bg-cream', 'bg-meadow', 'bg-blush'];
  return (
    <section aria-labelledby="services-title" className="py-20 md:py-28">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="What we do" id="services-title" title="Six jobs, each in its season." intro="Book one, or hand over the whole lawn year." />
          <ArrowLink to="/services" className="text-clover hover:text-bay">
            All services
          </ArrowLink>
        </div>

        <ul className="mt-12 grid auto-rows-[minmax(15rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal as="li" className="sm:col-span-2 lg:row-span-2">
            <Link to={`/services/${lead.slug}`} className="ticket on-dark group relative flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-[24px]" style={{ '--notch': '16px' }}>
              <Img {...lead.photo} width={lead.photo.w} height={lead.photo.h} sizes="(min-width:1024px) 42vw, 100vw" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bay via-bay/50 to-transparent" />
              <span className="relative p-7 sm:p-9">
                <span className="stamp bg-dandelion text-bay">{lead.when}</span>
                <span className="mt-4 block font-display text-[2.2rem] leading-tight">{lead.name}</span>
                <span className="mt-2 block max-w-md text-mist">{lead.lede}</span>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-dandelion">
                  How a mowing visit works <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </Reveal>
          {rest.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 70} className={i === 4 ? 'sm:col-span-2' : ''}>
              <Link
                to={`/services/${s.slug}`}
                className={`ticket group relative flex h-full flex-col rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-1 ${tints[i]} ${i === 4 ? 'sm:flex-row sm:items-center sm:gap-6' : ''}`}
                style={{ '--notch': '12px' }}
              >
                <ServiceGlyph glyph={s.glyph} className="h-24 w-24 shrink-0" />
                <span className="mt-auto block pt-4 sm:pt-0">
                  <span className="block text-[0.8rem] font-bold uppercase tracking-tag text-clay">{s.when.split(',')[0]}</span>
                  <span className="mt-1 block font-display text-[1.45rem] leading-tight">{s.name}</span>
                  {i === 4 && <span className="mt-2 block max-w-md text-muted">{s.lede}</span>}
                </span>
                <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
          <Reveal as="li" delay={300} className="sm:col-span-2 lg:col-span-2">
            <div className="on-dark rings-light flex h-full flex-col justify-between gap-6 rounded-[24px] p-7 sm:flex-row sm:items-end">
              <div>
                <p className="font-display text-[1.7rem] leading-tight">Not sure what the lawn needs?</p>
                <p className="mt-2 max-w-sm text-mist">Answer a few questions in the planner and we’ll sort it out on a free walk-through.</p>
              </div>
              <Link to="/quote" className="btn-primary shrink-0">
                Open the planner <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

function LawnYear() {
  return (
    <section aria-labelledby="year-title" className="relative overflow-hidden border-y-2 border-dashed border-line bg-cream py-20 md:py-28">
      <div className="frame">
        <SectionHead
          eyebrow="The lawn year"
          id="year-title"
          title="A lawn on Lake Erie runs on a calendar."
          intro="Clay soil, cool-season grass and lake-effect winters set the timing. This is when each job belongs. Point at a service to see its ring."
        />
        <Reveal className="mt-14">
          <SeasonWheel />
        </Reveal>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="py-20 md:py-28">
      <div className="frame">
        <SectionHead eyebrow="How it starts" id="process-title" title="From first call to a regular day on the route." align="center" />
        <ol className="ticket mt-14 grid overflow-hidden rounded-[26px] bg-bay text-butter md:grid-cols-4" style={{ '--notch': '18px' }}>
          {process.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 90} className="relative p-7 lg:p-9">
              {i > 0 && (
                <span aria-hidden="true" className="absolute inset-x-7 top-0 text-mist md:inset-x-auto md:inset-y-6 md:left-0 md:top-6">
                  <span className="perf block md:hidden" />
                  <span className="perf-y hidden md:block" />
                </span>
              )}
              <span className="num block text-[2.6rem] leading-none text-dandelion">{p.n}</span>
              <h3 className="mt-5 font-sans text-[1.2rem] font-bold">{p.title}</h3>
              <p className="mt-2 text-mist">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const picks = [gallery[1], gallery[2], gallery[5], gallery[7]];
  return (
    <section aria-labelledby="gallery-title" className="pb-20 md:pb-28">
      <div className="frame grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:items-center">
        <div>
          <SectionHead eyebrow="Gallery" id="gallery-title" title="What finished looks like." intro="Edges cut square, beds at the right depth, nothing left on the walk. The standard every visit is held to." />
          <ArrowLink to="/gallery" className="mt-8 text-clover hover:text-bay">
            Browse the gallery
          </ArrowLink>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {picks.map((g, i) => (
            <Reveal
              key={g.src}
              delay={i * 80}
              className={`ticket-v overflow-hidden rounded-[20px] ${i === 0 ? 'col-span-2 row-span-2 sm:col-span-2' : ''} ${i === 3 ? 'col-span-2 sm:col-span-3' : ''}`}
              style={{ '--notch': '10px' }}
            >
              <Img src={g.src} alt={g.alt} sizes="(min-width:1024px) 30vw, 50vw" className={`h-full w-full ${i === 0 ? 'aspect-[4/3] sm:aspect-auto' : i === 3 ? 'aspect-[16/7]' : 'aspect-square'}`} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqTeaser() {
  const items = faqGroups.flatMap((g) => g.items).filter((i) => i.teaser);
  return (
    <section aria-labelledby="faq-title" className="on-dark relative overflow-hidden py-20 md:py-28">
      <Spray className="pointer-events-none absolute -left-12 bottom-0 h-72 w-72 opacity-20" arcs={6} />
      <div className="frame relative grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
        <div>
          <SectionHead dark eyebrow="Questions" id="faq-title" title="Asked on nearly every walk-through." />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/faq" className="btn-primary">
              All questions <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn-ghost text-butter hover:bg-butter hover:text-bay">
              Ask your own
            </Link>
          </div>
        </div>
        <div className="grid gap-3">
          {items.map((it, i) => (
            <AccordionItem key={it.q} q={it.q} a={it.a} dark defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        description="NancyKJ LLC: lawn care in Sandusky, Ohio. Mowing and trimming, spring and fall cleanups, core aeration and overseeding, shrub shaping, mulch beds and lawn repair, each done in its season."
        type="website"
      />
      <Hero />
      <ServicesBento />
      <LawnYear />
      <Process />
      <GalleryTeaser />
      <FaqTeaser />
      <CtaBand
        title="Get the lawn on a calendar before spring does it for you."
        text="Tell us about the yard and we’ll take a free look, then send a quote laid out season by season."
      />
    </>
  );
}
