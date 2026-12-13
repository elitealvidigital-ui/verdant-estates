import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { CtaBand } from '../components/Blocks';
import useDocumentTitle from '../lib/useDocumentTitle';
import { pages } from '../data/siteConfig';

export default function DirectorsDesk() {
  const p = pages.director;
  useDocumentTitle("Director's Desk");
  return (
    <>
      <PageHero image={p.hero.image} crumbs={[{ label: 'Home', to: '/' }, { label: 'Corporate', to: '/about-us' }, { label: "Director's Desk" }]} eyebrow={p.hero.eyebrow} title={p.hero.title} />
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[120px]">
        <div className="mx-auto grid max-w-container gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal className="overflow-hidden rounded-[14px] border border-hair p-2.5">
              <Img sizes="(min-width: 1024px) 40vw, 100vw" src={p.portrait} alt="The director's study" loading="lazy" className="aspect-[4/5] w-full rounded-[10px] object-cover" />
            </div>
            <p data-reveal className="mt-6 font-serif text-[26px] text-emerald">
              {p.name}
            </p>
            <p data-reveal className="eyebrow mt-1 text-taupe">
              {p.role}
            </p>
          </div>
          <div>
            <p data-reveal className="font-script text-[64px] leading-none text-gold">
              Dear reader,
            </p>
            {p.letter.map((t, i) => (
              <p key={t} data-reveal className={`mt-7 text-ink ${i === 0 ? 'font-serif text-[26px] leading-[1.45] text-emerald lg:text-[30px]' : 'text-[15px] leading-[1.85] text-body'}`}>
                {t}
              </p>
            ))}
            <div data-reveal className="mt-12 border-t border-hair pt-8">
              <p className="font-script text-[46px] leading-none text-emerald">{p.name.split(' (')[0]}</p>
              <p className="eyebrow mt-3 text-taupe">{p.role}</p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title={p.cta.title} text={p.cta.text} />
    </>
  );
}
