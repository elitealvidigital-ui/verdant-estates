import { useState } from 'react';
import Img from '../../components/Img';
import Icon from '../../components/Icons';
import { home } from '../../data/siteConfig';

export default function Connectivity() {
  const { eyebrow, title, body, image, items } = home.connectivity;
  const [active, setActive] = useState(0);
  return (
    <section className="relative isolate overflow-hidden bg-[#081E16] px-4 pb-10 pt-24 sm:px-6 lg:px-10 lg:pb-14 lg:pt-[140px]">
      <Img src={image} alt="Night aerial view of a lit expressway interchange and skyline" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,20,14,0.88)_0%,rgba(4,20,14,0.55)_45%,rgba(4,20,14,0.15)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#04140e] to-transparent" />
      <div className="mx-auto max-w-wide">
        <div className="max-w-[520px]">
          <p data-reveal className="eyebrow flex items-center gap-3 text-ivory/85">
            <span className="h-px w-8 bg-gold" />
            {eyebrow}
          </p>
          <h2 data-reveal className="h2 mt-5 !leading-[1.05]">
            <span className="block text-white">{title[0]}</span>
            <span className="block text-gold">{title[1]}</span>
          </h2>
          <p data-reveal className="mt-6 max-w-[440px] text-[14px] text-ivory/80">
            {body}
          </p>
        </div>
        <ul className="mt-20 grid gap-6 border-t border-white/[0.22] pt-8 sm:grid-cols-3 sm:gap-8 lg:mt-[180px]" onMouseLeave={() => setActive(0)}>
          {items.map((it, i) => {
            const on = active === i;
            return (
              <li
                key={it.title}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`flex cursor-default items-center gap-4 outline-none transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-45'}`}
              >
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${on ? 'border-gold text-gold' : 'border-white/40 text-white'}`}>
                  <Icon name={it.icon} size={20} />
                </span>
                <span>
                  <span className="block font-serif text-[19px] leading-tight text-white">{it.title}</span>
                  <span className="eyebrow mt-1 block !text-[9.5px] text-ivory/70">{it.sub}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
