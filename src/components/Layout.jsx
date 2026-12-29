import { Outlet, useLocation } from 'react-router-dom';
import Header, { AnnouncementBar } from './Header';
import Footer from './Footer';
import { BackToTop, CookieBanner, MobileCallButton, ScrollManager } from './Chrome';
import { LocalBusinessSchema } from './Seo';

/** Announcement strip, sticky header, the page, then the footer. */
export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <LocalBusinessSchema />
      <ScrollManager />
      <AnnouncementBar />
      <Header />
      {/* Keyed on the path so each route plays the page transition: a spray of rings blooms from the corner, then the page rises in. */}
      <main id="main" tabIndex={-1} key={pathname} className="relative flex-1 outline-none">
        <div aria-hidden="true" className="spray-burst pointer-events-none fixed left-0 top-0 z-[60] h-[70vmax] w-[70vmax] animate-spray" />
        <div className="animate-rise">
          <Outlet />
        </div>
      </main>
      <Footer />
      <MobileCallButton />
      <BackToTop />
      <CookieBanner />
    </div>
  );
}
