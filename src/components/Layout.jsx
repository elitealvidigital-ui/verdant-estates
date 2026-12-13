import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import StickyRail from './StickyRail';
import EnquireModal from './EnquireModal';
import CallbackModal from './CallbackModal';
import useHeaderState from '../lib/useHeaderState';
import useReveal from '../lib/useReveal';
import { initSmoothScroll, scrollToTop, ScrollTrigger } from '../lib/smooth';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const solid = useHeaderState(74);
  const isHome = pathname === '/';

  useEffect(() => {
    initSmoothScroll();
  }, []);

  useLayoutEffect(() => {
    if (!hash) scrollToTop(true);
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  useReveal();

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-deep">
        Skip to content
      </a>
      <Header solid={solid} />
      <StickyRail visible={solid || !isHome} />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <EnquireModal />
      <CallbackModal />
    </>
  );
}
