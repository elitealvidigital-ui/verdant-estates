import { useState } from 'react';
import Img from '../components/Img';
import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Icon from '../components/Icons';
import FloorPlan from '../components/FloorPlan';
import { SectionTitle } from '../components/Blocks';
import GetInTouch from '../sections/home/GetInTouch';
import NotFound from './NotFound';
import useDocumentTitle from '../lib/useDocumentTitle';
import useHashScroll from '../lib/useHashScroll';
import { useUI } from '../context/UIContext';
import { residences } from '../data/siteConfig';

function Gallery({ images, title }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative overflow-hidden">
        {images.map((src, k) => (
          <Img
            key={src + k}
            src={src}
            alt={`${title} interior ${k + 1}`}
            loading="lazy"
            className={`aspect-[16/9] w-full object-cover transition-opacity duration-700 ${k === i ? 'relative opacity-100' : 'absolute inset-0 opacity-0'}`}
          />
        ))}
        <div className="absolute bottom-5 right-5 flex gap-2.5">
          <button type="button" aria-label="Previous image" onClick={() => setI((i - 1 + images.length) % images.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur hover:bg-white hover:text-emerald">
            <Icon name="chevLeft" size={16} />
          </button>
          <button type="button" aria-label="Next image" onClick={() => setI((i + 1) % images.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur hover:bg-white hover:text-emerald">
            <Icon name="chevRight" size={16} />
          </button>
        </div>
        <p className="absolute bottom-6 left-6 font-serif text-[18px] text-white">
          {String(i + 1).padStart(2, '0')} <span className="text-white/50">/ {String(images.length).padStart(2, '0')}</span>
        </p>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-3">
        {images.map((src, k) => (
          <button key={src + k} type="button" onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} className={`overflow-hidden transition-opacity ${k === i ? 'opacity-100 ring-1 ring-gold ring-offset-2 ring-offset-cream' : 'opacity-55 hover:opacity-100'}`}>
            <Img sizes="20vw" src={src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Residence() {
  const { slug } = useParams();
  const idx = residences.findIndex((x) => x.slug === slug);
  const r = residences[idx];
  const { open } = useUI();
  const [plan, setPlan] = useState('ground');
  useDocumentTitle(r ? r.title : 'Not found');
  useHashScroll();
  if (!r) return <NotFound />;
  const next = residences[(idx + 1) % residences.length];
  const prev = residences[(idx - 1 + residences.length) % residences.length];

  return (
    <>
      <PageHero
        image={r.hero}
        tall
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: r.title }]}
        badge={r.status}
        title={[r.title.split(' at ')[0], `at ${r.title.split(' at ')[1]}`]}
        text={r.location}
        actions={
          <>
            <button type="button" className="pill-gold" onClick={() => open('enquire', { interest: r.title })}>
              Book a Private Viewing
            </button>
            <button type="button" className="pill-ghost-gold" onClick={() => open('callback', { interest: r.title })}>
              Request Brochure
            </button>
          </>
        }
      />
      <div id="header-sentinel" />

      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto grid max-w-container gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionTitle eyebrow="PROJECT" title={['Project', 'Overview.']} />
          <div>
            {r.overview.map((t, i) => (
              <p key={t} data-reveal className={i === 0 ? 'font-serif text-[24px] leading-[1.45] text-emerald lg:text-[28px]' : 'mt-6 text-[14.5px] leading-[1.8] text-body'}>
                {t}
              </p>
            ))}
            <dl className="mt-10 grid grid-cols-2 border-t border-hair sm:grid-cols-3">
              {[
                ['LOCATION', r.location],
                ['BUILT FORM', r.builtForm],
                ['CONFIGURATION', r.configuration],
                ['PLOT SIZE', r.plot],
                ['AREA', r.area],
                ['STATUS', r.status],
              ].map(([k, v]) => (
                <div key={k} data-reveal className="border-b border-hair py-4 pr-4">
                  <dt className="eyebrow !text-[9.5px] text-taupe">{k}</dt>
                  <dd className="mt-1 text-[13.5px] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {r.specs.map((s) => (
                <li key={s.label} className="group/spec flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-[4px] border border-hair px-2 py-4 text-center transition-all duration-200 hover:border-emerald hover:bg-beige/60">
                  <Icon name={s.icon} size={24} className="text-emerald group-hover/spec:text-gold" />
                  <span className="text-[9.5px] font-medium uppercase leading-[1.4] tracking-[0.06em] text-ink">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="LIFESTYLE" title={['Amenities', '& Comforts']} dark />
          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-white/[0.22] bg-white/[0.12] md:grid-cols-4">
            {r.amenities.map((a, i) => (
              <li key={a.label} data-reveal data-reveal-delay={(i % 4) * 80} className="group flex flex-col items-start gap-6 bg-night p-7 transition-colors duration-300 hover:bg-[#0a2c1f] lg:p-9">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/30 text-white transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
                  <Icon name={a.icon} size={20} />
                </span>
                <span className="font-serif text-[20px] leading-tight text-ivory">{a.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="floor-plans" className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="PLANNING" title={['Floor', 'Plans']} />
            <div role="tablist" aria-label="Floor plan level" className="flex flex-wrap gap-2">
              {r.floorPlans.map((fp) => (
                <button
                  key={fp.key}
                  role="tab"
                  type="button"
                  aria-selected={plan === fp.key}
                  onClick={() => setPlan(fp.key)}
                  className={`rounded-full px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${plan === fp.key ? 'bg-emerald text-white' : 'bg-beige text-emerald hover:bg-[#e0d8c1]'}`}
                >
                  {fp.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[8fr_4fr]">
            <div className="rounded-[14px] border border-hair bg-white/50 p-4 sm:p-8">
              <FloorPlan key={plan} level={plan} className="w-full animate-[fadein_.5s_ease]" />
            </div>
            <div>
              <p className="text-[14px] leading-[1.8] text-body">Plans are schematic and indicative only. Detailed, dimensioned drawings are shared during a private viewing.</p>
              <button type="button" className="pill-solid mt-8" onClick={() => open('enquire', { interest: r.title })}>
                Request Detailed Plans
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 pb-20 text-ink sm:px-8 lg:px-12 lg:pb-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="GALLERY" title={['Inside', r.code]} className="mb-10" />
          <Gallery images={r.gallery} title={r.title} />
        </div>
      </section>

      <section className="bg-forest px-5 py-20 sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto grid max-w-container gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTitle eyebrow="LOCATION" title={['Location &', 'Connectivity.']} dark />
            <p data-reveal className="mt-6 max-w-[440px] text-[14px] text-ivory/75">
              {r.title} sits in {r.location}, a short drive from the city’s business districts, schools and healthcare. Travel times are indicative.
            </p>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {r.nearby.map((n) => (
              <li key={n.place} data-reveal className="flex items-center justify-between gap-6 py-5">
                <span className="flex items-center gap-4 text-ivory">
                  <Icon name="pin" size={18} className="text-gold" />
                  <span className="font-serif text-[20px]">{n.place}</span>
                </span>
                <span className="eyebrow shrink-0 text-ivory/70">{n.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GetInTouch idPrefix={`res-${r.code}`} defaultInterest={r.title} withWatercolor={false} />

      <nav aria-label="More residences" className="grid border-t border-hair bg-cream text-ink sm:grid-cols-2">
        {[
          ['Previous residence', prev, 'chevLeft'],
          ['Next residence', next, 'chevRight'],
        ].map(([label, x, ic], k) => (
          <Link key={label} to={x.path} className={`group flex items-center gap-5 px-8 py-10 transition-colors hover:bg-beige lg:px-14 ${k ? 'justify-end text-right sm:border-l sm:border-hair' : ''}`}>
            {!k ? <Icon name={ic} size={20} className="text-emerald" /> : null}
            <span>
              <span className="eyebrow block text-taupe">{label}</span>
              <span className="mt-1 block font-serif text-[26px] text-emerald">{x.title}</span>
            </span>
            {k ? <Icon name={ic} size={20} className="text-emerald" /> : null}
          </Link>
        ))}
      </nav>
    </>
  );
}
