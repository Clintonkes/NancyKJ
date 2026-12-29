import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { MonthStrip, ServiceGlyph } from '@/components/Illustrations';
import { CtaBand, PageHead, Reveal } from '@/components/ui';
import { services } from '@/data/services';

const panel = ['bg-meadow', 'bg-blush', 'bg-cream', 'bg-meadow', 'bg-blush', 'bg-cream'];

export default function Services() {
  return (
    <>
      <Seo
        title="Lawn Care Services"
        description="Mowing and trimming, spring and fall cleanups, core aeration and overseeding, shrub and hedge shaping, mulch and bed care, and dethatching and patch repair in Sandusky, Ohio."
      />
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Services"
        title="Every service, and the season it belongs to."
        intro="Six jobs that cover a lawn’s whole year. Book any one on its own, or let us put them all on one calendar."
        aside={
          <nav aria-label="Jump to a service" className="ticket rounded-[22px] bg-bay p-5 text-butter" style={{ '--notch': '12px' }}>
            <p className="eyebrow px-2 text-mist">Jump to</p>
            <ul className="mt-3 grid grid-cols-2 gap-1.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="flex min-h-[44px] items-center gap-2 rounded-[10px] px-2 text-[0.95rem] font-semibold hover:bg-bay-2 hover:text-dandelion">
                    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-dandelion" />
                    {s.short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div className="frame space-y-6 py-16 md:space-y-8 md:py-24">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal
              as="section"
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className={`ticket grid overflow-hidden rounded-[28px] ${panel[i]} lg:grid-cols-[1.1fr_0.9fr]`}
              style={{ '--notch': '18px' }}
            >
              <div className={`flex flex-col p-7 sm:p-10 lg:p-12 ${flip ? 'lg:order-2' : ''}`}>
                <div className="flex items-start justify-between gap-6">
                  <span className="num text-[1rem] text-clay">{String(i + 1).padStart(2, '0')} / 06</span>
                  <ServiceGlyph glyph={s.glyph} className="h-20 w-20 shrink-0 sm:h-24 sm:w-24" />
                </div>
                <h2 id={`${s.slug}-title`} className="mt-2 text-title">
                  {s.name}
                </h2>
                <p className="mt-4 max-w-xl text-[1.1rem]">{s.lede}</p>
                <ul className="drop-list mt-6 grid gap-2 text-muted">
                  {s.includes.slice(0, 3).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="mt-8 max-w-md">
                  <p className="text-[0.8rem] font-bold uppercase tracking-tag text-clay">{s.when}</p>
                  <MonthStrip service={s} className="mt-3" />
                </div>
                <div className="mt-8">
                  <Link to={`/services/${s.slug}`} className="btn-bay">
                    {s.name}: the details <ArrowRight className="arrow" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className={`relative min-h-[18rem] ${flip ? 'lg:order-1' : ''}`}>
                <Img {...s.photo} width={s.photo.w} height={s.photo.h} sizes="(min-width:1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full" />
              </div>
            </Reveal>
          );
        })}
      </div>

      <CtaBand variant="ticket" title="Want a few of these on one calendar?" text="The Season Keeper rhythm puts mowing and every seasonal job on one written plan." />
    </>
  );
}
