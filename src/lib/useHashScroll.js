import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getLenis } from './smooth';

export default function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      const el = document.querySelector(hash);
      if (!el) return;
      const l = getLenis();
      if (l) l.scrollTo(el, { offset: -90, duration: 1.2 });
      else el.scrollIntoView({ behavior: 'smooth' });
    }, 450);
    return () => clearTimeout(t);
  }, [hash, pathname]);
}
