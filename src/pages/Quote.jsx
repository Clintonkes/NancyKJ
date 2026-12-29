import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Loader2, Pencil, Phone, Sprout } from 'lucide-react';
import Seo from '@/components/Seo';
import { MonthStrip, ServiceGlyph } from '@/components/Illustrations';
import { Crumbs, Eyebrow, Spray } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { fieldAria } from '@/lib/fieldAria';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required } from '@/lib/validate';

/* ── Questions ───────────────────────────────────────────── */

const OPTIONS = {
  property: [
    { v: 'house', label: 'Single-family home' },
    { v: 'duplex', label: 'Duplex or townhome' },
    { v: 'rental', label: 'Rental I manage' },
    { v: 'business', label: 'Business, church or HOA' },
  ],
  areas: [
    { v: 'front', label: 'Front yard' },
    { v: 'back', label: 'Backyard' },
    { v: 'side', label: 'Side yard' },
    { v: 'treelawn', label: 'Tree lawn (strip by the curb)' },
  ],
  size: [
    { v: 'small', label: 'Small', hint: 'Under ⅛ acre · a typical city lot' },
    { v: 'medium', label: 'Medium', hint: '⅛ to ¼ acre · most subdivision lots' },
    { v: 'large', label: 'Large', hint: '¼ to ½ acre · corner or double lots' },
    { v: 'xl', label: 'Half an acre or more', hint: 'Room for a riding mower' },
    { v: 'unsure', label: 'Not sure', hint: 'We’ll measure on the walk-through' },
  ],
  condition: [
    { v: 'kept', label: 'Kept up', hint: 'Mown recently, needs maintaining' },
    { v: 'behind', label: 'A little behind', hint: 'Missed a couple of cuts' },
    { v: 'overgrown', label: 'Overgrown', hint: 'Shin-high or untouched for weeks' },
    { v: 'thin', label: 'Thin or patchy', hint: 'More soil showing than you’d like' },
  ],
  issues: [
    { v: 'bare', label: 'Bare or thin patches' },
    { v: 'weeds', label: 'Dandelions, clover or crabgrass' },
    { v: 'leaves', label: 'Heavy leaf drop from big trees' },
    { v: 'compacted', label: 'Hard ground or standing water' },
    { v: 'spongy', label: 'Spongy, thatchy feel underfoot' },
    { v: 'dog', label: 'Dog spots' },
    { v: 'salt', label: 'Salt damage by the drive or walk' },
    { v: 'shade', label: 'Shady areas that won’t fill in' },
  ],
  features: [
    { v: 'gate', label: 'Gate to get through' },
    { v: 'slope', label: 'Slope or hill' },
    { v: 'beds', label: 'Lots of beds to trim around' },
    { v: 'play', label: 'Play set, pool or shed' },
  ],
  frequency: [
    { v: 'weekly', label: 'Weekly', hint: 'Best for spring and fall growth' },
    { v: 'biweekly', label: 'Every other week', hint: 'Works for slower or shady lawns' },
    { v: 'once', label: 'Just a one-time cut', hint: 'A catch-up or before an event' },
  ],
  start: [
    { v: 'asap', label: 'As soon as possible' },
    { v: 'season', label: 'Next time it’s in season' },
    { v: 'spring', label: 'Spring' },
    { v: 'flexible', label: 'I’m flexible' },
  ],
  contactPref: [
    { v: 'call', label: 'Call' },
    { v: 'text', label: 'Text' },
    { v: 'email', label: 'Email' },
  ],
};

const labelOf = (key, v) => OPTIONS[key]?.find((o) => o.v === v)?.label ?? '';
const svc = (slug) => services.find((s) => s.slug === slug);

const STEPS = [
  { key: 'yard', title: 'The yard', short: 'Yard' },
  { key: 'lawn', title: 'The lawn today', short: 'Lawn' },
  { key: 'work', title: 'The work', short: 'Work' },
  { key: 'you', title: 'About you', short: 'You' },
  { key: 'review', title: 'Review & send', short: 'Send' },
];

