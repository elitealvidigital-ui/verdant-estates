import { useLayoutEffect, useRef } from 'react';
import Img from './Img';
import { Link } from 'react-router-dom';
import { gsap } from '../lib/smooth';

/**
 * Inner-page hero: dark full-bleed photo that fades in, breadcrumb, optional
 * gold badge, two-line H1 (second line gold) and up to two pill actions.
 */
export default function PageHero({ image, crumbs = [], badge, title, text, actions, eyebrow, tall = false, align = 'bottom' }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(q('[data-hero-img]'), { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 1.4, delay: 0.35, ease: 'power2.out' });
      gsap.fromTo(q('[data-hero-txt] > *'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.15, ease: 'power3.out' });
      gsap.to(q('[data-hero-img]'), { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [image]);
  return (
    <section ref={root} className={`relative isolate flex overflow-hidden bg-band ${tall ? 'min-h-[100svh]' : 'min-h-[78svh] lg:min-h-[86vh]'} ${align === 'center' ? 'items-center' : 'items-end'}`}>
      {image ? <Img data-hero-img fetchpriority="high" src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" /> : null}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,35,24,0.92)_0%,rgba(7,35,24,0.6)_45%,rgba(7,35,24,0.2)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[rgba(7,35,24,0.85)] to-transparent" />
      <div data-hero-txt className="mx-auto w-full max-w-wide px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-24">
        {crumbs.length ? (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/80">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 ? <span className="text-ivory/40">/</span> : null}
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-gold">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-gold">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {badge ? <span className="mb-6 inline-block rounded-full border border-gold px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold">{badge}</span> : null}
        {eyebrow ? <p className="eyebrow mb-4 text-gold">{eyebrow}</p> : null}
        <h1 className="display max-w-[900px] text-[44px] text-ivory sm:text-[58px] lg:text-[72px]">
          {Array.isArray(title) ? (
            <>
              {title[0]}
              {title[1] ? (
                <>
                  <br />
                  <span className="text-gold">{title[1]}</span>
                </>
              ) : null}
            </>
          ) : (
            title
          )}
        </h1>
        {text ? <p className="mt-6 max-w-[520px] font-serif text-[20px] leading-[1.45] text-ivory/85 lg:text-[22px]">{text}</p> : null}
        {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  );
}
