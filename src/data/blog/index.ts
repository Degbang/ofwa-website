import posts from './posts.json';

export interface BlogPost {
  slug: string;
  title: string;
  /** First published, as YYYY-MM-DD. */
  date: string;
  description: string;
  cover: { src: string; width: number; height: number; alt: string };
  author?: string;
  /** Job adverts whose deadline has passed. */
  closed?: boolean;
}

/** Newest first. vite.config.ts reads the same posts.json to build share previews. */
export const blogPosts: BlogPost[] = posts;

const bodies = import.meta.glob<string>('./content/*.html', {
  query: '?raw',
  import: 'default',
});

/** Loads one post's text on its own, so visitors only download what they open. */
export const loadPostBody = (slug: string): Promise<string> => {
  const load = bodies[`./content/${slug}.html`];
  return load ? load() : Promise.reject(new Error(`No content for ${slug}`));
};

export const postYear = (post: BlogPost): string => post.date.slice(0, 4);

export const formatPostDate = (date: string): string =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