const initial = {
  property: '',
  areas: [],
  size: '',
  condition: '',
  issues: [],
  features: [],
  dog: '',
  services: [],
  frequency: '',
  start: '',
  name: '',
  phone: '',
  email: '',
  street: '',
  zip: '',
  contactPref: 'call',
  notes: '',
};

function validate(step, d) {
  const e = {};
  if (step === 0) {
    if (!required(d.property)) e.property = 'Choose the kind of property.';
    if (!required(d.areas)) e.areas = 'Pick at least one area of the yard.';
    if (!required(d.size)) e.size = 'Choose a rough size, or “Not sure”.';
  }
  if (step === 1) {
    if (!required(d.condition)) e.condition = 'Tell us roughly how the lawn looks now.';
    if (!required(d.dog)) e.dog = 'Let us know about pets in the yard.';
  }
  if (step === 2) {
    if (!required(d.services)) e.services = 'Pick at least one service.';
    if (d.services.includes('mowing-trimming') && !required(d.frequency)) e.frequency = 'Choose how often you’d like mowing.';
    if (!required(d.start)) e.start = 'Choose when you’d like to start.';
  }
  if (step === 3) {
    if (!required(d.name)) e.name = 'Enter your name.';
    if (!isPhone(d.phone)) e.phone = 'Enter a 10-digit phone number.';
    if (!isEmail(d.email)) e.email = 'Enter a valid email address, like name@example.com.';
    if (!required(d.street)) e.street = 'Enter the street address of the lawn.';
    if (!/^\d{5}$/.test(d.zip.trim())) e.zip = 'Enter a 5-digit ZIP code.';
  }
  return e;
}

/* ── Small form parts ────────────────────────────────────── */

function Group({ legend, hint, error, id, children, cols = 'sm:grid-cols-2' }) {
  return (
    <fieldset aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} id={id} tabIndex={-1} className="outline-none">
      <legend className="text-[1.08rem] font-bold">{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[0.95rem] text-muted">
          {hint}
        </p>
      )}
      <div className={`mt-3 grid gap-3 ${cols}`}>{children}</div>
      {error && (
        <p id={`${id}-error`} className="error-text">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </fieldset>
  );
}

function Choice({ type = 'radio', name, value, checked, onChange, label, hint }) {
  return (
    <label className="chip">
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className={`chip-box ${type === 'checkbox' ? 'square' : ''}`} aria-hidden="true">
        {checked && <Check className="h-3 w-3" strokeWidth={3.5} />}
      </span>
      <span>
        <span className="block font-semibold leading-snug">{label}</span>
        {hint && <span className="mt-0.5 block text-[0.9rem] text-muted">{hint}</span>}
      </span>
    </label>
  );
}

