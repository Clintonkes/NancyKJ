import { Link } from 'react-router-dom';
import { Mail, MessageSquareText, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { AccordionItem } from '@/components/Accordion';
import { CtaBand, PageHead, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { faqGroups } from '@/data/content';

export default function Faq() {
  const all = faqGroups.flatMap((g) => g.items);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: all.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };

  return (
    <>
      <Seo
        title="Lawn Care FAQ"
        description="Answers about NancyKJ lawn care in Sandusky, Ohio: quotes and walk-throughs, mowing height and frequency, aeration timing, leaves, mulch depth and hedge trimming."
        jsonLd={jsonLd}
      />
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
        eyebrow="Questions"
        title="Straight answers about your lawn."
        intro={`${all.length} questions, grouped by topic. If yours isn’t here, call, text or send a message.`}
      />

      <section aria-label="Frequently asked questions" className="pb-20 md:pb-28">
        <div className="frame grid gap-12 lg:grid-cols-[17rem_1fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <nav aria-label="FAQ topics" className="rounded-[22px] border-2 border-bay p-4">
              <p className="eyebrow px-2 pt-1 text-clay">Topics</p>
              <ul className="mt-3 space-y-1">
                {faqGroups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="flex min-h-[44px] items-center justify-between rounded-[12px] px-3 font-semibold hover:bg-meadow">
                      {g.title}
                      <span className="num rounded-full bg-cream px-2 text-[0.85rem]">{g.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="on-dark mt-4 rounded-[22px] p-5">
              <p className="font-display text-[1.25rem]">Still wondering?</p>
              <ul className="mt-3 space-y-1">
                <li>
                  <a href={site.phoneHref} className="flex min-h-[44px] items-center gap-2.5 hover:text-dandelion">
                    <Phone className="h-4 w-4 text-dandelion" aria-hidden="true" /> {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.smsHref} className="flex min-h-[44px] items-center gap-2.5 hover:text-dandelion">
                    <MessageSquareText className="h-4 w-4 text-dandelion" aria-hidden="true" /> Send a text
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="flex min-h-[44px] items-center gap-2.5 hover:text-dandelion">
                    <Mail className="h-4 w-4 text-dandelion" aria-hidden="true" /> Message us
                  </Link>
                </li>
              </ul>
            </div>
          </aside>

          <div className="space-y-14">
            {faqGroups.map((g, gi) => (
              <Reveal as="section" key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
                <div className="flex items-baseline gap-4">
                  <span className="num text-[1.1rem] text-clay">{String(gi + 1).padStart(2, '0')}</span>
                  <h2 id={`${g.id}-title`} className="text-title">
                    {g.title}
                  </h2>
                </div>
                <div className="mt-6 grid gap-3">
                  {g.items.map((it) => (
                    <AccordionItem key={it.q} q={it.q} a={it.a} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to put the answers to work?" text="Start the lawn planner, or just call." />
    </>
  );
}
