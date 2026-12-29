import { site } from '@/config/site';
import { SPRAY_DOTS, TAG_PATH } from '@/lib/mark';

/**
 * The NancyKJ mark: a notched seed tag holding a sprinkler's spray of
 * dandelion-yellow droplets. On dark backgrounds the tag turns butter and the
 * droplets clay, so it reads the same at any size.
 */
export function LogoMark({ className = 'h-11 w-11', tone = 'dark' }) {
  const tag = tone === 'dark' ? '#14313A' : '#FBF5E4';
  const drop = tone === 'dark' ? '#F3B61F' : '#A8462A';
  const src = tone === 'dark' ? '#FBF5E4' : '#14313A';
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d={TAG_PATH} fill={tag} />
      {SPRAY_DOTS.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={drop} />
      ))}
      <circle cx="12" cy="36" r="3.6" fill={src} />
      <path d="M8 40.5H40" stroke={drop} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="0.1 3.4" />
    </svg>
  );
}

export default function Logo({ tone = 'dark', className = '', compact = false }) {
  const text = tone === 'dark' ? 'text-bay' : 'text-butter';
  const sub = tone === 'dark' ? 'text-clay' : 'text-dandelion';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.5rem] leading-none tracking-[-0.01em] ${text}`}>
          Nancy<span className="ml-[1px]">KJ</span>
        </span>
        {!compact && (
          <span className={`mt-1.5 text-[0.6rem] font-bold uppercase tracking-[0.24em] ${sub}`}>Lawn care · Sandusky</span>
        )}
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
