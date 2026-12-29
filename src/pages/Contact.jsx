import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Clock, Loader2, Mail, MessageSquareText, Phone, Send } from 'lucide-react';
import Seo from '@/components/Seo';
import { MapCard } from '@/components/Illustrations';
import { Crumbs, Eyebrow, Spray } from '@/components/ui';
import { site } from '@/config/site';
import { fieldAria } from '@/lib/fieldAria';
import { useOpenNow } from '@/lib/hooks';
import { submitForm } from '@/lib/submitForm';
import { isEmail, isPhone, required } from '@/lib/validate';

const TOPICS = ['A question about a service', 'I’m already a customer', 'Change or pause my visits', 'Something else'];
const empty = { name: '', email: '', phone: '', topic: '', message: '' };

function validate(d) {
  const e = {};
  if (!required(d.name)) e.name = 'Enter your name.';
  if (!isEmail(d.email)) e.email = 'Enter a valid email address.';
  if (d.phone.trim() && !isPhone(d.phone)) e.phone = 'Enter a 10-digit phone number, or leave it blank.';
  if (!required(d.topic)) e.topic = 'Choose what your message is about.';
  if (d.message.trim().length < site.formSettings.minMessageLength) e.message = `Write at least ${site.formSettings.minMessageLength} characters.`;
  return e;
}

function Err({ id, msg }) {
  if (!msg) return null;
  return (
    <p id={`${id}-error`} className="error-text">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {msg}
    </p>
  );
}

