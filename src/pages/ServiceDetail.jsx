import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lightbulb, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import NotFound from './NotFound';
import { MonthStrip, ServiceGlyph } from '@/components/Illustrations';
import { CtaBand, Crumbs, Eyebrow, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { serviceBySlug, services } from '@/data/services';
import { absoluteUrl } from '@/lib/paths';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  const idx = services.indexOf(s);
  const next = services[(idx + 1) % services.length];
  const others = services.filter((o) => o.slug !== s.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.summary,
    areaServed: { '@type': 'City', name: `${site.address.city}, ${site.address.region}` },
    provider: { '@type': 'LocalBusiness', name: site.name, telephone: site.phone, '@id': `${absoluteUrl('/')}#business` },
    url: absoluteUrl(`/services/${s.slug}`),
  };

  return (
    <>
      <Seo title={`${s.name} in Sandusky, OH`} description={`${s.lede} ${s.when}.`} image={`${s.photo.src}?auto=compress&cs=tinysrgb&w=1200`} jsonLd={jsonLd} />

      {/* Header: text on butter, photo in a tall ticket, season strip across the bottom */}
      <header className="relative overflow-hidden pb-14 pt-10 md:pt-14">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: s.name }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <ServiceGlyph glyph={s.glyph} className="h-24 w-24" />
              <h1 className="mt-4 text-poster">{s.name}</h1>
              <p className="mt-6 max-w-2xl text-[1.15rem] text-muted">{s.lede}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={`/quote?service=${s.slug}`} className="btn-primary">
                  Add to my lawn plan <ArrowRight className="arrow" aria-hidden="true" />
                </Link>
                <a href={site.phoneHref} className="btn-ghost text-bay hover:bg-bay hover:text-butter">
                  <Phone aria-hidden="true" /> {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="ticket-v overflow-hidden rounded-[26px] bg-bay p-2.5" style={{ '--notch': '14px' }}>
              <Img {...s.photo} width={s.photo.w} height={s.photo.h} priority sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/3] w-full rounded-[20px]" />
            </div>
          </div>
          <div className="ticket mt-10 grid gap-6 rounded-[20px] bg-cream p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-7" style={{ '--notch': '11px' }}>
            <div>
              <Eyebrow className="text-clay">In season</Eyebrow>
              <p className="mt-2 font-display text-[1.3rem] leading-snug">{s.when}</p>
            </div>
            <MonthStrip service={s} />
          </div>
        </div>
      </header>

      {/* Summary + what's included */}
      <section aria-labelledby="included-title" className="py-16 md:py-24">
        <div className="frame grid gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <Eyebrow className="text-clay">Why it matters</Eyebrow>
            <p className="mt-5 font-display text-[1.6rem] leading-snug sm:text-[1.9rem]">{s.summary}</p>
          </Reveal>
          <Reveal delay={100} className="on-dark rounded-[26px] p-7 sm:p-10">
            <h2 id="included-title" className="font-display text-[1.7rem]">
              What’s included
            </h2>
            <ul className="drop-list mt-6 space-y-3 text-[1.03rem]">
              {s.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Steps as a ticket strip */}
      <section aria-labelledby="steps-title" className="border-y-2 border-dashed border-line bg-cream py-16 md:py-24">
        <div className="frame">
          <h2 id="steps-title" className="text-title">
            How the visit goes
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {s.steps.map((st, i) => (
              <Reveal as="li" key={st.t} delay={i * 90} className="ticket relative rounded-[22px] bg-butter p-7" style={{ '--notch': '12px' }}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-dandelion font-display text-[1.2rem]">{i + 1}</span>
                <h3 className="mt-5 font-sans text-[1.15rem] font-bold">{st.t}</h3>
                <p className="mt-2 text-muted">{st.d}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-8 flex max-w-3xl gap-4 rounded-[18px] border-2 border-clover bg-meadow p-5 sm:p-6">
            <Lightbulb className="mt-0.5 h-6 w-6 shrink-0 text-clover" aria-hidden="true" />
            <p>
              <strong className="font-bold">Good to know: </strong>
              {s.note}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="others-title" className="py-16 md:py-24">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="others-title" className="text-title">
              Pairs well with
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link to="/services" className="btn-ghost text-bay hover:bg-bay hover:text-butter">
                <ArrowLeft aria-hidden="true" /> All services
              </Link>
              <Link to={`/services/${next.slug}`} className="btn-bay">
                Next: {next.short} <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ul className="no-scrollbar mt-10 flex snap-x gap-4 overflow-x-auto pb-2">
            {others.map((o) => (
              <li key={o.slug} className="w-[15rem] shrink-0 snap-start">
                <Link to={`/services/${o.slug}`} className="ticket group flex h-full flex-col rounded-[20px] bg-cream p-5 hover:bg-meadow" style={{ '--notch': '10px' }}>
                  <ServiceGlyph glyph={o.glyph} className="h-16 w-16" />
                  <span className="mt-4 font-display text-[1.2rem] leading-tight">{o.name}</span>
                  <span className="mt-1 text-[0.92rem] text-muted">{o.when.split(',')[0]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Book ${s.name.toLowerCase()} in its window.`} text="Tell us about the yard and we’ll take a free look, then confirm timing and a written quote." />
    </>
  );
}
