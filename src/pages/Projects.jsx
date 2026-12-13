import { Link } from 'react-router-dom';
import Img from '../components/Img';
import PageHero from '../components/PageHero';
import Icon from '../components/Icons';
import GetInTouch from '../sections/home/GetInTouch';
import useDocumentTitle from '../lib/useDocumentTitle';
import { pages, residences } from '../data/siteConfig';

export default function Projects() {
  const p = pages.projects;
  useDocumentTitle('Residences');
  return (
    <>
      <PageHero image={p.hero.image} crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} eyebrow={p.hero.eyebrow} title={p.hero.title} />
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-16 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container space-y-24 lg:space-y-32">
          {residences.map((r, i) => (
            <article key={r.slug} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Link to={r.path} data-reveal className="group block overflow-hidden">
                <Img sizes="(min-width: 1024px) 50vw, 100vw" src={r.hero} alt={`${r.title} exterior`} loading="lazy" className="img-zoom aspect-[5/4] w-full object-cover" />
              </Link>
              <div data-reveal>
                <p className="eyebrow text-taupe">
                  {String(i + 1).padStart(2, '0')} · {r.status}
                </p>
                <h2 className="mt-3 font-serif text-[40px] leading-tight text-emerald lg:text-[48px]">{r.title}</h2>
                <p className="mt-4 max-w-[480px] text-[14px] leading-[1.75] text-body">{r.overview[0]}</p>
                <dl className="mt-6 grid max-w-[480px] grid-cols-2 border-t border-hair">
                  {[
                    ['LOCATION', r.location],
                    ['BUILT FORM', r.builtForm],
                    ['CONFIGURATION', r.configuration],
                    ['PLOT', r.plot],
                  ].map(([k, v]) => (
                    <div key={k} className="border-b border-hair py-3.5 pr-4">
                      <dt className="eyebrow !text-[9.5px] text-taupe">{k}</dt>
                      <dd className="mt-1 text-[13.5px] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link to={r.path} className="pill-solid">
                    View Residence
                  </Link>
                  <Link to={`${r.path}#floor-plans`} className="link-u eyebrow text-emerald">
                    Floor Plans <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <GetInTouch idPrefix="proj" />
    </>
  );
}
