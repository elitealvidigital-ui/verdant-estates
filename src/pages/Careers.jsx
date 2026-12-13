import { useState } from 'react';
import PageHero from '../components/PageHero';
import Icon from '../components/Icons';
import { SectionTitle } from '../components/Blocks';
import useForm from '../components/forms/useForm';
import { TextField, SelectField, TextArea, Consent, FormSuccess } from '../components/forms/Fields';
import useDocumentTitle from '../lib/useDocumentTitle';
import { getLenis } from '../lib/smooth';
import { home, pages } from '../data/siteConfig';

export default function Careers() {
  const p = pages.careers;
  useDocumentTitle('Careers');
  const [openRole, setOpenRole] = useState(null);
  const f = useForm(
    { name: '', email: '', phone: '', role: '', message: '', consent: false },
    { name: 'name', email: 'email', phone: 'phone', role: 'required', message: 'message', consent: 'consent' },
  );
  const apply = (title) => {
    f.set('role')(title);
    const el = document.getElementById('apply');
    const l = getLenis();
    if (l && el) l.scrollTo(el, { offset: -80, duration: 1.3 });
  };
  return (
    <>
      <PageHero image={p.hero.image} crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]} eyebrow={p.hero.eyebrow} title={p.hero.title} text={p.hero.text} />
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="LIFE AT THE STUDIO" title={['Join a Team That', 'Builds for the Future']} align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {p.perks.map((k, i) => (
              <article key={k.title} data-reveal data-reveal-delay={i * 90} className="group rounded-[4px] border border-hair p-7 transition-all duration-300 hover:border-emerald hover:bg-beige/50">
                <Icon name={k.icon} size={26} className="text-emerald transition-colors group-hover:text-gold" />
                <h3 className="mt-8 font-serif text-[22px] text-emerald">{k.title}</h3>
                <p className="mt-2 text-[13px] text-body">{k.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-container">
          <SectionTitle eyebrow="OPEN ROLES" title={['Current', 'Openings']} dark />
          <ul className="mt-12 border-t border-white/15">
            {p.roles.map((r) => {
              const on = openRole === r.title;
              return (
                <li key={r.title} className="border-b border-white/15">
                  <button type="button" aria-expanded={on} onClick={() => setOpenRole(on ? null : r.title)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                    <span>
                      <span className="block font-serif text-[24px] text-ivory lg:text-[28px]">{r.title}</span>
                      <span className="eyebrow mt-1 block text-ivory/60">
                        {r.dept} · {r.type}
                      </span>
                    </span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-transform duration-300 ${on ? 'rotate-45 border-gold text-gold' : ''}`}>
                      <Icon name="close" size={14} className="rotate-45" />
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-6 pb-8">
                        <p className="max-w-[560px] text-[13.5px] text-ivory/75">
                          A placeholder role description for the demo build. In a live site this would list responsibilities, experience and how the role works day to day.
                        </p>
                        <button type="button" className="pill-gold" onClick={() => apply(r.title)} tabIndex={on ? 0 : -1}>
                          Apply for this role
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section id="apply" className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto max-w-[760px]">
          <SectionTitle eyebrow="APPLY" title={['Start Your Journey', 'With Us!']} align="center" />
          <div className="mt-12">
            {f.status === 'done' ? (
              <FormSuccess title="Application noted." onReset={f.reset} />
            ) : (
              <form noValidate onSubmit={f.onSubmit} className="grid gap-x-9 gap-y-4 sm:grid-cols-2">
                <TextField id="car-name" placeholder="Full name" autoComplete="off" value={f.values.name} onChange={f.set('name')} error={f.errors.name} />
                <TextField id="car-email" type="email" placeholder="Email address" autoComplete="off" value={f.values.email} onChange={f.set('email')} error={f.errors.email} />
                <TextField id="car-phone" type="tel" placeholder="+91 00000 00000" autoComplete="off" value={f.values.phone} onChange={f.set('phone')} error={f.errors.phone} />
                <SelectField id="car-role" placeholder="Role you're applying for" options={[...p.roles.map((r) => r.title), 'General application']} value={f.values.role} onChange={f.set('role')} error={f.errors.role} />
                <div className="sm:col-span-2">
                  <TextArea id="car-msg" placeholder="Tell us a little about yourself and link to your portfolio" value={f.values.message} onChange={f.set('message')} error={f.errors.message} />
                </div>
                <div className="sm:col-span-2">
                  <Consent id="car-consent" text={home.contact.consent} checked={f.values.consent} onChange={f.set('consent')} error={f.errors.consent} />
                </div>
                <div className="pt-4 text-center sm:col-span-2">
                  <button type="submit" className="pill-solid !px-10">
                    {f.status === 'sending' ? 'Sending…' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
