import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import Logo from './Logo';
import { Spray } from './ui';

export default function Footer() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  const a = site.address;
  return (
    <footer className="on-dark relative overflow-hidden pb-24 md:pb-10" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <Spray className="pointer-events-none absolute -bottom-24 -right-24 h-[26rem] w-[26rem] -scale-x-100 opacity-[0.07]" color="#FBF5E4" arcs={7} />

      {/* Contact stub: a torn-off ticket with the three ways to reach NancyKJ. */}
      <div className="frame relative pt-16">
        <address className="ticket grid overflow-hidden rounded-[22px] bg-butter not-italic text-bay md:grid-cols-3" style={{ '--notch': '16px' }}>
          <a href={site.phoneHref} className="group flex items-center gap-4 border-b border-dashed border-line p-6 md:border-b-0 md:border-r md:p-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-dandelion">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[0.78rem] font-bold uppercase tracking-tag text-clay">Call or text</span>
              <span className="font-display text-[1.35rem] group-hover:text-clover">{site.phoneDisplay}</span>
            </span>
          </a>
          <a href={site.emailHref} className="group flex items-center gap-4 border-b border-dashed border-line p-6 md:border-b-0 md:border-r md:p-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-meadow">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.78rem] font-bold uppercase tracking-tag text-clay">Email</span>
              <span className="block break-all font-semibold group-hover:text-clover">{site.email}</span>
            </span>
          </a>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 p-6 md:p-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blush">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[0.78rem] font-bold uppercase tracking-tag text-clay">Based at</span>
              <span className="font-semibold group-hover:text-clover">
                {a.street}, {a.city}, {a.region} {a.postal}
              </span>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </span>
          </a>
        </address>
      </div>

      <div className="frame relative grid gap-12 pt-16 lg:grid-cols-[1.15fr_2fr]">
        <div>
          <Link to="/" aria-label={`${site.name}, home`} className="inline-block">
            <Logo tone="light" />
          </Link>
          <p className="mt-6 max-w-sm text-mist">{site.promise}</p>
          <Link to="/quote" className="btn-primary mt-8">
            Plan my lawn <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {site.footerNav.map((col) => (
            <nav key={col.heading} aria-label={`Footer: ${col.heading}`}>
              <h3 className="eyebrow text-mist">{col.heading}</h3>
              <ul className="mt-5 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="inline-flex min-h-[40px] items-center text-butter hover:text-dandelion">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="eyebrow text-mist">Hours</h3>
            <p className="mt-5 flex items-center gap-2 text-[0.92rem] font-bold">
              <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-dandelion' : 'bg-mist/60'}`} aria-hidden="true" />
              {open ? 'Open now' : 'Closed right now'}
            </p>
            <dl className="mt-3 space-y-2 text-[0.95rem]">
              {site.hours.map((h) => (
                <div key={h.label}>
                  <dt className="text-mist">{h.short}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="frame relative mt-14">
        <div className="text-mist" aria-hidden="true">
          <div className="perf" />
        </div>
        <div className="mt-6 flex flex-col justify-between gap-2 text-[0.88rem] text-mist sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Lawn care in {a.city}, Ohio.
          </p>
          <p>Mowing · Cleanups · Aeration · Shrubs · Beds · Lawn repair</p>
        </div>
      </div>
    </footer>
  );
}
