import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Crumbs, CtaBand, Spray } from '@/components/ui';
import { site } from '@/config/site';
import { postBySlug, posts } from '@/data/posts';
import { postBodies } from '@/data/postBodies';
import { formatDate } from '@/lib/date';
import { absoluteUrl } from '@/lib/paths';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  const Body = postBodies[slug];
  if (!post || !Body) return <NotFound />;
  const other = posts.find((p) => p.slug !== post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${post.photo.src}?auto=compress&cs=tinysrgb&w=1200`,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <Seo title={post.title} description={post.excerpt} type="article" jsonLd={jsonLd} image={`${post.photo.src}?auto=compress&cs=tinysrgb&w=1200`} />

      <article aria-labelledby="post-title">
        <header className="on-dark relative overflow-hidden pb-0 pt-10 md:pt-14">
          <Spray className="pointer-events-none absolute -right-10 top-10 h-72 w-72 -scale-x-100 opacity-25" arcs={6} />
          <div className="frame relative">
            <Crumbs dark items={[{ label: 'Home', to: '/' }, { label: 'Almanac', to: '/blog' }, { label: post.topic }]} />
            <div className="mt-10 grid gap-10 pb-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem] text-mist">
                  <span className="stamp bg-dandelion text-bay">{post.topic}</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" /> {post.readMinutes} min read
                  </span>
                </p>
                <h1 id="post-title" className="mt-6 text-headline">
                  {post.title}
                </h1>
              </div>
              <p className="text-[1.15rem] text-mist">{post.excerpt}</p>
            </div>
          </div>
          <div className="frame relative">
            <div className="ticket-v translate-y-16 overflow-hidden rounded-[26px] bg-butter p-2.5" style={{ '--notch': '14px' }}>
              <Img {...post.photo} priority sizes="(min-width:1344px) 1280px, 100vw" className="aspect-[21/9] w-full rounded-[20px]" />
            </div>
          </div>
        </header>
        <div className="frame grid gap-12 pb-16 pt-32 md:pb-20 lg:grid-cols-[1fr_minmax(0,41rem)_1fr]">
          <aside className="hidden lg:block" aria-label="Article details">
            <div className="sticky top-32 rounded-[18px] border-2 border-bay p-5 text-[0.92rem] text-muted">
              <p className="font-display text-[1.1rem] text-bay">The {site.shortName} Almanac</p>
              <p className="mt-1">Lawn notes for Sandusky yards</p>
              <Link to="/blog" className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 font-bold text-bay hover:text-clover">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
              </Link>
            </div>
          </aside>
          <div className="prose-nkj min-w-0">
            <Body />
          </div>
        </div>
      </article>

      {other && (
        <nav aria-label="Next article" className="pb-16">
          <div className="frame">
            <Link to={`/blog/${other.slug}`} className="ticket group grid items-center gap-6 overflow-hidden rounded-[24px] bg-meadow sm:grid-cols-[14rem_1fr_auto]" style={{ '--notch': '14px' }}>
              <Img {...other.photo} sizes="14rem" className="hidden h-full w-full sm:block sm:aspect-square" />
              <span className="p-6 sm:p-0">
                <span className="eyebrow text-clover">Read next</span>
                <span className="mt-2 block font-display text-[1.5rem] leading-tight group-hover:text-clover sm:text-[1.9rem]">{other.title}</span>
              </span>
              <span className="mr-8 hidden h-14 w-14 place-items-center rounded-full bg-bay text-dandelion sm:grid" aria-hidden="true">
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </nav>
      )}
      <CtaBand variant="bay" title="Rather leave it to us?" text="Seasonal cleanups, mowing, aeration and beds, each handled in its window." />
    </>
  );
}
