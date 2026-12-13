import { Link } from 'react-router-dom';
import Img from './Img';
import { brand } from '../data/siteConfig';

/* Framed news card with dark inner title plate, badge and date. */
export default function ArticleCard({ a, tone = 'dark', titleClass = '' }) {
  const [day, mon] = a.date.split(' ');
  const dark = tone === 'dark';
  return (
    <Link
      to={a.path}
      className={`group block rounded-[14px] border p-2.5 transition-colors duration-300 ${dark ? 'border-white/[0.22] hover:border-white/60' : 'border-hair hover:border-emerald/50'}`}
    >
      <div className="relative overflow-hidden rounded-[10px]">
        <Img sizes="(min-width: 1024px) 40vw, 100vw" src={a.cover} alt="" loading="lazy" className="img-zoom aspect-[16/10] w-full object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="max-w-[78%] border border-white/25 bg-black/45 px-5 py-4 text-center backdrop-blur-[2px]">
            <p className="font-serif text-[11px] uppercase tracking-[0.3em] text-gold">{brand.wordmark}</p>
            <p className="mt-1.5 text-[10.5px] font-semibold uppercase leading-[1.45] tracking-[0.08em] text-white">{a.coverLabel}</p>
          </div>
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-white/90">{a.type}</span>
        <span className="absolute bottom-2 right-3 flex items-end gap-1 text-white">
          <span className="font-serif text-[34px] leading-none">{day}</span>
          <span className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em]">{mon}</span>
        </span>
      </div>
      <h3 className={`px-2 pb-2 pt-4 font-serif text-[20px] leading-[1.3] ${dark ? 'text-[#efe3c3] group-hover:text-gold' : 'text-emerald'} transition-colors duration-300 ${titleClass}`}>
        {a.title}
      </h3>
    </Link>
  );
}
