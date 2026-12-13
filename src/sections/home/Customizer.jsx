import { useLayoutEffect, useRef } from 'react';
import Img from '../../components/Img';
import { gsap } from '../../lib/smooth';
import { home } from '../../data/siteConfig';

export default function Customizer() {
  const root = useRef(null);
  const { lines, images } = home.customizer;
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      q('[data-panel]').forEach((el, i) => {
        gsap.fromTo(el, { yPercent: i % 2 ? 8 : -4 }, { yPercent: i % 2 ? -8 : 4, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.fromTo(q('[data-cl]'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 60%' } });
    }, root);
    return () => ctx.revert();
  }, []);
  const widths = ['basis-[12%]', 'basis-[25%]', 'basis-[25%]', 'basis-[25%]', 'basis-[12%]'];
  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className="flex h-[420px] justify-center gap-2 sm:h-[480px] sm:gap-3 lg:h-[560px]">
        {images.map((src, i) => (
          <div key={src} className={`${widths[i]} shrink-0 overflow-hidden`}>
            <Img sizes="(min-width: 640px) 25vw, 30vw" data-panel src={src} alt="" loading="lazy" className="h-[116%] w-full -translate-y-[8%] object-cover" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_50%,rgba(0,0,0,0.55),rgba(0,0,0,0.12)_80%)]" />
      <h2 className="absolute inset-0 flex flex-col items-center justify-center text-center font-serif leading-[1.02] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
        <span data-cl className="block text-[40px] sm:text-[64px] lg:text-[84px]">
          {lines[0]}
        </span>
        <span data-cl className="block text-[36px] uppercase tracking-[0.12em] text-gold sm:text-[58px] lg:text-[76px]">
          {lines[1]}
        </span>
        <span data-cl className="block text-[40px] sm:text-[64px] lg:text-[84px]">
          {lines[2]}
        </span>
      </h2>
    </section>
  );
}
