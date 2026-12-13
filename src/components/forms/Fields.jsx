import { Link } from 'react-router-dom';
import Icon from '../Icons';

export function TextField({ id, label, type = 'text', value, onChange, error, dark = false, placeholder, autoComplete, className = '' }) {
  return (
    <label htmlFor={id} className={`block ${className}`}>
      {label ? <span className={`eyebrow mb-1 block ${dark ? 'text-ivory/60' : 'text-taupe'}`}>{label}</span> : null}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${dark ? 'field-dark' : 'field'} ${error ? 'field-error' : ''}`}
      />
      {error ? <span id={`${id}-err`} className={`err-msg ${dark ? '!text-[#ffb4a8]' : ''}`}>{error}</span> : null}
    </label>
  );
}

export function TextArea({ id, label, value, onChange, error, dark = false, placeholder, rows = 4 }) {
  return (
    <label htmlFor={id} className="block">
      {label ? <span className={`eyebrow mb-1 block ${dark ? 'text-ivory/60' : 'text-taupe'}`}>{label}</span> : null}
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`${dark ? 'field-dark' : 'field'} resize-none ${error ? 'field-error' : ''}`}
      />
      {error ? <span className={`err-msg ${dark ? '!text-[#ffb4a8]' : ''}`}>{error}</span> : null}
    </label>
  );
}

export function SelectField({ id, label, value, onChange, error, options, placeholder, dark = false }) {
  return (
    <label htmlFor={id} className="block">
      {label ? <span className={`eyebrow mb-1 block ${dark ? 'text-ivory/60' : 'text-taupe'}`}>{label}</span> : null}
      <select
        id={id}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        className={`${dark ? 'field-dark [&>option]:text-ink' : 'field'} chev-select cursor-pointer ${value ? '' : dark ? '!text-ivory/50' : '!text-taupe'} ${error ? 'field-error' : ''}`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error ? <span className={`err-msg ${dark ? '!text-[#ffb4a8]' : ''}`}>{error}</span> : null}
    </label>
  );
}

export function Consent({ id, checked, onChange, error, text, dark = false }) {
  const parts = text.split('Privacy Policy');
  return (
    <div>
      <label htmlFor={id} className={`flex cursor-pointer items-start gap-3 text-[11.5px] leading-[1.6] ${dark ? 'text-ivory/70' : 'text-body'}`}>
        <input id={id} type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" aria-invalid={!!error} />
        <span
          className={`mt-[3px] grid h-[14px] w-[14px] shrink-0 place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold ${
            checked ? 'border-emerald bg-emerald text-white' : dark ? 'border-white/40' : 'border-taupe/70'
          } ${error ? '!border-red-700' : ''}`}
          aria-hidden="true"
        >
          {checked ? <Icon name="check" size={11} strokeWidth={2.2} /> : null}
        </span>
        <span>
          {parts[0]}
          {parts.length > 1 ? (
            <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-gold">
              Privacy Policy
            </Link>
          ) : null}
          {parts[1]}
        </span>
      </label>
      {error ? <span className={`err-msg pl-[26px] ${dark ? '!text-[#ffb4a8]' : ''}`}>{error}</span> : null}
    </div>
  );
}

export function FormSuccess({ dark = false, title = 'Thank you.', text, onReset }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center py-8 text-center">
      <span className={`mb-5 grid h-14 w-14 place-items-center rounded-full border ${dark ? 'border-gold text-gold' : 'border-emerald text-emerald'}`}>
        <Icon name="check" size={24} />
      </span>
      <h3 className={`mb-2 font-serif text-[30px] ${dark ? 'text-ivory' : 'text-emerald'}`}>{title}</h3>
      <p className={`max-w-sm text-[13.5px] ${dark ? 'text-ivory/70' : 'text-body'}`}>
        {text || 'Your request has been noted. This is a local demo, so nothing was actually sent.'}
      </p>
      {onReset ? (
        <button type="button" onClick={onReset} className={`link-u mt-6 eyebrow ${dark ? 'text-gold' : 'text-emerald'}`}>
          Submit another
        </button>
      ) : null}
    </div>
  );
}
