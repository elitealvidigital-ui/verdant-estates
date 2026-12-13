import { home } from '../../data/siteConfig';
import Img from '../../components/Img';

export default function Intro() {
  const { title, body, image, pillars } = home.intro;
  return (
    <section className="bg-cream px-4 py-16 text-ink sm:px-6 lg:px-10 lg:py-[100px]">
      <div className="mx-auto max-w-wide">
        <h2 data-reveal className="h2 text-center text-emerald">
          {title[0]}
          <br />
          {title[1]}
        </h2>
        <p data-reveal data-reveal-delay="120" className="mx-auto mt-7 max-w-[680px] text-center text-[14.5px] leading-[1.75] text-body">
          {body}
        </p>
        <div data-reveal className="mt-12 overflow-hidden lg:mt-16">
          <Img src={image} alt="Bright living room with a long sofa and full-height sheer curtains" loading="lazy" className="aspect-[16/10] w-full object-cover sm:aspect-[2.6/1]" />
        </div>
        <ul className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-12 lg:mt-16">
          {pillars.map(([t, s], i) => (
            <li key={t} data-reveal data-reveal-delay={i * 120} className="text-center">
              <span className="mx-auto mb-5 block h-px w-[110px] bg-hair" />
              <h3 className="font-serif text-[24px] text-emerald">{t}</h3>
              <p className="mt-1 text-[12.5px] text-taupe">{s}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
