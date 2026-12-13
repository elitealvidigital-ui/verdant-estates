import { Link } from 'react-router-dom';
import Img from '../components/Img';
import { ListingHero, Featured } from './Blog';
import useDocumentTitle from '../lib/useDocumentTitle';
import { articles, pages } from '../data/siteConfig';

export default function News() {
  const p = pages.news;
  useDocumentTitle('News');
  const list = articles.filter((a) => a.kind === 'news');
  return (
    <>
      <ListingHero eyebrow={p.hero.eyebrow} title={p.hero.title} crumb="News" />
      <div id="header-sentinel" />
      <section className="bg-night px-5 pb-20 sm:px-8 lg:px-12 lg:pb-[110px]">
        <div className="mx-auto max-w-wide">
          <Featured a={list[0]} />
        </div>
      </section>
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <h2 className="h2 text-emerald">{p.moreTitle}</h2>
          <ul className="mt-10 border-t border-hair">
            {list.slice(1).map((a) => (
              <li key={a.slug} data-reveal className="border-b border-hair">
                <Link to={a.path} className="group grid items-center gap-6 py-8 sm:grid-cols-[160px_1fr_auto]">
                  <div className="overflow-hidden">
                    <Img sizes="(min-width: 640px) 160px, 100vw" src={a.cover} alt="" loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                  </div>
                  <div>
                    <p className="eyebrow text-taupe">{a.dateLong}</p>
                    <h3 className="mt-2 font-serif text-[26px] leading-tight text-emerald group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{a.title}</h3>
                    <p className="mt-2 text-[13.5px] text-body">{a.excerpt}</p>
                  </div>
                  <span className="hidden h-11 w-11 place-items-center rounded-full border border-emerald/30 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white sm:grid">→</span>
                </Link>
              </li>
            ))}
            {articles
              .filter((a) => a.kind === 'blog' && a.type === 'NEWS')
              .map((a) => (
                <li key={a.slug} data-reveal className="border-b border-hair">
                  <Link to={a.path} className="group grid items-center gap-6 py-8 sm:grid-cols-[160px_1fr_auto]">
                    <div className="overflow-hidden">
                      <Img sizes="(min-width: 640px) 160px, 100vw" src={a.cover} alt="" loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                    </div>
                    <div>
                      <p className="eyebrow text-taupe">{a.dateLong} · From the journal</p>
                      <h3 className="mt-2 font-serif text-[26px] leading-tight text-emerald group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{a.title}</h3>
                    </div>
                    <span className="hidden h-11 w-11 place-items-center rounded-full border border-emerald/30 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white sm:grid">→</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
