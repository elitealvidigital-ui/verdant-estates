import { Link } from 'react-router-dom';
import Img from '../../components/Img';
import Icon from '../../components/Icons';
import { home, retreats } from '../../data/siteConfig';

export function RetreatCard({ r, cta = 'EXPLORE →', i = 0 }) {
  return (
    <Link to={r.path} data-reveal data-reveal-delay={i * 90} className="group block border border-transparent p-0 transition-colors duration-300 hover:border-hair sm:p-2.5 sm:-m-2.5">
      <div className="overflow-hidden">
        <Img sizes="(min-width: 1024px) 25vw, (min-width: 480px) 50vw, 100vw" src={r.card} alt={`${r.name} retreat`} loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
      </div>
      <p className="eyebrow mt-4 !text-[9.5px] text-taupe">{r.region}</p>
      <h3 className="mt-1.5 font-serif text-[22px] leading-tight text-emerald">{r.name}</h3>
      <p className="clamp-2 mt-1.5 text-[12.5px] leading-[1.6] text-body">{r.cardDesc}</p>
      <span className="link-u eyebrow mt-3 !text-[9.5px] text-emerald">{cta}</span>
    </Link>
  );
}

export default function HolidayHomes() {
  const { eyebrow, title, subtitle, groups, order, cta } = home.holiday;
  const list = order.map((s) => retreats.find((r) => r.slug === s));
  return (
    <section className="bg-cream px-4 py-16 text-ink sm:px-6 lg:px-10 lg:py-[120px]">
      <div className="mx-auto max-w-container">
        <div className="text-center">
          <p data-reveal className="eyebrow text-taupe">
            {eyebrow}
          </p>
          <h2 data-reveal className="h2 mt-4 text-emerald">
            {title}
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-[520px] text-[14px] text-body">
            {subtitle}
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-16">
          {groups.map((g) => (
            <div key={g.key}>
              <div data-reveal className="mb-6 flex items-center gap-2.5 border-b border-hair pb-3 text-emerald">
                <Icon name={g.icon} size={17} />
                <span className="eyebrow !text-[10px] font-semibold">{g.label}</span>
              </div>
              <div className="grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 sm:gap-5">
                {list
                  .filter((r) => r.group === g.key)
                  .map((r, i) => (
                    <RetreatCard key={r.slug} r={r} cta={cta} i={i} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
