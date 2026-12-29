import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaBand, Eyebrow, PageHead, Reveal, SectionHead } from '@/components/ui';
import { planRows, plans, priceFactors } from '@/data/content';

function Cell({ v, featured }) {
  if (v === true)
    return (
      <span className={`mx-auto grid h-8 w-8 place-items-center rounded-full ${featured ? 'bg-dandelion text-bay' : 'bg-meadow text-clover'}`}>
        <Check className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className="mx-auto grid h-8 w-8 place-items-center text-muted/60">
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className={`text-[0.93rem] font-semibold ${featured ? 'text-butter' : ''}`}>{v}</span>;
}

export default function Pricing() {
  return (
    <>
      <Seo
        title="How Pricing Works"
        description="How NancyKJ prices lawn care in Sandusky, Ohio: a free look at the yard, a written quote by season, and a comparison of mowing route, Season Keeper and single visits."
      />
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]}
        eyebrow="How pricing works"
        title="Priced for your yard, not an average one."
        intro="Two lawns the same size can take very different time. So every price starts with a free look at the yard and ends with a written quote, set out season by season."
        aside={
          <div className="ticket rounded-[22px] bg-cream p-6 shadow-[0_20px_40px_-30px_rgba(20,49,58,0.8)]" style={{ '--notch': '12px' }}>
            <p className="eyebrow text-clay">Every quote</p>
            <ul className="drop-list mt-4 space-y-2.5">
              <li>Starts with a free walk-through</li>
              <li>Comes in writing before any work</li>
              <li>Lists each job with its season</li>
              <li>Changes only if you change what’s asked</li>
            </ul>
          </div>
        }
      />

      {/* Comparison */}
      <section aria-labelledby="compare-title" className="py-16 md:py-24">
        <div className="frame">
          <SectionHead eyebrow="Three rhythms" id="compare-title" title="Pick how involved you want us to be." intro="All three come with the same free look and written quote. The difference is how much of the lawn year is covered." />

          <Reveal className="relative mt-12 overflow-x-auto rounded-[26px] border-2 border-bay bg-cream">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <caption className="sr-only">What each service rhythm includes</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[38%] p-6 align-bottom">
                    <span className="eyebrow text-clay">Included</span>
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={`p-6 align-bottom ${p.featured ? 'on-dark' : ''}`}>
                      {p.featured && <span className="stamp mb-3 bg-dandelion text-bay">Most of the work</span>}
                      <span className="block font-display text-[1.45rem] font-normal leading-tight">{p.name}</span>
                      <span className={`mt-1.5 block text-[0.92rem] font-normal ${p.featured ? 'text-mist' : 'text-muted'}`}>{p.tagline}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {planRows.map((r) => (
                  <tr key={r.label} className="border-t border-dashed border-line">
                    <th scope="row" className="px-6 py-4 font-semibold">
                      {r.label}
                    </th>
                    {plans.map((p) => (
                      <td key={p.id} className={`px-6 py-4 text-center ${p.featured ? 'bg-bay' : ''}`}>
                        <Cell v={r[p.id]} featured={p.featured} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t-2 border-bay">
                  <th scope="row" className="px-6 py-5 font-semibold">
                    Visit rhythm
                  </th>
                  {plans.map((p) => (
                    <td key={p.id} className={`px-6 py-5 text-center text-[0.93rem] ${p.featured ? 'bg-bay text-butter' : 'text-muted'}`}>
                      {p.rhythm}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Reveal>
          <p className="mt-4 text-[0.95rem] text-muted">Scroll the table sideways on a small screen.</p>
        </div>
      </section>

      {/* Price factors */}
      <section aria-labelledby="factors-title" className="on-dark rings-light py-16 md:py-24">
        <div className="frame">
          <SectionHead dark eyebrow="What moves the number" id="factors-title" title="Six things we look at on the walk-through." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {priceFactors.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 60} className="ticket rounded-[20px] bg-bay-2 p-6" style={{ '--notch': '10px' }}>
                <span className="num text-[1.1rem] text-dandelion">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-sans text-[1.15rem] font-bold">{f.title}</h3>
                <p className="mt-2 text-mist">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Quote journey */}
      <section aria-labelledby="journey-title" className="py-16 md:py-24">
        <div className="frame grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow className="text-clay">Getting a number</Eyebrow>
            <h2 id="journey-title" className="mt-4 text-title">
              From question to written quote.
            </h2>
            <Link to="/quote" className="btn-primary mt-8">
              Start the lawn planner <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </div>
          <ol className="relative space-y-8 border-l-2 border-dashed border-bay/30 pl-8">
            {[
              ['Tell us the basics', 'The planner asks about size, condition and the jobs you’re after. Takes about three minutes.'],
              ['We look at the lawn', 'A free walk-through, with you or without. We measure, note obstacles and check the grass and soil.'],
              ['You get it in writing', 'A quote that lists each job, when it happens and what it costs. Nothing starts until you say so.'],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 90} className="relative">
                <span aria-hidden="true" className="absolute -left-[2.85rem] top-0 grid h-9 w-9 place-items-center rounded-full border-2 border-bay bg-dandelion font-display">
                  {i + 1}
                </span>
                <h3 className="font-sans text-[1.2rem] font-bold">{t}</h3>
                <p className="mt-1.5 text-muted">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand variant="ticket" title="Get your number." text="Free look, written quote, no obligation." />
    </>
  );
}
