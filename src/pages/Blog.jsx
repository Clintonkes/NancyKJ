import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaBand, PageHead, Reveal } from '@/components/ui';
import { posts } from '@/data/posts';
import { formatDate } from '@/lib/date';

export default function Blog() {
  const [lead, ...rest] = posts;
  return (
    <>
      <Seo
        title="Lawn Almanac"
        description="Practical lawn care notes for Sandusky, Ohio yards from NancyKJ: getting the lawn ready for snow, how deep mulch should go, and what to do in each season."
      />
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Almanac' }]}
        eyebrow="The NancyKJ almanac"
        title="Lawn notes for Sandusky yards."
        intro="Plain-spoken how-tos for each season. Useful whether you hire us or do it yourself."
      />

      <section aria-label="Articles" className="pb-20 md:pb-28">
        <div className="frame grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal as="article" aria-labelledby={`${lead.slug}-t`} className="ticket on-dark group overflow-hidden rounded-[28px]" style={{ '--notch': '16px' }}>
            <Link to={`/blog/${lead.slug}`} className="flex h-full flex-col">
              <Img {...lead.photo} sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="flex flex-1 flex-col p-7 sm:p-9">
                <span className="flex flex-wrap items-center gap-3 text-[0.92rem] text-mist">
                  <span className="stamp bg-dandelion text-bay">{lead.topic}</span>
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" /> {lead.readMinutes} min
                  </span>
                </span>
                <h2 id={`${lead.slug}-t`} className="mt-5 text-title group-hover:text-dandelion">
                  {lead.title}
                </h2>
                <p className="mt-4 max-w-xl text-mist">{lead.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 font-bold text-dandelion">
                  Read the article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </Reveal>

          <div className="grid gap-6">
            {rest.map((p, i) => (
              <Reveal as="article" key={p.slug} delay={100 + i * 80} aria-labelledby={`${p.slug}-t`} className="ticket group overflow-hidden rounded-[28px] bg-cream" style={{ '--notch': '14px' }}>
                <Link to={`/blog/${p.slug}`} className="flex h-full flex-col">
                  <Img {...p.photo} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  <span className="flex flex-1 flex-col p-7">
                    <span className="flex flex-wrap items-center gap-3 text-[0.92rem] text-muted">
                      <span className="stamp bg-blush text-clay">{p.topic}</span>
                      <time dateTime={p.date}>{formatDate(p.date)}</time>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4" aria-hidden="true" /> {p.readMinutes} min
                      </span>
                    </span>
                    <h2 id={`${p.slug}-t`} className="mt-4 font-display text-[1.6rem] leading-tight group-hover:text-clover">
                      {p.title}
                    </h2>
                    <p className="mt-3 text-muted">{p.excerpt}</p>
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={260} className="rounded-[28px] border-2 border-dashed border-bay/40 p-7">
              <p className="eyebrow text-clay">Quick notes by season</p>
              <ul className="drop-list mt-4 space-y-2.5 text-muted">
                <li>
                  <strong className="text-bay">Spring:</strong> make the first cut when the grass reaches about four inches, with a freshly sharpened blade.
                </li>
                <li>
                  <strong className="text-bay">Summer:</strong> water deeply once or twice a week in the early morning, about an inch in total including rain.
                </li>
                <li>
                  <strong className="text-bay">Late summer:</strong> book aeration and overseeding by mid-August; the window closes when the soil cools.
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand variant="ticket" title="Rather have it done than read about it?" text="Tell us about the yard and we’ll take a free look." />
    </>
  );
}
