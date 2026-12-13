import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/smooth';
import Sketch from '../../components/Sketch';
import { home } from '../../data/siteConfig';

export default function Statement() {
  const root = useRef(null);
  const [a, b] = home.statement.lines;
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(q('[data-sketch]'), { yPercent: 10, scale: 1.04 }, { yPercent: -6, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo(q('[data-line]'), { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.15, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 65%' } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative isolate flex min-h-[78vh] items-center justify-center overflow-hidden bg-sage px-4 py-20 lg:min-h-[100vh]">
      <div data-sketch className="absolute inset-0 -z-10 flex items-center justify-center">
        <Sketch className="w-[min(980px,120vw)] opacity-60" stroke="#21483c" />
      </div>
      <h2 className="text-center font-serif text-[40px] leading-[1.08] sm:text-[60px] lg:text-[80px]">
        <span data-line className="block text-white">
          {a}
        </span>
        <span data-line className="block text-gold">
          {b}
        </span>
      </h2>
    </section>
  );
}
