import useForm from './forms/useForm';
import { TextField, SelectField, Consent, FormSuccess } from './forms/Fields';
import { enquiryRoles, home, interestOptions } from '../data/siteConfig';

/* Inline "Get in Touch" callback form — front-end only. */
export default function LeadForm({ idPrefix = 'lf', defaultInterest = '', cta = home.contact.cta }) {
  const f = useForm(
    { name: '', phone: '', email: '', role: '', interest: defaultInterest, consent: false },
    { name: 'name', phone: 'phone', email: 'email', role: 'required', interest: 'required', consent: 'consent' },
  );
  if (f.status === 'done') return <FormSuccess onReset={f.reset} />;
  return (
    <form noValidate onSubmit={f.onSubmit} className="mx-auto max-w-[680px]">
      <div className="grid gap-x-9 gap-y-4 sm:grid-cols-2">
        <TextField id={`${idPrefix}-name`} placeholder="Your name" autoComplete="off" value={f.values.name} onChange={f.set('name')} error={f.errors.name} />
        <TextField id={`${idPrefix}-phone`} type="tel" placeholder="+91 00000 00000" autoComplete="off" value={f.values.phone} onChange={f.set('phone')} error={f.errors.phone} />
        <TextField id={`${idPrefix}-email`} type="email" placeholder="Email address" autoComplete="off" value={f.values.email} onChange={f.set('email')} error={f.errors.email} />
        <SelectField id={`${idPrefix}-role`} placeholder="Enquiring as..." options={enquiryRoles} value={f.values.role} onChange={f.set('role')} error={f.errors.role} />
        <div className="sm:col-span-2">
          <SelectField id={`${idPrefix}-int`} placeholder="Interested in..." options={interestOptions} value={f.values.interest} onChange={f.set('interest')} error={f.errors.interest} />
        </div>
      </div>
      <div className="mt-7">
        <Consent id={`${idPrefix}-consent`} text={home.contact.consent} checked={f.values.consent} onChange={f.set('consent')} error={f.errors.consent} />
      </div>
      <div className="mt-9 text-center">
        <button type="submit" className="pill-solid !h-[46px] !px-10" disabled={f.status === 'sending'}>
          {f.status === 'sending' ? 'Sending…' : cta}
        </button>
      </div>
    </form>
  );
}
