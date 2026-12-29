import { useCallback, useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { CtaBand, PageHead } from '@/components/ui';
import { gallery, galleryCategories } from '@/data/content';

export default function Gallery() {
  const [cat, setCat] = useState('All');
  const [index, setIndex] = useState(null);
  const items = useMemo(() => (cat === 'All' ? gallery : gallery.filter((g) => g.category === cat)), [cat]);
  const close = useCallback(() => setIndex(null), []);
  const count = (c) => (c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length);

  return (
    <>
      <Seo
        title="Gallery"
        description="The lawn care standard NancyKJ works to in Sandusky, Ohio: mowing heights and stripes, shaped shrubs, mulch depth, leaf cleanups and lawn repair."
      />
      <PageHead
        tone="dark"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        eyebrow="Gallery"
        title="The finish we aim for."
        intro="Mowing, beds, cleanups and repair. Each photo carries a note on the standard it shows. Filter by job, then open any photo to see it full size."
      />

      <section aria-label="Photo gallery" className="py-12 md:py-16">
        <div className="frame">
          <div role="group" aria-label="Filter photos by job" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full border-2 px-5 font-bold transition-colors ${
                  cat === c ? 'border-bay bg-bay text-butter' : 'border-line bg-cream hover:border-bay'
                }`}
              >
                {c}
                <span className={`num rounded-full px-2 text-[0.8rem] ${cat === c ? 'bg-dandelion text-bay' : 'bg-meadow'}`}>{count(c)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {items.length} photos{cat === 'All' ? '' : ` in ${cat}`}.
          </p>

          <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.src} className="mb-5 break-inside-avoid animate-rise" style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="ticket-v group block w-full overflow-hidden rounded-[22px] bg-cream text-left"
                  style={{ '--notch': '11px' }}
                  aria-label={`Open photo: ${g.title}`}
                >
                  <span className="relative block overflow-hidden">
                    <Img
                      src={g.src}
                      alt={g.alt}
                      sizes="(min-width:1024px) 30vw, (min-width:640px) 48vw, 100vw"
                      className={`w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                        g.shape === 'tall' ? 'aspect-[3/4]' : g.shape === 'wide' ? 'aspect-[4/3]' : 'aspect-square'
                      }`}
                    />
                    <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-butter/90 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="block p-5">
                    <span className="stamp bg-meadow text-clover">{g.category}</span>
                    <span className="mt-3 block font-display text-[1.25rem] leading-tight">{g.title}</span>
                    <span className="mt-1.5 block text-[0.96rem] text-muted">{g.caption}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox items={items} index={index} onClose={close} onIndex={setIndex} />
      <CtaBand variant="bay" title="Want your yard held to the same standard?" />
    </>
  );
}
