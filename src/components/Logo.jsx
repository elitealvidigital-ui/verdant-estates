import { Link } from 'react-router-dom';
import { brand } from '../data/siteConfig';

/* Original geometric spire emblem: a central faceted spire flanked by two
   stepped wings and a leaf-cut base line. */
export function Emblem({ className = '', color = '#E2A724' }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden="true">
      <g fill={color}>
        <path d="M20 0 23.2 15 23.2 50 16.8 50 16.8 15Z" />
        <path d="M20 0 20 50 16.8 50 16.8 15Z" opacity=".72" />
        <path d="M14.6 22 14.6 50 9.4 50 9.4 30Z" opacity=".9" />
        <path d="M25.4 22 25.4 50 30.6 50 30.6 30Z" opacity=".9" />
        <path d="M7.4 36 7.4 50 3.4 50 3.4 40Z" opacity=".75" />
        <path d="M32.6 36 32.6 50 36.6 50 36.6 40Z" opacity=".75" />
        <path d="M1 52.4h38v1.6H1z" />
      </g>
    </svg>
  );
}

export default function Logo({ to = '/', compact = false, className = '', onClick }) {
  return (
    <Link to={to} onClick={onClick} className={`group inline-flex flex-col items-center gap-1 ${className}`} aria-label={`${brand.name} — home`}>
      <Emblem className={compact ? 'h-6 w-auto' : 'h-7 w-auto lg:h-8'} />
      <span className="font-serif text-[13px] uppercase leading-none tracking-wide2 text-gold lg:text-[14px]">{brand.wordmark}</span>
    </Link>
  );
}
