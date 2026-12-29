import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Accessible accordion: each question is a button with aria-expanded that
 * controls a labelled region. Several items may be open at once.
 */
export function AccordionItem({ q, a, defaultOpen = false, dark = false, headingLevel = 3 }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const H = `h${headingLevel}`;
  return (
    <div
      className={`rounded-[16px] border-2 transition-colors ${
        dark ? (open ? 'border-dandelion bg-bay-2' : 'border-line-dark') : open ? 'border-bay bg-cream' : 'border-line bg-cream/60'
      }`}
    >
      <H className="font-sans">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((v) => !v)}
          className={`flex w-full items-start justify-between gap-5 rounded-[14px] px-5 py-4 text-left text-[1.08rem] font-bold leading-snug sm:px-6 sm:py-5 sm:text-[1.15rem] ${
            dark ? 'hover:text-dandelion' : 'hover:text-clover'
          }`}
        >
          <span>{q}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
              open ? 'bg-dandelion text-bay' : dark ? 'bg-bay text-butter' : 'bg-bay text-butter'
            }`}
          >
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </H>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        hidden={!open}
        className={`max-w-2xl px-5 pb-6 text-[1.02rem] leading-relaxed sm:px-6 ${dark ? 'text-mist' : 'text-muted'}`}
      >
        {a}
      </div>
    </div>
  );
}
