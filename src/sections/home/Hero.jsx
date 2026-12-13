import { useLayoutEffect, useRef } from 'react';
import Img from '../../components/Img';
import { gsap } from '../../lib/smooth';
import { home } from '../../data/siteConfig';

/*
 * Section 1 — pinned, scroll-scrubbed 3-stage fly-through.
 * Three photographs: exterior → balcony close-up → living room, joined by
 * scroll-scrubbed zoom and cross-dissolve. Fully reversible.
 */
export default function Hero() {
  const root = useRef(null);
  const { eyebrow, stages, scroll, images } = home.hero;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap.set(q('[data-stage="1"], [data-stage="2"]'), { autoAlpha: 0, y: 26 });
      gsap.set(q('[data-bal]'), { autoAlpha: 0, scale: 1.02 });
      gsap.set(q('[data-int]'), { autoAlpha: 0, scale: 1.25 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=260%', scrub: 0.9, pin: true, anticipatePin: 1 },
      });
      // Stage 1 → 2: push in on the exterior, dissolve into the balcony close-up
      tl.to(q('[data-ext]'), { scale: 1.7, duration: 1.1 }, 0)
        .to(q('[data-eyebrow], [data-scroll]'), { autoAlpha: 0, y: -10, duration: 0.22 }, 0.05)
        .to(q('[data-stage="0"]'), { autoAlpha: 0, y: -22, duration: 0.2 }, 0.32)
        .to(q('[data-bal]'), { autoAlpha: 1, duration: 0.45 }, 0.55)
        .to(q('[data-stage="1"]'), { autoAlpha: 1, y: 0, duration: 0.22 }, 0.62)
        // Stage 2 → 3: keep pushing toward the glass, dissolve into the living room
        .to(q('[data-bal]'), { scale: 1.75, duration: 1.45 }, 0.55)
        .to(q('[data-stage="1"]'), { autoAlpha: 0, y: -22, duration: 0.2 }, 1.35)
        .to(q('[data-int]'), { autoAlpha: 1, duration: 0.5 }, 1.5)
        .to(q('[data-int]'), { scale: 1, duration: 0.9 }, 1.5)
        .to(q('[data-stage="2"]'), { autoAlpha: 1, y: 0, duration: 0.25 }, 1.75)
        .to({}, { duration: 0.35 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label="Introduction" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-deep">
      <div className="absolute inset-0">
        <Img data-ext src={images.exterior} alt="Modern residence glowing at dusk" fetchpriority="high" className="absolute inset-0 h-full w-full origin-center object-cover will-change-transform" />
        <Img data-bal fetchpriority="low" src={images.balcony} alt="Glass balconies lit from within at twilight" className="absolute inset-0 h-full w-full object-cover will-change-transform" />
        <Img data-int fetchpriority="low" src={images.interior} alt="Chandelier-lit living room" className="absolute inset-0 h-full w-full object-cover will-change-transform" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(1,20,12,0.82)_0%,rgba(1,20,12,0.35)_42%,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      </div>
      <div className="absolute bottom-[72px] left-5 right-5 sm:left-8 lg:left-12">
        <p data-eyebrow className="eyebrow mb-4 !text-[11px] !tracking-[0.3em] text-gold">
          {eyebrow}
        </p>
        <div className="relative">
          {stages.map((lines, i) => {
            const Tag = i === 0 ? 'h1' : 'p';
            return (
            <Tag
              key={lines.join(' ')}
              data-stage={i}
              aria-hidden={i > 0}
              className={`display text-[34px] text-white sm:text-[52px] lg:text-[62px] ${i > 0 ? 'absolute bottom-0 left-0' : ''}`}
            >
              {lines[0]}
              <br />
              {lines[1]}
            </Tag>
            );
          })}
        </div>
      </div>
      <div data-scroll className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/85">
        <span className="eyebrow !text-[9.5px]">{scroll}</span>
        <span className="relative block h-6 w-px overflow-hidden bg-white/30">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-white" />
        </span>
      </div>
    </section>
  );
}