function TextField({ id, label, error, hint, className = '', ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 mb-1.5 text-[0.9rem] text-muted">
          {hint}
        </p>
      )}
      <input className="input" {...fieldAria(id, error, hint)} {...props} />
      {error && (
        <p id={`${id}-error`} className="error-text">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

/* ── Live summary (the "seed packet") ────────────────────── */

function Summary({ d, step, onEdit, done = false }) {
  const chosen = d.services.map(svc).filter(Boolean);
  const rows = [
    { k: 'Property', v: labelOf('property', d.property), step: 0 },
    { k: 'Areas', v: d.areas.map((a) => labelOf('areas', a)).join(', '), step: 0 },
    { k: 'Size', v: labelOf('size', d.size), step: 0 },
    { k: 'Condition', v: labelOf('condition', d.condition), step: 1 },
    { k: 'Noticed', v: d.issues.map((a) => labelOf('issues', a)).join(', '), step: 1 },
    { k: 'Mowing', v: labelOf('frequency', d.frequency), step: 2 },
    { k: 'Start', v: labelOf('start', d.start), step: 2 },
  ].filter((r) => r.v);

  return (
    <div className="ticket overflow-hidden rounded-[24px] bg-bay text-butter on-dark" style={{ '--notch': '14px' }}>
      <div className="relative overflow-hidden p-6">
        <Spray className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rotate-90 opacity-30" arcs={4} />
        <p className="eyebrow text-mist">Your lawn plan</p>
        <p className="mt-2 font-display text-[1.5rem] leading-tight">{d.name ? `${d.name.split(' ')[0]}’s lawn` : 'Taking shape…'}</p>
        {d.street && <p className="mt-1 text-[0.93rem] text-mist">{d.street}{d.zip ? `, ${d.zip}` : ''}</p>}
      </div>
      <div className="px-6 text-line-dark" aria-hidden="true">
        <div className="perf !opacity-100" />
      </div>
      <div className="p-6">
        {chosen.length ? (
          <ul className="space-y-4">
            {chosen.map((s) => (
              <li key={s.slug}>
                <p className="font-bold">{s.name}</p>
                <MonthStrip service={s} dark className="mt-2" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[0.95rem] text-mist">Services you pick will appear here with their season.</p>
        )}
        {rows.length > 0 && (
          <dl className="mt-6 space-y-2.5 border-t border-dashed border-line-dark pt-5 text-[0.94rem]">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[6rem_1fr_auto] items-start gap-2">
                <dt className="text-mist">{r.k}</dt>
                <dd>{r.v}</dd>
                {!done && onEdit && r.step < step && (
                  <dd>
                    <button type="button" onClick={() => onEdit(r.step)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-bay-2 hover:text-dandelion" aria-label={`Edit ${r.k.toLowerCase()}`}>
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────── */

export default function Quote() {
  const [params] = useSearchParams();
  const [d, setD] = useState(() => {
    const pre = params.get('service');
    return pre && svc(pre) ? { ...initial, services: [pre] } : initial;
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [ref, setRef] = useState('');
  const headRef = useRef(null);
  const view = `${step}-${status === 'done'}`;
  const lastView = useRef(view);

  // Move focus to the new step's heading (or the success heading) when it changes, not on first render.
  useEffect(() => {
    if (lastView.current === view) return;
    lastView.current = view;
    headRef.current?.focus({ preventScroll: true });
    headRef.current?.scrollIntoView({ block: 'start' });
  }, [view]);

  const set = (k, v) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const toggle = (k, v) => set(k, d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v]);

  const next = () => {
    const e = validate(step, d);
    setErrors(e);
    const firstKey = Object.keys(e)[0];
    if (firstKey) {
      document.getElementById(firstKey)?.focus();
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    for (let i = 0; i < 4; i++) {
      const e = validate(i, d);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(i);
        return;
      }
    }
    setStatus('sending');
    try {
      const res = await submitForm('quote', d);
      setRef(res.reference || '');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const pct = status === 'done' ? 100 : Math.round((step / (STEPS.length - 1)) * 100);

  return (
    <>
      <Seo
        title="Plan Your Lawn: Free Quote"
        description="Use the NancyKJ lawn planner to request a free lawn care quote in Sandusky, Ohio. Tell us about your yard, its condition and the services you need."
      />
      <section className="dots pb-20 pt-10 md:pt-14" aria-labelledby="quote-title">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Lawn planner' }]} />
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="text-clay">Free quote · about 3 minutes</Eyebrow>
              <h1 id="quote-title" className="mt-4 text-headline">
                The lawn planner
              </h1>
            </div>
            <p className="max-w-md text-muted">Five short steps. We use your answers to plan the walk-through and come back with a written quote by season.</p>
          </div>

          {/* Progress */}
          <div className="mt-10" aria-hidden={status === 'done'}>
            <div
              className="relative h-3.5 overflow-hidden rounded-full bg-cream ring-2 ring-line"
              role="progressbar"
              aria-label="Planner progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-valuetext={status === 'done' ? 'Sent' : `Step ${step + 1} of ${STEPS.length}: ${STEPS[step].title}`}
            >
              <div className="absolute inset-y-0 left-0 rounded-full bg-dandelion transition-[width] duration-500" style={{ width: `${Math.max(pct, 4)}%` }} />
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(20,49,58,.25)_1.2px,transparent_1.4px)] bg-[length:10px_10px] bg-center" />
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-2 text-center text-[0.82rem] font-bold sm:text-[0.9rem]">
              {STEPS.map((s, i) => (
                <li key={s.key} className={i <= step || status === 'done' ? 'text-bay' : 'text-muted'}>
                  <span
                    className={`mx-auto mb-1.5 grid h-8 w-8 place-items-center rounded-full border-2 ${
                      i < step || status === 'done' ? 'border-bay bg-bay text-dandelion' : i === step ? 'border-bay bg-dandelion' : 'border-line bg-cream'
                    }`}
                  >
                    {i < step || status === 'done' ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                  </span>
                  <span className="hidden xs:inline">{s.short}</span>
                  {i === step && status !== 'done' && <span className="sr-only"> (current step)</span>}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
            {status === 'done' ? (
              <div className="ticket rounded-[28px] bg-cream p-7 sm:p-10" style={{ '--notch': '16px' }} role="status">
                <h2 ref={headRef} tabIndex={-1} className="text-title outline-none">
                  <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-dandelion">
                    <Sprout className="h-8 w-8" aria-hidden="true" />
                  </span>
                  Thanks{d.name ? `, ${d.name.split(' ')[0]}` : ''}. Your lawn plan is in.
                </h2>
                <p className="mt-4 max-w-xl text-[1.1rem] text-muted">{site.formSettings.quoteReplyPromise}</p>
                {ref && (
                  <p className="stamp mt-6 bg-bay text-butter">
                    Reference <span className="num text-dandelion">{ref}</span>
                  </p>
                )}
                <h3 className="mt-10 font-sans text-[1.15rem] font-bold">What happens next</h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    ['We call or text', `By ${labelOf('contactPref', d.contactPref).toLowerCase()}, as you asked, to set up the walk-through.`],
                    ['Free look at the lawn', 'With you there or not. We check size, soil, access and the trouble spots you mentioned.'],
                    ['Written quote', 'Each job you picked, laid out with the season it belongs in.'],
                  ].map(([t, x], i) => (
                    <li key={t} className="rounded-[16px] border-2 border-line bg-butter p-5">
                      <span className="num text-clay">0{i + 1}</span>
                      <p className="mt-2 font-bold">{t}</p>
                      <p className="mt-1 text-[0.95rem] text-muted">{x}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link to="/" className="btn-bay">
                    Back to home
                  </Link>
                  <Link to="/blog" className="btn-ghost text-bay hover:bg-bay hover:text-butter">
                    Read the lawn almanac
                  </Link>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="ticket rounded-[28px] bg-cream p-6 sm:p-10" style={{ '--notch': '16px' }} aria-labelledby="step-title">
                <p className="text-[0.88rem] font-bold uppercase tracking-tag text-clay">
                  Step {step + 1} of {STEPS.length}
                </p>
                <h2 id="step-title" ref={headRef} tabIndex={-1} className="mt-2 text-title outline-none">
                  {STEPS[step].title}
                </h2>
                {Object.values(errors).some(Boolean) && (
                  <p role="alert" className="mt-4 flex items-center gap-2 rounded-[12px] bg-blush px-4 py-3 font-semibold text-alert">
                    <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" /> A few answers are missing. They’re marked below.
                  </p>
                )}

                <div className="mt-8 space-y-9">
                  {step === 0 && (
                    <>
                      <Group legend="What kind of property is it?" id="property" error={errors.property}>
                        {OPTIONS.property.map((o) => (
                          <Choice key={o.v} name="property" value={o.v} label={o.label} checked={d.property === o.v} onChange={() => set('property', o.v)} />
                        ))}
                      </Group>
                      <Group legend="Which parts of the yard?" hint="Choose all that apply." id="areas" error={errors.areas}>
                        {OPTIONS.areas.map((o) => (
                          <Choice key={o.v} type="checkbox" name="areas" value={o.v} label={o.label} checked={d.areas.includes(o.v)} onChange={() => toggle('areas', o.v)} />
                        ))}
                      </Group>
                      <Group legend="Roughly how big is the lawn?" id="size" error={errors.size} cols="sm:grid-cols-2 xl:grid-cols-3">
                        {OPTIONS.size.map((o) => (
                          <Choice key={o.v} name="size" value={o.v} label={o.label} hint={o.hint} checked={d.size === o.v} onChange={() => set('size', o.v)} />
                        ))}
                      </Group>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <Group legend="How does the lawn look right now?" id="condition" error={errors.condition}>
                        {OPTIONS.condition.map((o) => (
                          <Choice key={o.v} name="condition" value={o.v} label={o.label} hint={o.hint} checked={d.condition === o.v} onChange={() => set('condition', o.v)} />
                        ))}
                      </Group>
                      <Group legend="Anything you’ve noticed?" hint="Optional. Choose any that apply; it helps us bring the right tools." id="issues">
                        {OPTIONS.issues.map((o) => (
                          <Choice key={o.v} type="checkbox" name="issues" value={o.v} label={o.label} checked={d.issues.includes(o.v)} onChange={() => toggle('issues', o.v)} />
                        ))}
                      </Group>
                      <Group legend="Anything to work around?" hint="Optional." id="features">
                        {OPTIONS.features.map((o) => (
                          <Choice key={o.v} type="checkbox" name="features" value={o.v} label={o.label} checked={d.features.includes(o.v)} onChange={() => toggle('features', o.v)} />
                        ))}
                      </Group>
                      <Group legend="Does a dog use the yard?" id="dog" error={errors.dog}>
                        <Choice name="dog" value="no" label="No" checked={d.dog === 'no'} onChange={() => set('dog', 'no')} />
                        <Choice name="dog" value="yes" label="Yes, we’ll check the gate is latched" checked={d.dog === 'yes'} onChange={() => set('dog', 'yes')} />
                      </Group>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Group legend="Which services are you after?" hint="Choose all that apply." id="services" error={errors.services} cols="sm:grid-cols-2">
                        {services.map((s) => {
                          const on = d.services.includes(s.slug);
                          return (
                            <label key={s.slug} className="chip">
                              <input type="checkbox" name="services" value={s.slug} checked={on} onChange={() => toggle('services', s.slug)} className="sr-only" />
                              <span className="chip-box square" aria-hidden="true">
                                {on && <Check className="h-3 w-3" strokeWidth={3.5} />}
                              </span>
                              <span className="flex-1">
                                <span className="block font-semibold leading-snug">{s.name}</span>
                                <span className="mt-0.5 block text-[0.88rem] text-muted">{s.when}</span>
                              </span>
                              <ServiceGlyph glyph={s.glyph} className="h-12 w-12 shrink-0" />
                            </label>
                          );
                        })}
                      </Group>
                      {d.services.includes('mowing-trimming') && (
                        <Group legend="How often should we mow?" id="frequency" error={errors.frequency} cols="sm:grid-cols-3">
                          {OPTIONS.frequency.map((o) => (
                            <Choice key={o.v} name="frequency" value={o.v} label={o.label} hint={o.hint} checked={d.frequency === o.v} onChange={() => set('frequency', o.v)} />
                          ))}
                        </Group>
                      )}
                      <Group legend="When would you like to start?" id="start" error={errors.start}>
                        {OPTIONS.start.map((o) => (
                          <Choice key={o.v} name="start" value={o.v} label={o.label} checked={d.start === o.v} onChange={() => set('start', o.v)} />
                        ))}
                      </Group>
                    </>
                  )}

                  {step === 3 && (
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField id="name" label="Your name" autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} error={errors.name} className="sm:col-span-2" />
                      <TextField
                        id="phone"
                        label="Phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="(419) 555-0123"
                        value={d.phone}
                        onChange={(e) => set('phone', formatPhone(e.target.value))}
                        error={errors.phone}
                      />
                      <TextField id="email" label="Email" type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
                      <TextField
                        id="street"
                        label="Street address of the lawn"
                        autoComplete="street-address"
                        value={d.street}
                        onChange={(e) => set('street', e.target.value)}
                        error={errors.street}
                      />
                      <TextField id="zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={d.zip} onChange={(e) => set('zip', e.target.value.replace(/\D/g, ''))} error={errors.zip} />
                      <div className="sm:col-span-2">
                        <Group legend="Best way to reach you?" id="contactPref" cols="grid-cols-3">
                          {OPTIONS.contactPref.map((o) => (
                            <Choice key={o.v} name="contactPref" value={o.v} label={o.label} checked={d.contactPref === o.v} onChange={() => set('contactPref', o.v)} />
                          ))}
                        </Group>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="notes" className="label">
                          Anything else? <span className="font-normal text-muted">(optional)</span>
                        </label>
                        <textarea
                          id="notes"
                          name="notes"
                          rows={4}
                          className="input"
                          placeholder="Gate code, a tree that drops a lot, the corner that never grows…"
                          value={d.notes}
                          onChange={(e) => set('notes', e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <p className="text-muted">Check everything looks right. Use the pencil buttons in the plan to change an answer.</p>
                      <dl className="mt-6 grid gap-x-8 gap-y-4 rounded-[18px] border-2 border-line bg-butter p-6 sm:grid-cols-2">
                        {[
                          ['Name', d.name],
                          ['Phone', d.phone],
                          ['Email', d.email],
                          ['Lawn address', `${d.street}, ${d.zip}`],
                          ['Contact by', labelOf('contactPref', d.contactPref)],
                          ['Services', d.services.map((s) => svc(s)?.name).join(', ')],
                          ['Work around', d.features.map((f) => labelOf('features', f)).join(', ') || 'Nothing noted'],
                          ['Dog in the yard', d.dog === 'yes' ? 'Yes' : 'No'],
                          ['Notes', d.notes || 'None'],
                        ].map(([k, v]) => (
                          <div key={k} className={k === 'Notes' || k === 'Services' ? 'sm:col-span-2' : ''}>
                            <dt className="text-[0.85rem] font-bold uppercase tracking-tag text-clay">{k}</dt>
                            <dd className="mt-1 break-words">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {STEPS.slice(0, 4).map((s, i) => (
                          <button key={s.key} type="button" onClick={() => setStep(i)} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border-2 border-line px-4 text-[0.92rem] font-semibold hover:border-bay">
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit {s.short.toLowerCase()}
                          </button>
                        ))}
                      </div>
                      {status === 'error' && (
                        <p role="alert" className="error-text mt-6">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> Something went wrong sending your plan. Please try again, or call{' '}
                          {site.phoneDisplay}.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-line pt-6">
                  {step > 0 ? (
                    <button type="button" onClick={back} className="btn-ghost text-bay hover:bg-bay hover:text-butter" disabled={status === 'sending'}>
                      <ArrowLeft aria-hidden="true" /> Back
                    </button>
                  ) : (
                    <a href={site.phoneHref} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-muted hover:text-bay">
                      <Phone className="h-4 w-4" aria-hidden="true" /> Rather talk? {site.phoneDisplay}
                    </a>
                  )}
                  {step < STEPS.length - 1 ? (
                    <button type="submit" className="btn-bay">
                      Next: {STEPS[step + 1].short} <ArrowRight className="arrow" aria-hidden="true" />
                    </button>
                  ) : (
                    <button type="submit" className="btn-primary min-w-[13rem]" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                        </>
                      ) : (
                        <>
                          Send my lawn plan <ArrowRight className="arrow" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}

            <aside aria-label="Your answers so far" className="lg:sticky lg:top-28">
              <Summary d={d} step={step} onEdit={setStep} done={status === 'done'} />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
