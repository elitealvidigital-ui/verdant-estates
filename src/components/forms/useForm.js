import { useState } from 'react';

/*
 * Front-end only form state. Nothing is ever sent anywhere: no fetch, no
 * webhook, no mailto, no storage. Submitting validates locally and swaps in a
 * confirmation view.
 */
const rules = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
  phone: (v) => (/^(\+?91[\s-]?)?[0-9][0-9\s-]{8,12}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 10 ? '' : 'Please enter a valid 10-digit phone number.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
  required: (v) => (String(v).trim() ? '' : 'Please choose an option.'),
  message: (v) => (v.trim().length >= 5 ? '' : 'Please add a short message.'),
  consent: (v) => (v ? '' : 'Please accept to continue.'),
};

export default function useForm(initial, schema) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const set = (key) => (e) => {
    const v = e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e;
    setValues((s) => ({ ...s, [key]: v }));
    if (errors[key]) setErrors((s) => ({ ...s, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    Object.entries(schema).forEach(([key, rule]) => {
      const msg = rules[rule](values[key] ?? '');
      if (msg) next[key] = msg;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault(); // demo build: never submit anywhere
    if (!validate()) return;
    setStatus('sending');
    window.setTimeout(() => setStatus('done'), 650); // purely visual
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setStatus('idle');
  };

  return { values, errors, status, set, onSubmit, reset };
}
