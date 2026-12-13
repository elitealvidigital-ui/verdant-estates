import { Link } from 'react-router-dom';
import Img from '../components/Img';
import ArticleCard from '../components/ArticleCard';
import useForm from '../components/forms/useForm';
import { TextField, FormSuccess } from '../components/forms/Fields';
import useDocumentTitle from '../lib/useDocumentTitle';
import { articles, pages } from '../data/siteConfig';

export function ListingHero({ eyebrow, title, crumb }) {
  return (
    <section className="bg-night px-5 pb-14 pt-36 sm:px-8 lg:px-12 lg:pb-20 lg:pt-44">
      <div className="mx-auto max-w-wide">
        <nav aria-label="Breadcrumb" className="mb-5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/70">
          <Link to="/" className="hover:text-gold">
            Home
          </Link>{' '}
          / <span className="text-gold">{crumb}</span>
        </nav>
        <p className="eyebrow mb-4 text-gold">{eyebrow}</p>
        <h1 className="display text-[52px] text-ivory sm:text-[72px] lg:text-[96px]">
          {title[0]} <span className="font-script text-gold">{title[1]}</span>
        </h1>
      </div>
    </section>
  );
}

export function Featured({ a }) {
  return (
    <Link to={a.path} className="group grid items-center gap-8 lg:grid-cols-[7fr_5fr] lg:gap-14">
      <div className="overflow-hidden rounded-[14px]">
        <Img src={a.cover} alt="" className="img-zoom aspect-[16/10] w-full object-cover" />
      </div>
      <div>
        <p className="eyebrow text-gold">
          {a.type} · {a.dateLong}
        </p>
        <h2 className="mt-4 font-serif text-[34px] leading-[1.2] text-ivory transition-colors group-hover:text-gold lg:text-[44px]">{a.title}</h2>
        <p className="mt-4 text-[14px] text-ivory/70">{a.excerpt}</p>
        <span className="link-u eyebrow mt-7 text-ivory">Read article →</span>
      </div>
    </Link>
  );
}

function Newsletter({ title }) {
  const f = useForm({ email: '' }, { email: 'email' });
  return (
    <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-container items-end gap-10 lg:grid-cols-2">
        <h2 className="h2 text-emerald">
          {title[0]}
          <br />
          <span className="italic">{title[1]}</span>
        </h2>
        {f.status === 'done' ? (
          <FormSuccess title="Subscribed (demo)." onReset={f.reset} />
        ) : (
          <form noValidate onSubmit={f.onSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <TextField id="nl-email" type="email" placeholder="Your email address" autoComplete="off" value={f.values.email} onChange={f.set('email')} error={f.errors.email} />
            </div>
            <button type="submit" className="pill-solid">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default function Blog() {
  const p = pages.blog;
  useDocumentTitle('Journal');
  const list = articles.filter((a) => a.kind === 'blog');
  return (
    <>
      <ListingHero eyebrow={p.hero.eyebrow} title={p.hero.title} crumb="Blog" />
      <div id="header-sentinel" />
      <section className="bg-night px-5 pb-20 sm:px-8 lg:px-12 lg:pb-[110px]">
        <div className="mx-auto max-w-wide">
          <Featured a={list[0]} />
          <h2 className="mt-24 font-serif text-[32px] text-ivory">{p.moreTitle}</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {list.slice(1).map((a, i) => (
              <div key={a.slug} data-reveal data-reveal-delay={(i % 3) * 90}>
                <ArticleCard a={a} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Newsletter title={p.cta} />
    </>
  );
}
