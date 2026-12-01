'use client';
import { useState } from 'react';
import { hireServices } from '@/data/services';
import { contact, socials, whatsappLink } from '@/data/site';
import HireForm from './HireForm';

// Service cards double as a selector for the form, so choosing a track is one click.
export default function HireExperience() {
  const [service, setService] = useState('');
  const wa = whatsappLink('Hi Timothy, I’d like to talk about a project.');

  const pick = (value) => {
    setService(value);
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="pb-24" aria-labelledby="services-title">
        <div className="shell">
          <h2 id="services-title" className="sr-only">Services</h2>
          <ul className="grid gap-px overflow-hidden rounded-[6px] border hairline bg-white/10 md:grid-cols-2">
            {hireServices.map((s, i) => {
              const on = service === s.value;
              return (
                <li key={s.value} className="bg-ink">
                  <button
                    type="button"
                    onClick={() => pick(s.value)}
                    aria-pressed={on}
                    className={`group flex h-full w-full flex-col gap-10 p-7 text-left transition-colors duration-500 md:p-10 ${on ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'}`}
                  >
                    <span className="flex items-center justify-between text-sm text-ash">
                      <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      <span className={`rounded-full border px-3 py-1 text-xs transition-colors ${on ? 'border-bone bg-bone text-ink' : 'border-white/15 group-hover:border-white/40'}`}>
                        {on ? 'Selected' : 'Choose'}
                      </span>
                    </span>
                    <span>
                      <span className="t-h3 block">{s.title}</span>
                      <span className="mt-3 block max-w-[46ch] text-ash">{s.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="inquiry" className="scroll-mt-28 border-t hairline py-[var(--section)]" aria-labelledby="inquiry-title">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="inquiry-title" className="t-h2">Tell me about it.</h2>
            <p className="mt-6 max-w-[38ch] text-ash">A few lines is enough. I read every message and reply personally.</p>

            <dl className="mt-14 space-y-8">
              {contact.email && (
                <div>
                  <dt className="t-small">Email</dt>
                  <dd className="mt-1"><a href={`mailto:${contact.email}`} className="link-u break-all text-bone">{contact.email}</a></dd>
                </div>
              )}
              {wa && (
                <div>
                  <dt className="t-small">WhatsApp</dt>
                  <dd className="mt-1"><a href={wa} target="_blank" rel="noopener noreferrer" className="link-u text-bone">Start a chat</a></dd>
                </div>
              )}
              <div>
                <dt className="t-small">Social</dt>
                <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {socials.filter((s) => s.url).map((s) => (
                    <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="link-u text-bone">{s.label}</a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <HireForm service={service} onServiceChange={setService} />
          </div>
        </div>
      </section>
    </>
  );
}
