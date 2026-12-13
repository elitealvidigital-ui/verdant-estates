import { Link } from 'react-router-dom';
import { useUI } from '../context/UIContext';
import { brand } from '../data/siteConfig';

export function SectionTitle({ eyebrow, title, align = 'left', dark = false, className = '' }) {
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      {eyebrow ? (
        <p data-reveal className={`eyebrow flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${dark ? 'text-ivory/70' : 'text-taupe'}`}>
          <span className={`h-px w-8 ${dark ? 'bg-gold' : 'bg-taupe/70'}`} />
          {eyebrow}
        </p>
      ) : null}
      <h2 data-reveal className={`h2 mt-4 ${dark ? 'text-ivory' : 'text-emerald'}`}>
        {Array.isArray(title) ? (
          <>
            {title[0]}
            {title[1] ? (
              <>
                {' '}
                <br className="hidden sm:block" />
                <span className={dark ? 'text-gold' : 'italic'}>{title[1]}</span>
              </>
            ) : null}
          </>
        ) : (
          title
        )}
      </h2>
    </div>
  );
}

export function CtaBand({ title, text, primary = { label: 'Explore Residences', to: '/projects' } }) {
  const { open } = useUI();
  return (
    <section className="relative overflow-hidden bg-forest px-5 py-20 text-center sm:px-8 lg:py-28">
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-6 select-none text-center font-serif text-[22vw] uppercase leading-none tracking-[0.08em] text-white/[0.03]">
        {brand.short}
      </p>
      <h2 data-reveal className="h2 relative text-ivory">
        {title}
      </h2>
      {text ? (
        <p data-reveal className="relative mx-auto mt-5 max-w-[520px] text-[14px] text-ivory/75">
          {text}
        </p>
      ) : null}
      <div data-reveal className="relative mt-9 flex flex-wrap justify-center gap-3">
        <Link to={primary.to} className="pill-gold">
          {primary.label}
        </Link>
        <button type="button" onClick={() => open('callback')} className="pill-ghost-light">
          Request a Callback
        </button>
      </div>
    </section>
  );
}

export function Marquee({ items, className = '' }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y border-hair py-5 ${className}`} aria-hidden="true">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-12 whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-[28px] text-emerald/80 lg:text-[36px]">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
