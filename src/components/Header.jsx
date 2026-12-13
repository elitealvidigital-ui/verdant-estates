import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icons';
import MobileMenu from './MobileMenu';
import { nav } from '../data/siteConfig';
import { useUI } from '../context/UIContext';

function NavItem({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(0);
  const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to) || (item.children || []).some((c) => pathname.startsWith(c.to));
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = window.setTimeout(() => setOpen(false), 90);
  };
  useEffect(() => setOpen(false), [pathname]);

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.to} end={item.to === '/'} className={`relative block px-1 py-2 text-[12.5px] font-medium tracking-[0.02em] transition-colors duration-200 hover:text-gold ${active ? 'text-gold' : 'text-white'}`}>
          {item.label}
        </NavLink>
      </li>
    );
  }
  return (
    <li className="relative" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hide()}>
      <Link
        to={item.to}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-1 px-1 py-2 text-[12.5px] font-medium tracking-[0.02em] transition-colors duration-200 ${open || active ? 'text-gold' : 'text-white'}`}
      >
        {item.label}
        <Icon name="chevDown" size={11} strokeWidth={1.8} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </Link>
      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition-all duration-[180ms] ease-out ${open ? 'pointer-events-auto visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-1 opacity-0'}`}
      >
        <ul className="min-w-[200px] rounded-[4px] bg-[#0A261B] px-[18px] py-[14px] shadow-panel ring-1 ring-white/5">
          {item.children.map((c) => (
            <li key={c.to}>
              <NavLink
                to={c.to}
                className={({ isActive }) => `block whitespace-nowrap py-[7px] text-[12.5px] transition-colors duration-150 hover:text-gold ${isActive ? 'text-gold' : 'text-white/90'}`}
              >
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header({ solid }) {
  const { pathname } = useLocation();
  const { open, menuOpen, setMenuOpen } = useUI();
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-[background-color,box-shadow,backdrop-filter] duration-300 ease-out ${solid || menuOpen ? 'bg-forest shadow-[0_1px_0_rgba(255,255,255,0.06)]' : 'bg-transparent'}`}
      >
        <div className="mx-auto flex h-[74px] max-w-wide items-center justify-between px-5 sm:px-8 lg:px-10">
          <Logo onClick={() => setMenuOpen(false)} />
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {nav.map((item) => (
                <NavItem key={item.label} item={item} pathname={pathname} />
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => open('enquire')} className="pill-ghost-light hidden !h-[38px] !px-6 sm:inline-flex">
              Enquire Now
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center text-white lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu />
    </>
  );
}
