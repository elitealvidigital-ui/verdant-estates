import { Link } from 'react-router-dom';
import Img from '../components/Img';
import PageHero from '../components/PageHero';
import Icon from '../components/Icons';
import GetInTouch from '../sections/home/GetInTouch';
import useDocumentTitle from '../lib/useDocumentTitle';
import { home, pages, retreats } from '../data/siteConfig';

export default function Upcoming() {
  const p = pages.upcoming;
  useDocumentTitle('Upcoming Projects');
  return (
    <>
      <PageHero image={p.hero.image} crumbs={[{ label: 'Home', to: '/' }, { label: 'Upcoming Projects' }]} eyebrow={p.hero.eyebrow} title={p.hero.title} text={p.hero.text} />
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-16 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          {home.holiday.groups.map((g) => (
            <div key={g.key} className="mb-20 last:mb-0">
              <div data-reveal className="mb-10 flex items-center gap-3 border-b border-hair pb-4 text-emerald">
                <Icon name={g.icon} size={20} />
                <span className="eyebrow font-semibold">{g.label}</span>
              </div>
              <div className="grid gap-12 md:grid-cols-2 md:gap-8">
                {retreats
                  .filter((r) => r.group === g.key)
                  .map((r, i) => (
                    <Link key={r.slug} to={r.path} data-reveal data-reveal-delay={i * 120} className="group block">
                      <div className="relative overflow-hidden">
                        <Img sizes="(min-width: 768px) 50vw, 100vw" src={r.hero} alt={`${r.name} retreat`} loading="lazy" className="img-zoom aspect-[16/11] w-full object-cover" />
                        <span className="absolute left-4 top-4 rounded-full border border-gold bg-deep/60 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">Coming Soon</span>
                      </div>
                      <p className="eyebrow mt-5 !text-[9.5px] text-taupe">{r.region}</p>
                      <h2 className="mt-2 font-serif text-[36px] leading-tight text-emerald">{r.name}</h2>
                      <p className="mt-2 max-w-[460px] text-[14px] text-body">{r.heroDesc}</p>
                      <span className="link-u eyebrow mt-5 text-emerald">Explore →</span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <GetInTouch idPrefix="upc" />
    </>
  );
}
