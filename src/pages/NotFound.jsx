import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import Seo from '@/components/Seo';
import { DryPatch } from '@/components/Illustrations';
import { Eyebrow } from '@/components/ui';
import { site } from '@/config/site';

export default function NotFound() {
  const popular = [
    { label: 'Services', to: '/services' },
    { label: 'Lawn planner', to: '/quote' },
    { label: 'How pricing works', to: '/pricing' },
    { label: 'Lawn almanac', to: '/blog' },
  ];
  return (
    <>
      <Seo title="Page not found" description="This page doesn’t exist. Find NancyKJ lawn care services, pricing and the lawn planner from here." noindex />
      <section aria-labelledby="nf-title" className="rings overflow-hidden pb-20 pt-10 md:pt-16">
        <div className="frame grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow className="text-clay">Error 404</Eyebrow>
            <h1 id="nf-title" className="mt-4 text-poster">
              The sprinkler missed this spot.
            </h1>
            <p className="mt-6 max-w-lg text-[1.15rem] text-muted">
              The page you were after isn’t here. It may have moved, or the link had a typo. Everything else on the lawn is green.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="btn-bay">
                <Home aria-hidden="true" /> Back to home
              </Link>
              <a href={site.phoneHref} className="btn-ghost text-bay hover:bg-bay hover:text-butter">
                Call {site.phoneDisplay}
              </a>
            </div>
            <nav aria-label="Popular pages" className="mt-10">
              <p className="text-[0.85rem] font-bold uppercase tracking-tag text-muted">Or try</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {popular.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-meadow px-4 font-semibold hover:bg-bay hover:text-butter">
                      {p.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="relative">
            <span aria-hidden="true" className="pointer-events-none absolute -top-6 right-2 select-none font-display text-[clamp(6rem,18vw,13rem)] leading-none text-clay/15">
              404
            </span>
            <DryPatch className="relative w-full" />
          </div>
        </div>
      </section>
    </>
  );
}
