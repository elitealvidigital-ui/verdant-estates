import { useLayoutEffect, useRef, useState } from 'react';
import Img from '../../components/Img';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icons';
import { gsap } from '../../lib/smooth';
import { home, residences } from '../../data/siteConfig';

export default function Residences() {
  const [idx, setIdx] = useState(0);
  const panel = useRef(null);
  const first = useRef(true);
  const r = residences[idx];
  const { eyebrow, title, all, cta } = home.residences;

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-r-img]', { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out' });
      gsap.fromTo('[data-r-txt] > *', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.05, ease: 'power3.out' });
    }, panel);
    return () => ctx.revert();
  }, [idx]);

  const go = (d) => setIdx((i) => (i + d + residences.length) % residences.length);

  return (
    <section className="bg-cream px-4 py-16 text-ink sm:px-6 lg:px-10 lg:py-[100px]" aria-roledescription="carousel" aria-label="Residences">
      <div className="mx-auto max-w-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="flex items-center gap-3 font-sans text-[12.5px] text-taupe">
              <span className="h-px w-8 bg-taupe/70" />
              {eyebrow}
            </p>
            <h2 data-reveal className="h2 mt-3 text-emerald">
              {title}
            </h2>
          </div>
          <Link to="/projects" className="link-u mb-2 font-sans text-[12.5px] font-medium text-emerald">
            {all}
          </Link>
        </div>

        <div ref={panel} className="mt-10 grid gap-8 md:grid-cols-[42fr_58fr] md:gap-10 lg:mt-14">
          <Link to={r.path} className="group block overflow-hidden" aria-label={r.title}>
            <Img sizes="(min-width: 768px) 42vw, 100vw" data-r-img key={r.image} src={r.image} alt={`${r.title} elevation`} className="img-zoom aspect-[4/5] w-full object-cover" />
          </Link>
          <div data-r-txt className="flex flex-col" aria-live="polite">
            <h3 className="font-serif text-[30px] leading-tight text-emerald lg:text-[36px]">{r.title}</h3>
            <dl className="mt-6">
              {[
                ['LOCATION', r.location],
                ['BUILT FORM', r.builtForm],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-hair py-3.5">
                  <dt className="eyebrow !text-[9.5px] text-taupe">{k}</dt>
                  <dd className="text-[13px] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {r.specs.map((s) => (
                <li
                  key={s.label}
                  className="group/spec flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-[4px] border border-hair px-2 py-4 text-center transition-all duration-200 hover:border-emerald hover:bg-beige/60"
                >
                  <Icon name={s.icon} size={24} className="text-emerald transition-colors duration-200 group-hover/spec:text-gold" />
                  <span className="text-[9.5px] font-medium uppercase leading-[1.4] tracking-[0.06em] text-ink">{s.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Link to={r.path} className="pill-solid !h-11 !px-9">
                {cta}
              </Link>
            </div>
            <div className="mt-6 flex gap-2.5">
              <button type="button" onClick={() => go(-1)} aria-label="Previous residence" className="grid h-[38px] w-[38px] place-items-center rounded-full border border-emerald/35 text-emerald transition-colors hover:bg-emerald hover:text-white">
                <Icon name="chevLeft" size={16} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next residence" className="grid h-[38px] w-[38px] place-items-center rounded-full border border-emerald/35 text-emerald transition-colors hover:bg-emerald hover:text-white">
                <Icon name="chevRight" size={16} />
              </button>
            </div>
          </div>
        </div>

        <div role="tablist" aria-label="Choose a residence" className="mt-10 grid grid-cols-2 gap-3 lg:mt-12 lg:grid-cols-4">
          {residences.map((x, i) => {
            const on = i === idx;
            return (
              <button
                key={x.slug}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setIdx(i)}
                className={`rounded-[4px] px-5 py-4 text-left transition-colors duration-300 ${on ? 'bg-emerald text-white' : 'bg-beige text-emerald hover:bg-[#e0d8c1]'}`}
              >
                <span className="block font-serif text-[18px] leading-tight">{x.title}</span>
                <span className={`mt-1 block text-[9.5px] font-medium uppercase tracking-[0.12em] ${on ? 'text-white/60' : 'text-taupe'}`}>{x.tabSub}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
