import { Link } from 'react-router-dom';
import useDocumentTitle from '../lib/useDocumentTitle';
import { getLenis } from '../lib/smooth';
import { brand, legal } from '../data/siteConfig';

export default function Legal({ doc }) {
  const d = legal[doc];
  useDocumentTitle(d.title.join(' ').replace('.', ''));
  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    const l = getLenis();
    if (l && el) l.scrollTo(el, { offset: -100 });
  };
  return (
    <>
      <section className="bg-night px-5 pb-16 pt-36 sm:px-8 lg:px-12 lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-container">
          <nav aria-label="Breadcrumb" className="mb-5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/70">
            <Link to="/" className="hover:text-gold">
              Home
            </Link>{' '}
            / <span className="text-gold">{d.title.join(' ').replace('.', '')}</span>
          </nav>
          <h1 className="display text-[56px] text-ivory sm:text-[80px]">
            {d.title[0]} <span className="text-gold">{d.title[1]}</span>
          </h1>
          <p className="eyebrow mt-6 text-ivory/60">{d.updated}</p>
        </div>
      </section>
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-16 text-ink sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-container gap-12 lg:grid-cols-[260px_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-4 text-taupe">On this page</p>
            <ol className="space-y-2.5 border-l border-hair pl-4">
              {d.sections.map(([h], i) => (
                <li key={h}>
                  <a href={`#s-${i}`} onClick={(e) => jump(e, `s-${i}`)} className="text-[12.5px] text-body transition-colors hover:text-emerald">
                    {h}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="prose-legal max-w-[760px] text-[14.5px] leading-[1.85] text-body">
            <p className="mb-10 rounded-[4px] border border-gold/60 bg-gold/10 p-5 text-[13px] text-ink">{d.intro}</p>
            {d.sections.map(([h, t], i) => (
              <div key={h} id={`s-${i}`} className="scroll-mt-28 border-t border-hair py-8">
                <h2 className="mb-4 font-serif text-[28px] text-emerald">{h}</h2>
                <p>{t}</p>
              </div>
            ))}
            <p className="mt-6 text-[12.5px] text-taupe">
              {brand.legalName} · {brand.addressLines.join(' ')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
