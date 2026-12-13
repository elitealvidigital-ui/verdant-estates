import { Link } from 'react-router-dom';
import Icon from '../../components/Icons';
import ArticleCard from '../../components/ArticleCard';
import { articles, home } from '../../data/siteConfig';

export default function Insights() {
  const { title, all, slugs } = home.insights;
  const list = slugs.map((s) => articles.find((a) => a.slug === s));
  return (
    <section className="bg-night px-4 pb-16 pt-28 sm:px-6 lg:px-10 lg:pb-[100px] lg:pt-[150px]">
      <div className="mx-auto grid max-w-wide gap-10 lg:grid-cols-[18%_1fr_1fr] lg:gap-7">
        <div className="flex items-center justify-between lg:flex-col lg:items-start lg:justify-start lg:gap-10">
          <h2 className="font-serif text-[40px] leading-[0.95] text-gold lg:vertical-text lg:text-[64px]">
            <span className="block">{title[0]}</span>
            <span className="block">{title[1]}</span>
          </h2>
          <Link to="/blog" className="group grid h-[92px] w-[92px] shrink-0 place-items-center rounded-full border border-white/[0.22] text-white transition-colors duration-300 hover:border-gold hover:text-gold lg:h-[105px] lg:w-[105px]">
            <span className="flex flex-col items-center gap-1.5">
              <Icon name="arrowRight" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              <span className="text-[8.5px] font-semibold uppercase tracking-[0.16em]">{all}</span>
            </span>
          </Link>
        </div>
        {list.map((a, i) => (
          <div key={a.slug} data-reveal data-reveal-delay={i * 120}>
            <ArticleCard a={a} />
          </div>
        ))}
      </div>
    </section>
  );
}
