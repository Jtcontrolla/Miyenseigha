'use client';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { hireServices, budgets, contactMethods } from '@/data/services';
import { contact, whatsappLink } from '@/data/site';
import { courses } from '@/data/courses';

// Inquiry form with real validation.
// Delivery: if NEXT_PUBLIC_FORM_ENDPOINT is configured, the inquiry is POSTed there as JSON and
// success is shown only on a 2xx response. Otherwise it opens the visitor's email app with the
// message prefilled — and says exactly that, rather than pretending it was sent.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const empty = { name: '', email: '', service: '', message: '', budget: '', method: 'Email' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.';
  if (!v.service) e.service = 'Choose the service you need.';
  if (v.message.trim().length < 20) e.message = 'Tell me a little more — at least 20 characters.';
  if (!v.method) e.method = 'Choose how you’d like me to reply.';
  return e;
}

const composeBody = (v) =>
  [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Service: ${hireServices.find((s) => s.value === v.service)?.title ?? v.service}`,
    v.budget && `Budget: ${v.budget}`,
    `Preferred contact: ${v.method}`,
    '',
    v.message,
  ]
    .filter((l) => l !== false && l !== undefined)
    .join('\n');

export default function HireForm({ service, onServiceChange }) {
  const params = useSearchParams();
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle' }); // idle | sending | sent | handoff | error
  const formRef = useRef(null);

  // Prefill from ?service= and ?course=
  useEffect(() => {
    const s = params.get('service');
    const course = courses.find((c) => c.slug === params.get('course'));
    if (hireServices.some((h) => h.value === s)) onServiceChange?.(s);
    setV((prev) => ({
      ...prev,
      service: hireServices.some((h) => h.value === s) ? s : prev.service,
      message: course && !prev.message ? `I’m interested in the course “${course.title}”. ` : prev.message,
    }));
  }, [params]);

  // Sync with the service cards outside the form.
  useEffect(() => {
    if (service && service !== v.service) setV((p) => ({ ...p, service }));
  }, [service]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k) => (e) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (k === 'service') onServiceChange?.(e.target.value);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(v));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    setTouched({ name: true, email: true, service: true, message: true, method: true });
    if (Object.keys(errs).length) {
      formRef.current.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const subject = `Project inquiry — ${hireServices.find((s) => s.value === v.service)?.title}`;

    if (ENDPOINT) {
      setStatus({ state: 'sending' });
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...v, subject, _subject: subject, _replyto: v.email }),
        });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        setStatus({ state: 'sent' });
        setV(empty);
        setTouched({});
      } catch {
        setStatus({ state: 'error' });
      }
      return;
    }

    // No backend configured: hand off to the visitor's email app.
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeBody(v))}`;
    setStatus({ state: 'handoff' });
  };

  const wa = whatsappLink(v.message ? composeBody(v) : 'Hi Timothy, I’d like to talk about a project.');

  const field = 'w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-bone placeholder:text-smoke outline-none transition-colors duration-300 focus:border-violet focus:bg-white/[0.05]';
  const border = (k) => (errors[k] && touched[k] ? 'border-[#ff6b6b]' : 'border-white/10');
  const Err = ({ k }) =>
    errors[k] && touched[k] ? (
      <p id={`${k}-err`} className="mt-2 text-sm text-[#ff8a8a]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k) => ({ 'aria-invalid': !!(errors[k] && touched[k]), 'aria-describedby': errors[k] && touched[k] ? `${k}-err` : undefined });

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-ash">Full name</label>
          <input id="name" name="name" autoComplete="name" value={v.name} onChange={set('name')} onBlur={blur('name')} className={`${field} ${border('name')}`} {...aria('name')} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-ash">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={set('email')} onBlur={blur('email')} className={`${field} ${border('email')}`} {...aria('email')} />
          <Err k="email" />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-sm text-ash">Service required</label>
        <select id="service" name="service" value={v.service} onChange={set('service')} onBlur={blur('service')} className={`${field} ${border('service')} appearance-none`} {...aria('service')}>
          <option value="" className="bg-carbon">Choose a service</option>
          {hireServices.map((s) => (
            <option key={s.value} value={s.value} className="bg-carbon">{s.title}</option>
          ))}
        </select>
        <Err k="service" />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-ash">Project or inquiry</label>
        <textarea id="message" name="message" rows={6} value={v.message} onChange={set('message')} onBlur={blur('message')} placeholder="What are you building, and where do you need help?" className={`${field} ${border('message')} resize-y`} {...aria('message')} />
        <Err k="message" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="mb-2 block text-sm text-ash">Budget range <span className="text-smoke">(optional)</span></label>
          <select id="budget" name="budget" value={v.budget} onChange={set('budget')} className={`${field} border-white/10 appearance-none`}>
            <option value="" className="bg-carbon">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-carbon">{b}</option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className="mb-2 block text-sm text-ash">Preferred contact method</legend>
          <div className="flex flex-wrap gap-2">
            {contactMethods.map((m) => (
              <label key={m} className={`cursor-pointer rounded-full border px-4 py-3 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-violet ${v.method === m ? 'border-bone bg-bone text-ink' : 'border-white/10 text-bone/80 hover:border-white/30'}`}>
                <input type="radio" name="method" value={m} checked={v.method === m} onChange={set('method')} className="sr-only" />
                {m}
              </label>
            ))}
          </div>
          <Err k="method" />
        </fieldset>
      </div>

      <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={status.state === 'sending'} className="btn btn-solid h-14 justify-center px-8 text-base disabled:opacity-60">
          {status.state === 'sending' ? 'Sending…' : ENDPOINT ? 'Send inquiry' : 'Send inquiry by email'}
        </button>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-line h-14 justify-center px-8 text-base">
            Message on WhatsApp
          </a>
        )}
      </div>
      {!ENDPOINT && status.state === 'idle' && (
        <p className="t-small">This opens your email app with your message ready to send to {contact.email}.</p>
      )}

      <div aria-live="polite">
        <AnimatePresence>
          {status.state !== 'idle' && status.state !== 'sending' && (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`rounded-xl border p-4 text-sm ${status.state === 'error' ? 'border-[#ff6b6b]/40 text-[#ff9b9b]' : 'border-white/15 text-bone/85'}`}>
              {status.state === 'sent' && 'Inquiry sent. I’ll reply within a few working days.'}
              {status.state === 'handoff' && (
                <>Your email app should now be open with the inquiry ready — press send there to deliver it. If nothing opened, email <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a> directly.</>
              )}
              {status.state === 'error' && (
                <>The inquiry couldn’t be sent. Check your connection and try again, or email <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.</>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
