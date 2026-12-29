import { useMemo, useState } from 'react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { TAG_PATH } from '@/lib/mark';

/* Original line-and-shape illustrations drawn for NancyKJ. Palette only. */

const C = { bay: '#14313A', butter: '#FBF5E4', cream: '#FFFBF1', clover: '#2F5D3A', clay: '#A8462A', dandelion: '#F3B61F', meadow: '#DCE7CF', blush: '#F4E0CF' };

function Tufts({ y = 96, color = C.clover, from = 10, to = 110, step = 9 }) {
  const blades = [];
  for (let x = from; x <= to; x += step) {
    blades.push(`M${x} ${y}q1.5-7 4-10q-0.6 5 0.8 10z`, `M${x + 3} ${y}q2-5 5.5-6.5q-2 3.5-1.5 6.5z`);
  }
  return <path d={blades.join('')} fill={color} />;
}

/** One illustration per service, keyed by services[].glyph. */
export function ServiceGlyph({ glyph, className = 'h-28 w-28' }) {
  const art = {
    mower: (
      <>
        <rect x="0" y="96" width="120" height="24" fill={C.meadow} />
        <path d="M0 104H120M0 112H120" stroke={C.clover} strokeWidth="2" strokeDasharray="10 6" opacity="0.5" />
        <Tufts y={96} from={66} to={112} />
        <path d="M58 70L92 26" stroke={C.bay} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M86 24h14" stroke={C.bay} strokeWidth="6" strokeLinecap="round" />
        <path d="M18 72q0-12 14-12h26q12 0 14 12v10H18z" fill={C.clay} />
        <rect x="14" y="80" width="62" height="8" rx="4" fill={C.bay} />
        <rect x="30" y="56" width="22" height="7" rx="3.5" fill={C.bay} />
        <circle cx="24" cy="92" r="8" fill={C.butter} stroke={C.bay} strokeWidth="4" />
        <circle cx="66" cy="92" r="8" fill={C.butter} stroke={C.bay} strokeWidth="4" />
        <circle cx="8" cy="58" r="2.4" fill={C.dandelion} />
        <circle cx="4" cy="68" r="1.8" fill={C.dandelion} />
        <circle cx="10" cy="76" r="1.8" fill={C.dandelion} />
      </>
    ),
    leaf: (
      <>
        <rect x="0" y="100" width="120" height="20" fill={C.meadow} />
        <path d="M34 22c22 4 34 22 30 46c-22 2-38-14-38-34c0-4 2-9 8-12z" fill={C.clay} />
        <path d="M30 28c8 14 18 28 34 40" stroke={C.butter} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M84 50c14 8 20 22 14 38c-16-2-26-14-24-28c0-4 4-8 10-10z" fill={C.dandelion} />
        <path d="M78 54c6 10 12 22 20 34" stroke={C.bay} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M14 100l26-14M30 100l18-10M46 100l10-6" stroke={C.bay} strokeWidth="3" strokeLinecap="round" />
        <path d="M10 104h46" stroke={C.bay} strokeWidth="4" strokeLinecap="round" />
        <path d="M56 104L112 76" stroke={C.bay} strokeWidth="4" strokeLinecap="round" />
        <circle cx="102" cy="22" r="2.2" fill={C.clay} />
        <circle cx="110" cy="34" r="1.8" fill={C.clay} />
        <circle cx="94" cy="32" r="1.6" fill={C.clay} />
      </>
    ),
    plugs: (
      <>
        <rect x="0" y="44" width="120" height="76" fill={C.blush} />
        <rect x="0" y="36" width="120" height="10" fill={C.clover} />
        <Tufts y={37} from={4} to={114} step={11} />
        {[16, 46, 76, 106].map((x) => (
          <g key={x}>
            <rect x={x - 5} y="46" width="10" height="34" rx="5" fill={C.bay} />
            <path d={`M${x - 3} 82v12M${x + 3} 84v16M${x} 86v8`} stroke={C.clover} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}
        {[30, 62, 92].map((x, i) => (
          <rect key={x} x={x - 8} y={22 - (i % 2) * 4} width="16" height="9" rx="4.5" fill={C.clay} />
        ))}
        {[[24, 12], [54, 8], [86, 12], [100, 4], [12, 6]].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx="2.4" ry="1.5" fill={C.dandelion} />
        ))}
      </>
    ),
    shrub: (
      <>
        <rect x="0" y="100" width="120" height="20" fill={C.meadow} />
        <path d="M12 100c-6-26 10-50 48-50s54 24 48 50z" fill={C.clover} />
        <path d="M24 74c8-10 20-14 36-14M70 62c12 2 22 8 28 18" stroke={C.meadow} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.55" />
        <path d="M12 50H108" stroke={C.bay} strokeWidth="1.5" strokeDasharray="3 4" />
        <g transform="rotate(-18 70 26)">
          <path d="M40 22h44l8 4l-8 4H40z" fill={C.bay} />
          <path d="M44 25h38" stroke={C.butter} strokeWidth="1.2" strokeDasharray="2 2.5" />
          <rect x="18" y="19" width="22" height="14" rx="7" fill={C.dandelion} />
        </g>
        {[[30, 42], [48, 38], [84, 40]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y}l4-3l1 4z`} fill={C.clover} />
        ))}
      </>
    ),
    bed: (
      <>
        <rect x="0" y="94" width="120" height="26" fill={C.meadow} />
        <path d="M0 94h120" stroke={C.bay} strokeWidth="2.5" />
        <path d="M4 94c8-16 30-22 56-22s48 6 56 22z" fill={C.clay} />
        {[[22, 88], [36, 82], [52, 86], [68, 80], [84, 86], [98, 88], [44, 90], [76, 90], [60, 92]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x} y={y} width="5" height="2.2" rx="1" fill={C.butter} opacity="0.5" transform={`rotate(${(x * 7) % 40 - 20} ${x} ${y})`} />
        ))}
        <path d="M60 74V40" stroke={C.clover} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 58c-14-2-20-12-20-20c10 0 18 6 20 20zM60 50c12-2 18-10 18-18c-10 0-16 6-18 18z" fill={C.clover} />
        <circle cx="60" cy="34" r="7" fill={C.dandelion} />
        <circle cx="60" cy="34" r="3" fill={C.clay} />
        <path d="M48 74c4-3 8-3 12-3M72 74c-4-3-8-3-12-3" stroke={C.bay} strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
      </>
    ),
    patch: (
      <>
        <rect x="0" y="80" width="120" height="40" fill={C.meadow} />
        <ellipse cx="60" cy="92" rx="30" ry="9" fill={C.blush} />
        <ellipse cx="60" cy="92" rx="30" ry="9" fill="none" stroke={C.clay} strokeWidth="1.5" strokeDasharray="3 3" />
        <Tufts y={86} from={2} to={22} />
        <Tufts y={86} from={94} to={116} />
        <Tufts y={93} from={50} to={66} step={8} color={C.clover} />
        <path d="M40 16l26 22" stroke={C.bay} strokeWidth="3" strokeLinecap="round" />
        <path d="M60 30c8-2 18 2 22 10c-8 4-18 4-24-2z" fill={C.bay} />
        {[[50, 58], [62, 64], [72, 56], [56, 72], [68, 76], [44, 70], [78, 68]].map(([x, y]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.4" ry="1.5" fill={C.dandelion} transform={`rotate(30 ${x} ${y})`} />
        ))}
      </>
    ),
  };
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      {art[glyph]}
    </svg>
  );
}

/* ── Season wheel ─────────────────────────────────────────── */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const angleOf = (m) => ((m - 1) / 12) * 360 - 90; // month 1 → top
const polar = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
};
function arc(r, m1, m2) {
  const a1 = angleOf(m1);
  const a2 = angleOf(m2);
  const [x1, y1] = polar(r, a1);
  const [x2, y2] = polar(r, a2);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/**
 * The lawn year: each service is a ring, coloured over the months it belongs
 * to. A dandelion needle points at today. The legend buttons highlight one
 * ring at a time; the same information is in the legend as text.
 */
export function SeasonWheel({ className = '' }) {
  const [active, setActive] = useState(null);
  const today = useMemo(() => {
    const d = new Date();
    return d.getMonth() + 1 + (d.getDate() - 1) / 31;
  }, []);
  const ringR = (i) => 74 + i * 19;
  const [nx, ny] = polar(ringR(services.length - 1) + 16, angleOf(today));

  return (
    <div className={`grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] ${className}`}>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-[30rem]" role="img" aria-labelledby="wheel-title">
        <title id="wheel-title">The lawn year in Sandusky: when each NancyKJ service happens, month by month. Details are listed beside the wheel.</title>
        <circle cx="200" cy="200" r="196" fill={C.cream} stroke={C.bay} strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
        {MONTHS.map((m, i) => {
          const [tx, ty] = polar(186, angleOf(i + 1.5));
          const [l1x, l1y] = polar(62, angleOf(i + 1));
          const [l2x, l2y] = polar(176, angleOf(i + 1));
          return (
            <g key={m}>
              <line x1={l1x} y1={l1y} x2={l2x} y2={l2y} stroke={C.bay} strokeOpacity="0.12" strokeWidth="1" />
              <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="700" fill={C.bay} fontFamily="Figtree, sans-serif" letterSpacing="0.06em">
                {m.toUpperCase()}
              </text>
            </g>
          );
        })}
        {services.map((s, i) => {
          const r = ringR(i);
          const dim = active !== null && active !== i;
          return (
            <g key={s.slug} style={{ opacity: dim ? 0.18 : 1, transition: 'opacity .25s' }}>
              <circle cx="200" cy="200" r={r} fill="none" stroke={C.bay} strokeOpacity="0.07" strokeWidth="13" />
              {s.window.map(([a, b]) => (
                <path key={a} d={arc(r, a, b)} fill="none" stroke={s.color} strokeWidth="13" strokeLinecap="round" />
              ))}
            </g>
          );
        })}
        <line x1="200" y1="200" x2={nx} y2={ny} stroke={C.dandelion} strokeWidth="4" strokeLinecap="round" />
        <circle cx={nx} cy={ny} r="7" fill={C.dandelion} stroke={C.bay} strokeWidth="2" />
        <circle cx="200" cy="200" r="54" fill={C.bay} />
        <text x="200" y="192" textAnchor="middle" fontSize="13" fill={C.butter} fontFamily="'Young Serif', Georgia, serif">
          The lawn
        </text>
        <text x="200" y="212" textAnchor="middle" fontSize="13" fill={C.butter} fontFamily="'Young Serif', Georgia, serif">
          year
        </text>
      </svg>

      <div>
        <ul className="grid gap-2">
          {services.map((s, i) => (
            <li key={s.slug}>
              <button
                type="button"
                aria-pressed={active === i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((v) => (v === i ? null : i))}
                className={`flex w-full items-center gap-4 rounded-[14px] border-2 px-4 py-3 text-left transition-colors ${
                  active === i ? 'border-bay bg-cream' : 'border-transparent hover:border-line'
                }`}
              >
                <span aria-hidden="true" className="h-3.5 w-9 shrink-0 rounded-full" style={{ background: s.color }} />
                <span>
                  <span className="block font-bold">{s.name}</span>
                  <span className="block text-[0.93rem] text-muted">{s.when}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex items-center gap-2 pl-4 text-[0.93rem] text-muted">
          <span aria-hidden="true" className="h-3 w-3 rounded-full border-2 border-bay bg-dandelion" /> The yellow needle points at today.
        </p>
      </div>
    </div>
  );
}

/* ── Map placeholder ──────────────────────────────────────── */

/** A drawn, not-to-scale map card: bay water up top, a street grid, the NancyKJ tag as the pin. */
export function MapCard({ className = '' }) {
  const a = site.address;
  return (
    <a
      href={site.mapsUrl}
      target="_blank"
      rel="noreferrer"
      className={`group relative block overflow-hidden rounded-[24px] border-2 border-bay bg-meadow ${className}`}
      aria-label={`${a.street}, ${a.city}, ${a.region} ${a.postal}. Open in Google Maps (new tab)`}
    >
      <svg viewBox="0 0 600 380" className="block h-full w-full" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="380" fill={C.meadow} />
        <path d="M0 0H600V86C520 112 450 70 380 96S250 136 170 104S50 84 0 112Z" fill={C.bay} />
        {[18, 36, 54].map((o) => (
          <path key={o} d={`M0 ${112 - o}C50 ${84 - o} 100 ${90 - o} 170 ${104 - o}S300 ${70 - o} 380 ${96 - o}S520 ${112 - o} 600 ${86 - o}`} stroke={C.butter} strokeOpacity="0.14" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" fill="none" />
        ))}
        <text x="28" y="44" fill={C.butter} fontSize="15" fontFamily="'Young Serif', Georgia, serif" opacity="0.85">
          Sandusky Bay
        </text>
        <g stroke={C.butter} strokeLinecap="round">
          {[150, 210, 270, 330].map((y) => (
            <path key={y} d={`M-10 ${y + 8}L610 ${y - 10}`} strokeWidth={y === 270 ? 14 : 8} />
          ))}
          {[70, 170, 270, 390, 500].map((x) => (
            <path key={x} d={`M${x} 110L${x + 22} 400`} strokeWidth={x === 270 ? 14 : 8} />
          ))}
        </g>
        {[[96, 176], [196, 230], [320, 170], [430, 230], [520, 290], [110, 300], [210, 300]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x} y={y} width="50" height="30" rx="6" fill={C.clover} opacity="0.18" />
        ))}
        <g transform="translate(262 196)">
          <g className="transition-transform duration-300 group-hover:-translate-y-1">
          <ellipse cx="24" cy="70" rx="18" ry="5" fill={C.bay} opacity="0.25" />
          <path d="M24 66L14 46H34Z" fill={C.bay} />
          <g transform="scale(1)">
            <path d={TAG_PATH} fill={C.bay} />
            <circle cx="24" cy="24" r="9" fill={C.dandelion} />
            <circle cx="24" cy="24" r="3.5" fill={C.bay} />
          </g>
          </g>
        </g>
      </svg>
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
        <span className="rounded-[12px] bg-cream px-4 py-3 text-bay shadow-sm">
          <span className="block text-[0.75rem] font-bold uppercase tracking-tag text-clay">NancyKJ LLC</span>
          <span className="block font-semibold">
            {a.street}, {a.city} {a.postal}
          </span>
        </span>
        <span className="rounded-full bg-bay px-4 py-2 text-[0.9rem] font-bold text-butter group-hover:bg-clover">Open in Maps ↗</span>
      </div>
      <span className="absolute right-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.75rem] font-semibold text-muted">Drawn map, not to scale</span>
    </a>
  );
}

/* ── 404 scene ────────────────────────────────────────────── */

/** A striped lawn, a sprinkler, and the one dry patch its spray never reaches. */
export function DryPatch({ className = '' }) {
  const dots = [];
  for (let a = 1; a <= 6; a++) {
    const r = a * 34;
    const n = a + 3;
    for (let i = 0; i <= n; i++) {
      const t = -Math.PI / 2 + (i / n) * (Math.PI * 0.42) - 0.15;
      dots.push([120 + r * Math.cos(t + 0.55), 250 + r * Math.sin(t + 0.55) * 0.55 - a * 6, 5 - a * 0.5]);
    }
  }
  return (
    <svg viewBox="0 0 560 340" className={className} aria-hidden="true" focusable="false">
      <path d="M0 210L560 170V340H0Z" fill={C.clover} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${i * 90 - 30} 340L${i * 90 + 20} 206L${i * 90 + 65} 202L${i * 90 + 30} 340Z`} fill={C.meadow} opacity="0.13" />
      ))}
      <ellipse cx="430" cy="262" rx="78" ry="22" fill={C.blush} />
      <ellipse cx="430" cy="262" rx="78" ry="22" fill="none" stroke={C.clay} strokeWidth="2" strokeDasharray="4 5" />
      <path d="M398 258q4-9 7-11M420 264q3-7 7-9M452 258q2-6 6-8" stroke={C.clay} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <rect x="112" y="240" width="16" height="24" rx="4" fill={C.bay} />
      <circle cx="120" cy="238" r="8" fill={C.dandelion} />
      {dots.map(([x, y, r], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} fill={C.dandelion} opacity="0.9" />
      ))}
      <path d="M0 264C60 254 100 262 112 256" stroke={C.bay} strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ── Month strip ──────────────────────────────────────────── */

const inWindow = (win, m) => win.some(([a, b]) => Math.min(m + 1, b) - Math.max(m, a) >= 0.25);

/** Twelve month cells, filled where a service is in season. */
export function MonthStrip({ service, dark = false, className = '' }) {
  return (
    <div className={className}>
      <p className="sr-only">In season: {service.when}.</p>
      <ol aria-hidden="true" className="grid grid-cols-12 gap-1">
        {MONTHS.map((m, i) => {
          const on = inWindow(service.window, i + 1);
          return (
            <li key={m} className="text-center">
              <span
                className={`block h-3 rounded-full ${on ? '' : dark ? 'bg-line-dark' : 'bg-line'}`}
                style={on ? { background: dark ? C.dandelion : service.color } : undefined}
              />
              <span className={`mt-1.5 block text-[0.68rem] font-bold uppercase ${on ? '' : 'opacity-50'}`}>{m[0]}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
