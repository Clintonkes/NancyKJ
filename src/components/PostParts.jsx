import { useId, useState } from 'react';

/* Building blocks used inside almanac posts (src/data/postBodies.jsx). */

export function Callout({ title, children }) {
  return (
    <aside className="ticket !mt-10 rounded-[20px] bg-meadow p-6 sm:p-7" style={{ '--notch': '11px' }}>
      <p className="eyebrow text-clover">{title}</p>
      <div className="mt-3 space-y-3 text-[1.02rem]">{children}</div>
    </aside>
  );
}

/** Fall checklist rendered as a ticket list with week markers. */
export function FallChecklist() {
  const rows = [
    ['Early Oct', 'Keep mowing at summer height while the grass is still growing.'],
    ['Mid Oct', 'First leaf pass, once about half the leaves are down.'],
    ['Late Oct', 'Lower the deck about half an inch per cut toward 2½ inches.'],
    ['Early Nov', 'Final mow at about 2½ inches; second and last leaf pass.'],
    ['Before snow', 'Stake drive and walk edges; move furniture and toys off the grass.'],
  ];
  return (
    <div className="!mt-8 overflow-hidden rounded-[20px] border-2 border-bay">
      <table className="w-full border-collapse text-left text-[0.98rem]">
        <caption className="bg-bay px-5 py-3 text-left font-display text-[1.1rem] text-butter">The last six weeks, in order</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">When</th>
            <th scope="col">What to do</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([w, d]) => (
            <tr key={w} className="border-t border-dashed border-line first:border-0">
              <th scope="row" className="w-[8.5rem] whitespace-nowrap bg-cream px-5 py-3.5 align-top font-bold text-clay">
                {w}
              </th>
              <td className="px-5 py-3.5">{d}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Cubic yards of mulch for a bed: length × width (ft) × depth (in) ÷ 324. */
export function MulchCalculator() {
  const id = useId();
  const [len, setLen] = useState('20');
  const [wid, setWid] = useState('4');
  const [depth, setDepth] = useState('2');
  const L = parseFloat(len);
  const W = parseFloat(wid);
  const D = parseFloat(depth);
  const ok = L > 0 && W > 0 && D > 0;
  const yards = ok ? (L * W * D) / 324 : 0;
  const bags = ok ? Math.ceil((L * W * (D / 12)) / 2) : 0; // 2 cu ft bags

  const field = (label, value, set, suffix, fid) => (
    <div>
      <label htmlFor={`${id}-${fid}`} className="label !text-[0.92rem]">
        {label}
      </label>
      <div className="relative">
        <input
          id={`${id}-${fid}`}
          type="number"
          inputMode="decimal"
          min="0"
          step="0.5"
          value={value}
          onChange={(e) => set(e.target.value)}
          className="input pr-12"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.9rem] text-muted">{suffix}</span>
      </div>
    </div>
  );

  return (
    <div className="ticket !mt-10 rounded-[22px] bg-cream p-6 sm:p-7" style={{ '--notch': '12px' }}>
      <p className="eyebrow text-clay">Mulch calculator</p>
      <p className="mt-2 text-[0.98rem] text-muted">Measure each bed. For curved beds, average the width.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {field('Bed length', len, setLen, 'ft', 'l')}
        {field('Bed width', wid, setWid, 'ft', 'w')}
        {field('New layer depth', depth, setDepth, 'in', 'd')}
      </div>
      <div className="mt-5 rounded-[14px] bg-bay p-5 text-butter" aria-live="polite">
        {ok ? (
          <p>
            <span className="font-display text-[1.8rem] text-dandelion">{yards.toFixed(2)}</span> cubic yards
            <span className="text-mist"> · or about {bags} two-cubic-foot bags</span>
          </p>
        ) : (
          <p>Enter a length, width and depth above zero.</p>
        )}
      </div>
    </div>
  );
}
