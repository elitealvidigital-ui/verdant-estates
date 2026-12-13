import { useLayoutEffect, useRef } from 'react';
import Img from '../../components/Img';
import { Link } from 'react-router-dom';
import { gsap } from '../../lib/smooth';
import { home } from '../../data/siteConfig';

export default function Triptych() {
  const root = useRef(null);
  const btn = useRef(null);
  const { title, cta, ctaTo, images } = home.triptych;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(q('[data-col]'), { yPercent: 6 }, { yPercent: -6, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo(q('[data-title]'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } });
    }, root);
    const xTo = gsap.quickTo(btn.current, 'x', { duration: 0.8, ease: 'power3.out' });
    const yTo = gsap.quickTo(btn.current, 'y', { duration: 0.8, ease: 'power3.out' });
    const onMove = (e) => {
      const r = root.current.getBoundingClientRect();
      xTo(((e.clientX - r.left) / r.width - 0.5) * 36);
      yTo(((e.clientY - r.top) / r.height - 0.5) * 28);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    const el = root.current;
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      ctx.revert();
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-band px-4 py-14 sm:px-6 lg:px-10 lg:py-[100px]">
      <div className="relative mx-auto grid max-w-wide grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
        {images.map((im) => (
          <figure key={im.src} data-col className="group relative overflow-hidden">
            <Img sizes="33vw" src={im.src} alt={im.caption} loading="lazy" className="img-zoom aspect-[3/4] w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-black/20" />
            <figcaption className="pointer-events-none absolute inset-x-0 top-0 -translate-y-2 bg-gradient-to-b from-black/60 to-transparent p-4 text-[10.5px] uppercase tracking-[0.14em] text-white/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {im.caption}
            </figcaption>
          </figure>
        ))}
        <h2 data-title className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-serif text-[44px] leading-none text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.45)] sm:text-[68px] lg:text-[88px]">
          {title}
        </h2>
        <div className="pointer-events-none col-span-3 mt-4 flex justify-center sm:absolute sm:inset-0 sm:mt-0 sm:items-center sm:pt-[30%]">
          <Link
            ref={btn}
            to={ctaTo}
            className="pointer-events-auto grid h-[84px] w-[84px] place-items-center rounded-full border border-white/40 bg-white/10 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/25 sm:h-[clamp(84px,9vw,115px)] sm:w-[clamp(84px,9vw,115px)]"
          >
            {cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
