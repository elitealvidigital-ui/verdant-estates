import { Link, useParams } from 'react-router-dom';
import Img from '../components/Img';
import PageHero from '../components/PageHero';
import Icon from '../components/Icons';
import { SectionTitle } from '../components/Blocks';
import useForm from '../components/forms/useForm';
import { TextField, Consent, FormSuccess } from '../components/forms/Fields';
import NotFound from './NotFound';
import useDocumentTitle from '../lib/useDocumentTitle';
import { getLenis } from '../lib/smooth';
import { useUI } from '../context/UIContext';
import { home, retreats } from '../data/siteConfig';

function RegisterForm({ name }) {
  const f = useForm({ name: '', phone: '', email: '', consent: false }, { name: 'name', phone: 'phone', email: 'email', consent: 'consent' });
  if (f.status === 'done') return <FormSuccess dark title="You're on the list." text={`We'll share ${name} updates as soon as they're ready. (Local demo — nothing was sent.)`} onReset={f.reset} />;
  return (
    <form noValidate onSubmit={f.onSubmit} className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
      <TextField dark id="reg-name" placeholder="Your name" autoComplete="off" value={f.values.name} onChange={f.set('name')} error={f.errors.name} />
      <TextField dark id="reg-phone" type="tel" placeholder="+91 00000 00000" autoComplete="off" value={f.values.phone} onChange={f.set('phone')} error={f.errors.phone} />
      <TextField dark id="reg-email" type="email" placeholder="Email address" autoComplete="off" value={f.values.email} onChange={f.set('email')} error={f.errors.email} />
      <div className="sm:col-span-3">
        <Consent dark id="reg-consent" text={home.contact.consent} checked={f.values.consent} onChange={f.set('consent')} error={f.errors.consent} />
      </div>
      <div className="sm:col-span-3">
        <button type="submit" className="pill-gold mt-3">
          {f.status === 'sending' ? 'Sending…' : 'Stay Updated'}
        </button>
      </div>
    </form>
  );
}

export default function Retreat() {
  const { slug } = useParams();
  const r = retreats.find((x) => x.slug === slug);
  const { open } = useUI();
  useDocumentTitle(r ? `${r.name} — Upcoming` : 'Not found');
  if (!r) return <NotFound />;
  const others = retreats.filter((x) => x.slug !== r.slug);
  const toRegister = () => {
    const el = document.getElementById('register');
    const l = getLenis();
    if (l && el) l.scrollTo(el, { offset: -80, duration: 1.4 });
  };

  return (
    <>
      <PageHero
        image={r.hero}
        tall
        align="center"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Upcoming Projects', to: '/upcoming-projects' }, { label: r.name }]}
        badge="Coming Soon"
        title={r.name}
        text={r.heroDesc}
        actions={
          <>
            <button type="button" className="pill-gold" onClick={toRegister}>
              Stay Updated
            </button>
            <button type="button" className="pill-ghost-gold" onClick={() => open('enquire', { interest: `${r.name} (Upcoming)` })}>
              Download Brochure
            </button>
          </>
        }
      />
      <div id="header-sentinel" />

      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto grid max-w-container gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionTitle eyebrow={r.region} title={['About the', 'Project.']} />
          <div>
            {r.about.map((t, i) => (
              <p key={t} data-reveal className={i === 0 ? 'font-serif text-[24px] leading-[1.45] text-emerald lg:text-[28px]' : 'mt-6 text-[14.5px] leading-[1.8] text-body'}>
                {t}
              </p>
            ))}
            <dl className="mt-10 grid grid-cols-2 border-t border-hair sm:grid-cols-4">
              {r.facts.map(([k, v]) => (
                <div key={k} data-reveal className="border-b border-hair py-4 pr-4">
                  <dt className="eyebrow !text-[9.5px] text-taupe">{k}</dt>
                  <dd className="mt-1 font-serif text-[20px] text-emerald">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="HIGHLIGHTS" title={['Key', 'Highlights.']} dark />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {r.highlights.map((h, i) => (
              <article key={h.title} data-reveal data-reveal-delay={i * 90} className="group rounded-[14px] border border-white/[0.22] p-7 transition-colors duration-300 hover:border-gold/70">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/30 text-white transition-colors group-hover:border-gold group-hover:text-gold">
                  <Icon name={h.icon} size={20} />
                </span>
                <h3 className="mt-8 font-serif text-[22px] text-ivory">{h.title}</h3>
                <p className="mt-2 text-[13px] text-ivory/70">{h.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto grid max-w-container items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal className="overflow-hidden">
            <Img sizes="(min-width: 1024px) 50vw, 100vw" src={r.card} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div>
            <SectionTitle eyebrow="WHY" title={['Why', `${r.name}?`]} />
            <ul className="mt-8 space-y-5">
              {r.why.map((w, i) => (
                <li key={w} data-reveal className="flex gap-5 border-b border-hair pb-5">
                  <span className="font-serif text-[22px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pt-1 text-[14.5px] text-body">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="register" className="bg-forest px-5 py-20 sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="BE THE FIRST TO KNOW" title={['Register For', 'Updates.']} dark className="mb-12" />
          <RegisterForm name={r.name} />
        </div>
      </section>

      <section className="bg-cream px-5 py-16 text-ink sm:px-8 lg:px-12">
        <div className="mx-auto max-w-container">
          <p className="eyebrow mb-6 text-taupe">MORE RETREATS</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={o.path} className="group block">
                <div className="overflow-hidden">
                  <Img sizes="(min-width: 640px) 33vw, 100vw" src={o.card} alt="" loading="lazy" className="img-zoom aspect-[4/3] w-full object-cover" />
                </div>
                <p className="mt-3 font-serif text-[22px] text-emerald">{o.name}</p>
                <p className="eyebrow !text-[9.5px] text-taupe">{o.region}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
