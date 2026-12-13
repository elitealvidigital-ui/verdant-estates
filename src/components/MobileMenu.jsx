import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icons';
import { brand, nav } from '../data/siteConfig';
import { useUI } from '../context/UIContext';
import { lockScroll } from '../lib/smooth';

export default function MobileMenu() {
  const { menuOpen, setMenuOpen, open } = useUI();
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState(null);

  useEffect(() => setMenuOpen(false), [pathname, setMenuOpen]);
  useEffect(() => {
    lockScroll(menuOpen);
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    if (menuOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, setMenuOpen]);

  return (
    <div
      id="mobile-menu"
      data-lenis-prevent
      aria-hidden={!menuOpen}
      className={`fixed inset-0 z-[55] overflow-y-auto bg-forest pt-[74px] transition-[opacity,visibility] duration-300 lg:hidden ${menuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
    >
      <nav aria-label="Mobile" className={`px-6 pb-10 pt-6 transition-transform duration-500 ease-out ${menuOpen ? 'translate-y-0' : '-translate-y-4'}`}>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {nav.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left font-serif text-[24px] text-ivory"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    <Icon name="chevDown" size={18} className={`text-gold transition-transform duration-300 ${expanded === item.label ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded === item.label ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <ul className="overflow-hidden">
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <NavLink to={c.to} tabIndex={menuOpen ? 0 : -1} className={({ isActive }) => `block py-2 pl-4 text-[14px] ${isActive ? 'text-gold' : 'text-ivory/80'}`}>
                            {c.label}
                          </NavLink>
                        </li>
                      ))}
                      <li className="h-3" />
                    </ul>
                  </div>
                </>
              ) : (
                <NavLink to={item.to} end={item.to === '/'} tabIndex={menuOpen ? 0 : -1} className={({ isActive }) => `block py-4 font-serif text-[24px] ${isActive ? 'text-gold' : 'text-ivory'}`}>
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3">
          <button type="button" className="pill-gold w-full" onClick={() => open('enquire')}>
            Enquire Now
          </button>
          <button type="button" className="pill-ghost-light w-full" onClick={() => open('callback')}>
            Request a Callback
          </button>
        </div>
        <div className="mt-10 space-y-1 text-[13px] text-ivory/70">
          <a href={brand.phoneHref} className="block hover:text-gold">{brand.phone}</a>
          <a href={`mailto:${brand.email}`} className="block hover:text-gold">{brand.email}</a>
          <p>{brand.hours}</p>
        </div>
        <Link to="/" className="mt-10 block font-serif text-[64px] uppercase leading-none tracking-[0.18em] text-white/[0.06]">
          {brand.wordmark}
        </Link>
      </nav>
    </div>
  );
}