export default function Contact() {
  const [d, setD] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const doneRef = useRef(null);
  const { open, today } = useOpenNow(site.hours, site.timeZone);

  const set = (k) => (e) => {
    setD((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate(d);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submitForm('contact', d);
      setStatus('done');
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Seo
        title="Contact"
        description={`Call, text or email NancyKJ LLC in Sandusky, Ohio. ${site.phoneDisplay} · ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}.`}
      />

      <section aria-labelledby="contact-title" className="pb-16 pt-10 md:pt-14">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            {/* Left: reach us directly */}
            <div className="on-dark relative flex flex-col overflow-hidden rounded-[30px] p-7 sm:p-10">
              <Spray className="pointer-events-none absolute -bottom-8 -right-8 h-60 w-60 -scale-x-100 opacity-25" arcs={6} />
              <Eyebrow className="text-mist">Contact</Eyebrow>
              <h1 id="contact-title" className="mt-4 text-headline">
                Say hello.
              </h1>
              <p className="mt-4 max-w-md text-[1.08rem] text-mist">
                Questions, schedule changes or a quick word about your lawn. For a new quote, the{' '}
                <Link to="/quote" className="font-bold text-dandelion underline decoration-2 underline-offset-4 hover:text-butter">
                  lawn planner
                </Link>{' '}
                is quicker.
              </p>

              <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
                <a href={site.phoneHref} className="ticket group rounded-[18px] bg-dandelion p-5 text-bay" style={{ '--notch': '10px' }}>
                  <Phone className="h-6 w-6" aria-hidden="true" />
                  <span className="mt-4 block text-[0.8rem] font-bold uppercase tracking-tag">Tap to call</span>
                  <span className="mt-1 block font-display text-[1.45rem] leading-tight">{site.phoneDisplay}</span>
                </a>
                <a href={site.smsHref} className="ticket group rounded-[18px] bg-bay-2 p-5 hover:bg-line-dark" style={{ '--notch': '10px' }}>
                  <MessageSquareText className="h-6 w-6 text-dandelion" aria-hidden="true" />
                  <span className="mt-4 block text-[0.8rem] font-bold uppercase tracking-tag text-mist">Tap to text</span>
                  <span className="mt-1 block font-display text-[1.45rem] leading-tight">Send a text</span>
                </a>
                <a href={site.emailHref} className="ticket group rounded-[18px] bg-bay-2 p-5 hover:bg-line-dark sm:col-span-2" style={{ '--notch': '10px' }}>
                  <span className="flex items-center gap-3">
                    <Mail className="h-6 w-6 shrink-0 text-dandelion" aria-hidden="true" />
                    <span className="text-[0.8rem] font-bold uppercase tracking-tag text-mist">Tap to email</span>
                  </span>
                  <span className="mt-2 block break-all font-semibold group-hover:text-dandelion">{site.email}</span>
                </a>
              </div>

              <div className="relative mt-8 rounded-[18px] border-2 border-line-dark p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 font-sans text-[1.05rem] font-bold">
                    <Clock className="h-5 w-5 text-dandelion" aria-hidden="true" /> Office hours
                  </h2>
                  <span className={`rounded-full px-3 py-1 text-[0.82rem] font-bold ${open ? 'bg-dandelion text-bay' : 'bg-bay-2 text-mist'}`}>
                    {open ? 'Open now' : 'Closed now'}
                  </span>
                </div>
                <dl className="mt-4 space-y-2">
                  {site.hours.map((h) => {
                    const isToday = today && today.label === h.label;
                    return (
                      <div key={h.label} className={`flex justify-between gap-4 border-b border-dashed border-line-dark pb-2 last:border-0 ${isToday ? 'font-bold text-butter' : 'text-mist'}`}>
                        <dt>
                          {h.label}
                          {isToday && <span className="sr-only"> (today)</span>}
                        </dt>
                        <dd>{h.value}</dd>
                      </div>
                    );
                  })}
                </dl>
                <p className="mt-3 text-[0.9rem] text-mist">Texts and emails sent after hours are answered the next business day.</p>
              </div>
            </div>

            {/* Right: short message form */}
            <div className="rounded-[30px] border-2 border-bay bg-cream p-7 sm:p-10">
              {status === 'done' ? (
                <div role="status" className="flex h-full flex-col justify-center py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-clover" aria-hidden="true" />
                  <h2 ref={doneRef} tabIndex={-1} className="mt-5 text-title outline-none">
                    Message received.
                  </h2>
                  <p className="mx-auto mt-3 max-w-sm text-muted">
                    Thanks, {d.name.split(' ')[0]}. {site.formSettings.replyPromise} We’ll reply to {d.email}.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setD(empty);
                        setStatus('idle');
                      }}
                      className="btn-ghost text-bay hover:bg-bay hover:text-butter"
                    >
                      Send another
                    </button>
                    <Link to="/" className="btn-bay">
                      Back to home <ArrowRight className="arrow" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} aria-labelledby="form-title">
                  <h2 id="form-title" className="font-display text-[1.8rem] leading-tight">
                    Send a message
                  </h2>
                  <p className="mt-2 text-muted">{site.formSettings.replyPromise}</p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="name" className="label">
                        Name
                      </label>
                      <input className="input" autoComplete="name" value={d.name} onChange={set('name')} {...fieldAria('name', errors.name)} />
                      <Err id="name" msg={errors.name} />
                    </div>
                    <div>
                      <label htmlFor="email" className="label">
                        Email
                      </label>
                      <input className="input" type="email" autoComplete="email" value={d.email} onChange={set('email')} {...fieldAria('email', errors.email)} />
                      <Err id="email" msg={errors.email} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="label">
                        Phone <span className="font-normal text-muted">(optional)</span>
                      </label>
                      <input className="input" type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={set('phone')} {...fieldAria('phone', errors.phone)} />
                      <Err id="phone" msg={errors.phone} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="topic" className="label">
                        What’s it about?
                      </label>
                      <select className="input appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%2314313A%22%20stroke-width=%222.5%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-12" value={d.topic} onChange={set('topic')} {...fieldAria('topic', errors.topic)}>
                        <option value="">Choose one…</option>
                        {TOPICS.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      <Err id="topic" msg={errors.topic} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="label">
                        Message
                      </label>
                      <textarea className="input" rows={5} value={d.message} onChange={set('message')} {...fieldAria('message', errors.message)} />
                      <Err id="message" msg={errors.message} />
                    </div>
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="error-text mt-5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> That didn’t send. Please try again or call {site.phoneDisplay}.
                    </p>
                  )}

                  <button type="submit" className="btn-bay mt-8 w-full sm:w-auto" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message <Send aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="pb-20 md:pb-28">
        <div className="frame grid gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
          <div>
            <Eyebrow className="text-clay">Where we’re based</Eyebrow>
            <h2 id="map-title" className="mt-4 text-title">
              Peterson Lane, Sandusky.
            </h2>
            <address className="mt-4 not-italic text-[1.1rem] text-muted">
              {site.legalName}
              <br />
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postal}
            </address>
            <p className="mt-4 text-muted">We come to you. This is our base, not a walk-in office, so call or text before stopping by.</p>
          </div>
          <MapCard className="aspect-[16/10] w-full" />
        </div>
      </section>
    </>
  );
}
