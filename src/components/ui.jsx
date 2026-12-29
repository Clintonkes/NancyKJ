import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useReveal } from '@/lib/hooks';

/** Fades and lifts its children in once scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useReveal();
  const merged = delay || style ? { ...(delay ? { '--d': `${delay}ms` } : {}), ...style } : undefined;
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={merged} {...rest}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/**
 * The spray motif, drawn large. Dots fan out along `arcs` concentric arcs from
 * the bottom-left corner, as a sprinkler throws water.
 */
export function Spray({ className = 'h-40 w-40', color = '#F3B61F', arcs = 5, source = true }) {
  const dots = [];
  for (let a = 1; a <= arcs; a++) {
    const r = (a / arcs) * 92;
    const n = 2 + a;
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * (Math.PI / 2);
      dots.push([4 + r * Math.cos(t), 96 - r * Math.sin(t), Math.max(1.6, 4.2 - a * 0.45)]);
    }
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      {source && <circle cx="4" cy="96" r="5" fill={color} />}
      {dots.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx.toFixed(2)} cy={cy.toFixed(2)} r={r} fill={color} />
      ))}
    </svg>
  );
}

/** A section heading with an eyebrow, a large title and optional intro. */
export function SectionHead({ eyebrow, title, intro, id, align = 'left', className = '', titleClass = 'text-title', dark = false }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <Eyebrow className={dark ? 'text-mist' : 'text-clay'}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`mt-4 ${titleClass}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 max-w-2xl text-[1.12rem] ${dark ? 'text-mist' : 'text-muted'} ${align === 'center' ? 'mx-auto' : ''}`}>{intro}</p>}
    </div>
  );
}

/** Primary call to action pair used across pages. */
export function QuoteButtons({ dark = false, className = '', label = 'Plan my lawn' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Link to="/quote" className="btn-primary">
        {label} <ArrowRight className="arrow" aria-hidden="true" />
      </Link>
      <a href={site.phoneHref} className={`btn-ghost ${dark ? 'text-butter hover:bg-butter hover:text-bay' : 'text-bay hover:bg-bay hover:text-butter'}`}>
        <Phone aria-hidden="true" /> {site.phoneDisplay}
      </a>
    </div>
  );
}

/** Text link with an arrow. */
export function ArrowLink({ to, children, className = '', external = false }) {
  const cls = `group inline-flex items-center gap-1.5 font-bold underline decoration-2 underline-offset-[6px] transition-colors ${className}`;
  if (external) {
    return (
      <a href={to} className={cls} target="_blank" rel="noreferrer">
        {children} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

/** Breadcrumb trail for inner pages. */
export function Crumbs({ items, dark = false }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-x-2 text-[0.9rem] ${dark ? 'text-mist' : 'text-muted'}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">·</span>}
            {it.to ? (
              <Link to={it.to} className={`underline-offset-4 hover:underline ${dark ? 'hover:text-butter' : 'hover:text-bay'}`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={`font-semibold ${dark ? 'text-butter' : 'text-bay'}`}>
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inner-page header. Each page passes its own `aside` so the band changes
 * from page to page (a photo, a stat-free note, a small illustration).
 */
export function PageHead({ crumbs, eyebrow, title, intro, aside, tone = 'light', id = 'page-title' }) {
  const dark = tone === 'dark';
  return (
    <header className={`${dark ? 'on-dark rings-light' : 'rings'} relative overflow-hidden pb-16 pt-12 md:pb-20 md:pt-16`}>
      <div className={`frame relative grid items-end gap-10 ${aside ? 'lg:grid-cols-[1.35fr_1fr]' : ''}`}>
        <div>
          {crumbs && <Crumbs items={crumbs} dark={dark} />}
          {eyebrow && <Eyebrow className={`mt-8 ${dark ? 'text-mist' : 'text-clay'}`}>{eyebrow}</Eyebrow>}
          <h1 id={id} className="mt-4 text-poster">
            {title}
          </h1>
          {intro && <p className={`mt-6 max-w-2xl text-[1.15rem] ${dark ? 'text-mist' : 'text-muted'}`}>{intro}</p>}
        </div>
        {aside && <div className="animate-rise [animation-delay:120ms]">{aside}</div>}
      </div>
    </header>
  );
}

/** Closing call-to-action. Variant picks one of three compositions so pages don't repeat. */
export function CtaBand({ title = 'Put your lawn on a proper calendar.', text, variant = 'dandelion' }) {
  if (variant === 'bay') {
    return (
      <section aria-labelledby="cta-title" className="on-dark relative overflow-hidden py-20 md:py-24">
        <Spray className="pointer-events-none absolute -bottom-10 -left-10 h-80 w-80 opacity-30" arcs={6} />
        <div className="frame relative grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 id="cta-title" className="text-headline">
              {title}
            </h2>
            {text && <p className="mt-5 max-w-xl text-[1.1rem] text-mist">{text}</p>}
          </Reveal>
          <Reveal delay={120} className="md:justify-self-end">
            <QuoteButtons dark />
          </Reveal>
        </div>
      </section>
    );
  }
  if (variant === 'ticket') {
    return (
      <section aria-labelledby="cta-title" className="py-16 md:py-24">
        <div className="frame">
          <Reveal className="ticket on-dark relative grid overflow-hidden rounded-[28px] md:grid-cols-[1fr_auto_auto]" style={{ '--notch': '22px' }}>
            <div className="p-8 sm:p-12">
              <h2 id="cta-title" className="text-title">
                {title}
              </h2>
              {text && <p className="mt-4 max-w-xl text-mist">{text}</p>}
            </div>
            <div className="hidden py-8 text-mist md:block">
              <div className="perf-y" />
            </div>
            <div className="flex flex-col justify-center gap-3 border-t border-dashed border-line-dark p-8 sm:p-12 md:border-0">
              <Link to="/quote" className="btn-primary">
                Plan my lawn <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
              <a href={site.phoneHref} className="btn-ghost text-butter hover:bg-butter hover:text-bay">
                <Phone aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-dandelion py-20 text-bay md:py-24">
      <Spray className="pointer-events-none absolute -right-6 -top-6 h-80 w-80 rotate-90 opacity-50" color="#FBF5E4" arcs={6} />
      <div className="frame relative">
        <Reveal className="max-w-4xl">
          <h2 id="cta-title" className="text-headline">
            {title}
          </h2>
          {text && <p className="mt-5 max-w-2xl text-[1.12rem]">{text}</p>}
        </Reveal>
        <Reveal delay={120} className="mt-9 flex flex-wrap items-center gap-3">
          <Link to="/quote" className="btn-bay">
            Start my lawn plan <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <a href={site.phoneHref} className="btn-ghost text-bay hover:bg-bay hover:text-dandelion">
            <Phone aria-hidden="true" /> Call {site.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
