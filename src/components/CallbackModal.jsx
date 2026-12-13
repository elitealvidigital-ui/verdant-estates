import Modal from './Modal';
import useForm from './forms/useForm';
import { TextField, SelectField, FormSuccess } from './forms/Fields';
import { brand, callTimes, interestOptions } from '../data/siteConfig';
import { useUI } from '../context/UIContext';
import { Link } from 'react-router-dom';

export default function CallbackModal() {
  const { modal, close, modalProps } = useUI();
  const open = modal === 'callback';
  const f = useForm(
    { name: '', phone: '', time: '', interest: modalProps.interest || '' },
    { name: 'name', phone: 'phone', time: 'required' },
  );
  const handleClose = () => {
    close();
    if (f.status === 'done') setTimeout(f.reset, 350);
  };
  return (
    <Modal open={open} onClose={handleClose} labelledBy="cb-title" panelClass="max-w-[470px] rounded-[6px] bg-forest text-ivory shadow-panel">
      <div className="px-7 pb-8 pt-9 sm:px-10">
        {f.status === 'done' ? (
          <FormSuccess dark title="We'll call you soon." onReset={f.reset} />
        ) : (
          <form noValidate onSubmit={f.onSubmit}>
            <p className="eyebrow mb-2 text-gold">{brand.name.toUpperCase()}</p>
            <h2 id="cb-title" className="mb-6 font-serif text-[30px] leading-tight text-ivory">
              Request a callback
            </h2>
            <div className="space-y-3">
              <TextField dark id="cb-name" placeholder="Your name" autoComplete="off" value={f.values.name} onChange={f.set('name')} error={f.errors.name} />
              <TextField dark id="cb-phone" type="tel" placeholder="+91 00000 00000" autoComplete="off" value={f.values.phone} onChange={f.set('phone')} error={f.errors.phone} />
              <SelectField dark id="cb-time" placeholder="Preferred time to call…" options={callTimes} value={f.values.time} onChange={f.set('time')} error={f.errors.time} />
              <SelectField dark id="cb-interest" placeholder="Interested in…" options={interestOptions} value={f.values.interest} onChange={f.set('interest')} />
            </div>
            <div className="mt-7 flex items-center justify-between gap-4">
              <p className="text-[10.5px] leading-snug text-ivory/60">
                By submitting you agree to our{' '}
                <Link to="/privacy-policy" onClick={handleClose} className="underline underline-offset-2 hover:text-gold">
                  privacy policy
                </Link>
                .
              </p>
              <button type="submit" className="pill-gold shrink-0 !h-10 !px-6" disabled={f.status === 'sending'}>
                {f.status === 'sending' ? 'Sending…' : 'Submit'}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
