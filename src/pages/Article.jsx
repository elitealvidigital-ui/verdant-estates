import { Link, useParams } from 'react-router-dom';
import Img from '../components/Img';
import ArticleCard from '../components/ArticleCard';
import Icon from '../components/Icons';
import NotFound from './NotFound';
import useDocumentTitle from '../lib/useDocumentTitle';
import { articles, brand } from '../data/siteConfig';

export default function Article({ kind }) {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug && x.kind === kind);
  useDocumentTitle(a ? a.title : 'Not found');
  if (!a) return <NotFound />;
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const back = kind === 'news' ? { to: '/news', label: 'News' } : { to: '/blog', label: 'Blog' };
  return (
    <>
      <section className="relative bg-night px-5 pb-16 pt-36 sm:px-8 lg:px-12 lg:pt-44">
        <div className="mx-auto max-w-[900px]">
          <nav aria-label="Breadcrumb" className="mb-6 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/70">
            <Link to="/" className="hover:text-gold">
              Home
            </Link>{' '}
            /{' '}
            <Link to={back.to} className="hover:text-gold">
              {back.label}
            </Link>{' '}
            / <span className="text-gold">Article</span>
          </nav>
          <p className="eyebrow text-gold">
            {a.type} · {a.dateLong} · {a.readTime}
          </p>
          <h1 className="mt-5 font-serif text-[38px] leading-[1.15] text-ivory sm:text-[52px]">{a.title}</h1>
          <p className="mt-6 max-w-[640px] text-[15px] text-ivory/75">{a.excerpt}</p>
        </div>
      </section>
      <div id="header-sentinel" />
      <div className="bg-night px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1100px] translate-y-16 overflow-hidden rounded-[14px] border border-white/[0.22] p-2.5">
          <Img src={a.cover} alt="" className="aspect-[16/8] w-full rounded-[10px] object-cover" />
        </div>
      </div>
      <article className="bg-cream px-5 pb-20 pt-32 text-ink sm:px-8 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-[720px]">
          {a.body.map((b, i) => {
            if (b.type === 'h2')
              return (
                <h2 key={i} className="mt-12 font-serif text-[32px] leading-tight text-emerald">
                  {b.text}
                </h2>
              );
            if (b.type === 'quote')
              return (
                <blockquote key={i} className="my-12 border-l-2 border-gold pl-8 font-serif text-[30px] italic leading-[1.35] text-emerald">
                  “{b.text}”
                </blockquote>
              );
            return (
              <p key={i} className={`mt-6 text-[15.5px] leading-[1.9] text-body ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[64px] first-letter:leading-[0.85] first-letter:text-emerald' : ''}`}>
                {b.text}
              </p>
            );
          })}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-hair pt-8">
            <Link to={back.to} className="link-u eyebrow text-emerald">
              <Icon name="chevLeft" size={14} /> Back to {back.label}
            </Link>
            <div className="flex items-center gap-4 text-emerald">
              <span className="eyebrow text-taupe">Share</span>
              {brand.socials.slice(0, 4).map((s) => (
                <a key={s.key} href={s.href} target="_blank" rel="noreferrer" aria-label={`Share on ${s.label}`} className="hover:text-gold">
                  <Icon name={s.key} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
      <section className="bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-wide">
          <h2 className="font-serif text-[34px] text-ivory">Keep reading</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <ArticleCard key={x.slug} a={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
