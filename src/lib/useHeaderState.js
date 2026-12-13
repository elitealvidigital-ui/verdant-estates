import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Header is transparent until the element #header-sentinel scrolls under it.
 * Pages without a sentinel switch to solid after 40px.
 */
export default function useHeaderState(headerH = 74) {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const s = document.getElementById('header-sentinel');
      const next = s ? s.getBoundingClientRect().top <= headerH : window.scrollY > 40;
      setSolid((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    const t = setTimeout(check, 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname, headerH]);
  return solid;
}
