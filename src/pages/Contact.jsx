import PageHero from '../components/PageHero';
import Icon from '../components/Icons';
import useForm from '../components/forms/useForm';
import { TextField, TextArea, Consent, FormSuccess } from '../components/forms/Fields';
import useDocumentTitle from '../lib/useDocumentTitle';
import { brand, home, pages } from '../data/siteConfig';

function MapArt() {
  return (
    <svg viewBox="0 0 600 360" className="h-full w-full" aria-label="Stylised location map (illustrative)" role="img">
      <rect width="600" height="360" fill="#0A261B" />
      <g stroke="#1f4a37" strokeWidth="1">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 40} 0v360`} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 40}h600`} />
        ))}
      </g>
      <path d="M-10 250C120 220 200 280 320 200s220-40 300-90" fill="none" stroke="#2f6a50" strokeWidth="14" />
      <path d="M140 -10C170 100 150 200 210 370" fill="none" stroke="#2f6a50" strokeWidth="8" />
      <path d="M-10 250C120 220 200 280 320 200s220-40 300-90" fill="none" stroke="#E2A724" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="6 8" />
      <circle cx="320" cy="200" r="40" fill="#E2A724" fillOpacity=".12" />
      <circle cx="320" cy="200" r="9" fill="#E2A724" />
      <text x="338" y="186" fill="#F5EFE1" fontFamily="Montserrat" fontSize="11" letterSpacing="2">{brand.wordmark} HQ</text>
    </svg>
  );
}

export default function Contact() {
  const p = pages.contact;
  useDocumentTitle('Contact');
  const f = useForm(
    { name: '', phone: '', email: '', subject: '', message: '', consent: false },
    { name: 'name', phone: 'phone', email: 'email', message: 'message', consent: 'consent' },
  );
  return (
    <>
      <PageHero image={p.hero.image} title={p.hero.title} text={p.hero.text} crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <div id="header-sentinel" />
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-[110px]">
        <div className="mx-auto grid max-w-container gap-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <h2 className="h2 text-emerald">
              {p.formTitle[0]}
              <br />
              <span className="italic">{p.formTitle[1]}</span>
            </h2>
            <div className="mt-10">
              {f.status === 'done' ? (
                <FormSuccess onReset={f.reset} />
              ) : (
                <form noValidate onSubmit={f.onSubmit} className="grid gap-x-9 gap-y-5 sm:grid-cols-2">
                  <TextField id="ct-name" label="Full name" placeholder="Your name" autoComplete="off" value={f.values.name} onChange={f.set('name')} error={f.errors.name} />
                  <TextField id="ct-phone" label="Phone" type="tel" placeholder="+91 00000 00000" autoComplete="off" value={f.values.phone} onChange={f.set('phone')} error={f.errors.phone} />
                  <TextField id="ct-email" label="Email" type="email" placeholder="your@email.com" autoComplete="off" value={f.values.email} onChange={f.set('email')} error={f.errors.email} />
                  <TextField id="ct-subject" label="Subject" placeholder="Subject of your enquiry" autoComplete="off" value={f.values.subject} onChange={f.set('subject')} />
                  <div className="sm:col-span-2">
                    <TextArea id="ct-msg" label="Message" placeholder="Tell us how we can help…" value={f.values.message} onChange={f.set('message')} error={f.errors.message} />
                  </div>
                  <div className="sm:col-span-2">
                    <Consent id="ct-consent" text={home.contact.consent} checked={f.values.consent} onChange={f.set('consent')} error={f.errors.consent} />
                  </div>
                  <div className="pt-3 sm:col-span-2">
                    <button type="submit" className="pill-solid !px-10">
                      {f.status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          <aside className="self-start overflow-hidden rounded-[14px] bg-forest text-ivory">
            <div className="aspect-[5/3]">
              <MapArt />
            </div>
            <div className="space-y-7 p-8 lg:p-10">
              <div>
                <p className="eyebrow mb-2 text-gold">CORPORATE OFFICE</p>
                <address className="font-serif text-[20px] not-italic leading-[1.45]">
                  {brand.officeBlock.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              {[
                ['PHONE', brand.phone, brand.phoneHref, 'phone'],
                ['EMAIL', brand.email, `mailto:${brand.email}`, 'mail'],
                ['OFFICE HOURS', brand.hoursLong, null, 'clock'],
              ].map(([k, v, href, ic]) => (
                <div key={k} className="flex items-start gap-4 border-t border-white/10 pt-6">
                  <Icon name={ic} size={18} className="mt-1 text-gold" />
                  <div>
                    <p className="eyebrow text-ivory/60">{k}</p>
                    {href ? (
                      <a href={href} className="mt-1 block text-[14px] hover:text-gold">
                        {v}
                      </a>
                    ) : (
                      <p className="mt-1 text-[14px]">{v}</p>
                    )}
                  </div>
                </div>
              ))}
              <ul className="flex gap-4 border-t border-white/10 pt-6">
                {brand.socials.map((s) => (
                  <li key={s.key}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="text-white hover:text-gold">
                      <Icon name={s.key} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
