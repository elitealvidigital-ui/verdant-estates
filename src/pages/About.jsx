import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { CtaBand, Marquee, SectionTitle } from '../components/Blocks';
import useDocumentTitle from '../lib/useDocumentTitle';
import { pages, residences } from '../data/siteConfig';

export default function About() {
  const p = pages.about;
  useDocumentTitle('About Us');
  return (
    <>
      <PageHero image={p.hero.image} crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} eyebrow={p.hero.eyebrow} title={p.hero.title} text={p.hero.text} />
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[120px]">
        <div className="mx-auto grid max-w-container items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTitle eyebrow="OUR STORY" title={p.story.title} />
            {p.story.body.map((t) => (
              <p key={t} data-reveal className="mt-6 max-w-[520px] text-[14.5px] leading-[1.8] text-body">
                {t}
              </p>
            ))}
          </div>
          <div data-reveal className="relative">
            <Img sizes="(min-width: 1024px) 50vw, 100vw" src={p.story.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 border border-gold lg:block" />
          </div>
        </div>
        <ul className="mx-auto mt-20 grid max-w-container grid-cols-2 gap-8 border-t border-hair pt-12 lg:grid-cols-4">
          {p.stats.map(([n, l], i) => (
            <li key={l} data-reveal data-reveal-delay={i * 90}>
              <p className="font-serif text-[56px] leading-none text-emerald">{n}</p>
              <p className="eyebrow mt-3 text-taupe">{l}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto grid max-w-container gap-6 md:grid-cols-2">
          {[p.mission, p.vision].map((b, i) => (
            <article key={b.title} data-reveal data-reveal-delay={i * 120} className="rounded-[14px] border border-white/[0.22] p-10 lg:p-14">
              <h3 className="font-script text-[56px] leading-none text-gold">{b.title}</h3>
              <p className="mt-6 font-serif text-[24px] leading-[1.4] text-ivory/90">{b.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="WHAT GUIDES US" title={['Three Quiet', 'Principles']} align="center" />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {p.values.map(([t, d], i) => (
              <div key={t} data-reveal data-reveal-delay={i * 120} className="text-center">
                <span className="mx-auto mb-5 block h-px w-[110px] bg-hair" />
                <h3 className="font-serif text-[26px] text-emerald">{t}</h3>
                <p className="mx-auto mt-2 max-w-[260px] text-[13.5px] text-body">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <Marquee items={residences.map((r) => r.title)} className="mt-20" />
      </section>
      <CtaBand title="Come and see the difference." text="Walk through a finished residence with our team, at a time that suits you." />
    </>
  );
}
