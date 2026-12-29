import { postSlugs } from '@/config/site';
import { photos } from './content';

/** Almanac post metadata. Bodies live in postBodies.jsx, keyed by slug. */
export const posts = [
  {
    slug: 'putting-the-lawn-to-bed-before-snow',
    title: 'Putting the lawn to bed before the snow',
    excerpt:
      'What you do in the last six weeks before the ground freezes decides how the lawn looks in April. A short checklist for Sandusky yards: the final mow, the leaves, salt and the snow pile.',
    date: '2026-10-20',
    readMinutes: 6,
    topic: 'Fall',
    photo: photos.leafBarrow,
  },
  {
    slug: 'how-deep-should-mulch-go',
    title: 'How deep should mulch go? (Less than you think)',
    excerpt:
      'Two to three inches, total, and never touching the bark. Why more mulch hurts, how to spot a mulch volcano, and a calculator for how many yards your beds need.',
    date: '2026-04-07',
    readMinutes: 5,
    topic: 'Beds',
    photo: photos.mulchPath,
  },
];

if (import.meta.env.DEV && [...posts.map((p) => p.slug)].sort().join() !== [...postSlugs].sort().join()) {
  console.warn('posts.js and postSlugs in site.js are out of sync');
}

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
