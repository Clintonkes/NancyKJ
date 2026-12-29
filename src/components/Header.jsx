import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

/** Thin dismissible strip above the navigation. */
export function AnnouncementBar() {
  const { announcement: a } = site;
  const [hidden, setHidden] = useStoredState(`nkj-announce-${a.id}`, false);
  if (hidden) return null;
  return (
    <div className="on-dark relative z-[51] !bg-clover text-[0.92rem]">
      <div className="frame flex min-h-[44px] items-center justify-center gap-3 py-2 pr-12 text-center">
        <span aria-hidden="true" className="eyebrow hidden !gap-0 sm:inline-flex" />
        <p>
          {a.text}{' '}
          <Link to={a.href} className="whitespace-nowrap font-bold text-dandelion underline decoration-2 underline-offset-4 hover:text-butter">
            {a.linkLabel}
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setHidden(true)}
          className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-butter/80 hover:bg-bay/30 hover:text-butter sm:right-4"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function DesktopLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[0.98rem] font-semibold transition-colors ${
          isActive ? 'bg-bay text-butter' : 'text-bay hover:bg-meadow'
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useScrollLock(open);
  useFocusTrap(panelRef, open, () => setOpen(false));

  const left = site.nav.slice(0, 4);
  const right = site.nav.slice(4);

  return (
    <>
      <a href="#main" className="btn-bay sr-only z-[80] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 bg-butter/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_14px_30px_-22px_rgba(20,49,58,0.6)]' : ''
        }`}
      >
        <div className={`frame grid grid-cols-[1fr_auto] items-center gap-4 transition-[padding] duration-300 xl:grid-cols-[1fr_auto_1fr] ${scrolled ? 'py-2' : 'py-3.5'}`}>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {left.map((n) => (
                <li key={n.href}>
                  <DesktopLink to={n.href}>{n.label}</DesktopLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link to="/" className="justify-self-start py-1 xl:justify-self-center" aria-label={`${site.name}, home`}>
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-2">
            <nav aria-label="More" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {right.map((n) => (
                  <li key={n.href}>
                    <DesktopLink to={n.href}>{n.label}</DesktopLink>
                  </li>
                ))}
              </ul>
            </nav>
            <a href={site.phoneHref} className="hidden h-11 w-11 place-items-center rounded-full bg-meadow text-bay hover:bg-bay hover:text-butter md:grid xl:hidden" aria-label={`Call ${site.phoneDisplay}`}>
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <Link to="/quote" className="btn-primary hidden !min-h-[46px] !px-5 sm:inline-flex xl:ml-2">
              Get a quote <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="btn-bay !min-h-[46px] !px-4 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu aria-hidden="true" /> <span className="sr-only xs:not-sr-only">Menu</span>
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="frame text-bay">
          <div className={`perf transition-opacity ${scrolled ? 'opacity-0' : ''}`} />
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="on-dark rings-light fixed inset-0 z-[70] flex animate-fade flex-col overflow-y-auto"
        >
          <div className="frame flex items-center justify-between py-4">
            <Link to="/" aria-label={`${site.name}, home`}>
              <Logo tone="light" />
            </Link>
            <button type="button" data-autofocus onClick={() => setOpen(false)} className="btn-cream !min-h-[46px] !px-4" aria-label="Close menu">
              <X aria-hidden="true" /> Close
            </button>
          </div>
          <nav aria-label="Mobile" className="frame mt-4 flex-1">
            <ul className="grid gap-2 xs:grid-cols-2">
              {[{ label: 'Home', href: '/' }, ...site.nav].map((n, i) => (
                <li key={n.href} className="animate-rise" style={{ animationDelay: `${i * 35}ms` }}>
                  <NavLink
                    to={n.href}
                    end={n.href === '/'}
                    className={({ isActive }) =>
                      `ticket flex min-h-[64px] items-center justify-between rounded-[12px] px-5 font-display text-[1.6rem] leading-none ${
                        isActive ? 'bg-dandelion text-bay' : 'bg-bay-2 text-butter hover:bg-line-dark'
                      }`
                    }
                  >
                    {n.label}
                    <span className="num text-[0.85rem] opacity-70">{String(i + 1).padStart(2, '0')}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="frame grid gap-3 py-8 sm:grid-cols-2">
            <Link to="/quote" className="btn-primary w-full">
              Plan my lawn <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn-cream w-full">
              <Phone aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="flex min-h-[48px] items-center gap-2 break-all text-mist hover:text-butter sm:col-span-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
