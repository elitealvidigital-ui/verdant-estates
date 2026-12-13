import { Link } from 'react-router-dom';
import Img from './Img';
import Modal from './Modal';
import useForm from './forms/useForm';
import { TextField, SelectField, TextArea, Consent, FormSuccess } from './forms/Fields';
import { brand, enquiryRoles, interestOptions, home } from '../data/siteConfig';
import { useUI } from '../context/UIContext';

export default function EnquireModal() {
  const { modal, close, modalProps } = useUI();
  const open = modal === 'enquire';
  const f = useForm(
    { name: '', phone: '', email: '', role: '', interest: modalProps.interest || '', message: '', consent: false },
    { name: 'name', phone: 'phone', email: 'email', role: 'required', interest: 'required', consent: 'consent' },
  );
  const handleClose = () => {
    close();
    if (f.status === 'done') setTimeout(f.reset, 350);
  };
  return (
    <Modal open={open} onClose={handleClose} labelledBy="enq-title" panelClass="max-w-[980px] overflow-hidden rounded-[6px] bg-cream text-ink shadow-panel">
      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden min-h-full overflow-hidden bg-deep md:block">
          <Img sizes="440px" loading="lazy" src={home.hero.images.interior} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-9 text-ivory">
            <p className="eyebrow mb-3 text-gold">PRIVATE VIEWINGS</p>
            <p className="font-serif text-[34px] leading-[1.1]">
              Visit a residence,
              <br />
              <span className="italic text-gold">at your own pace.</span>
            </p>
            <p className="mt-4 max-w-xs text-[12.5px] text-ivory/70">{brand.hoursLong}</p>
          </div>
        </div>
        <div className="px-7 pb-9 pt-10 sm:px-10">
          {f.status === 'done' ? (
            <FormSuccess onReset={f.reset} />
          ) : (
            <form noValidate onSubmit={f.onSubmit}>
              <p className="eyebrow mb-2 text-taupe">ENQUIRE NOW</p>
              <h2 id="enq-title" className="mb-6 font-serif text-[34px] leading-tight text-emerald">
                Tell us what you're looking for.
              </h2>
              <div className="grid gap-x-7 gap-y-3 sm:grid-cols-2">
                <TextField id="enq-name" placeholder="Your name" autoComplete="off" value={f.values.name} onChange={f.set('name')} error={f.errors.name} />
                <TextField id="enq-phone" type="tel" placeholder="+91 00000 00000" autoComplete="off" value={f.values.phone} onChange={f.set('phone')} error={f.errors.phone} />
                <TextField id="enq-email" type="email" placeholder="Email address" autoComplete="off" value={f.values.email} onChange={f.set('email')} error={f.errors.email} />
                <SelectField id="enq-role" placeholder="Enquiring as..." options={enquiryRoles} value={f.values.role} onChange={f.set('role')} error={f.errors.role} />
                <div className="sm:col-span-2">
                  <SelectField id="enq-int" placeholder="Interested in..." options={interestOptions} value={f.values.interest} onChange={f.set('interest')} error={f.errors.interest} />
                </div>
                <div className="sm:col-span-2">
                  <TextArea id="enq-msg" rows={2} placeholder="Anything else? (optional)" value={f.values.message} onChange={f.set('message')} />
                </div>
              </div>
              <div className="mt-5">
                <Consent id="enq-consent" text={home.contact.consent} checked={f.values.consent} onChange={f.set('consent')} error={f.errors.consent} />
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button type="submit" className="pill-solid" disabled={f.status === 'sending'}>
                  {f.status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                </button>
                <Link to="/contact" onClick={handleClose} className="link-u eyebrow text-emerald">
                  Visit contact page →
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
}
