import { useLayoutEffect, useRef } from 'react';
import Img from '../../components/Img';
import { gsap } from '../../lib/smooth';
import { home } from '../../data/siteConfig';

/* Section 8 — pinned dark interior, 4 text stages cross-fading on scroll. */
export default function ValueStory() {
  const root = useRef(null);
  const { image, heading, stages } = home.valueStory;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const st = q('[data-vs]');
      gsap.set(st.slice(1), { autoAlpha: 0, y: 30 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=300%', scrub: 0.8, pin: true, anticipatePin: 1 },
      });
      tl.fromTo(q('[data-vs-img]'), { scale: 1.12 }, { scale: 1, duration: 4 }, 0);
      st.forEach((el, i) => {
        if (i === 0) return;
        tl.to(st[i - 1], { autoAlpha: 0, y: -30, duration: 0.3 }, i - 0.35).to(el, { autoAlpha: 1, y: 0, duration: 0.35 }, i - 0.05);
      });
      tl.to({}, { duration: 0.4 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black" aria-label="Our approach">
      <Img data-vs-img src={image} alt="Dim, contemporary living and dining room with fluted wall panels" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/[0.52]" />
      <div className="relative grid h-full place-items-center px-6 text-center">
        <div className="grid w-full max-w-[960px] [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:self-center">
          <h2 data-vs className="font-serif text-[30px] leading-[1.2] text-white sm:text-[38px] lg:text-[44px]">
            {heading}
          </h2>
          {stages.map((s) => (
            <div key={s.word} data-vs>
              <p className="font-script text-[60px] leading-[1.15] text-gold sm:text-[72px] lg:text-[84px]">{s.word}</p>
              <p className="mx-auto mt-4 max-w-[600px] text-[14.5px] leading-[1.75] text-white/85">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-px w-6 bg-white/30" />
        ))}
      </div>
    </section>
  );
}
