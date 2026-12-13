import { Link } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icons';
import { brand, footerCols } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="relative bg-footer text-ivory">
      <div className="mx-auto max-w-wide px-5 pb-20 pt-16 sm:px-8 sm:pb-8 lg:px-12 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1fr_1.2fr] lg:gap-8">
          <div className="max-w-[320px]">
            <Logo className="!items-start" />
            <p className="mt-6 text-[13px] leading-[1.7] text-ivory/75">{brand.tagline}</p>
            <address className="mt-5 text-[12.5px] not-italic leading-[1.7] text-ivory/60">
              {brand.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow mb-5 font-sans !text-[11px] font-semibold text-gold">{col.title}</h3>
              <ul className="space-y-[11px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-[12.5px] text-ivory/80 transition-colors duration-200 hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="eyebrow mb-5 font-sans !text-[11px] font-semibold text-gold">GET IN TOUCH</h3>
            <ul className="space-y-[11px] text-[12.5px] text-ivory/80">
              <li>
                <a href={brand.phoneHref} className="transition-colors hover:text-gold">
                  {brand.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="transition-colors hover:text-gold">
                  {brand.email}
                </a>
              </li>
              <li>{brand.hours}</li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-4">
              {brand.socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="text-white transition-colors duration-200 hover:text-gold">
                    <Icon name={s.key} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.12] pt-6 text-[11.5px] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {brand.year} {brand.name}. All rights reserved.
          </p>
          <Link to={brand.creditHref} className="transition-colors hover:text-gold">
            {brand.credit}
          </Link>
        </div>
      </div>
    </footer>
  );
}
