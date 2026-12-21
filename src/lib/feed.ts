import type { Article } from './types';

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();

const tag = (item: string, name: string) => {
  const m = item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

/**
 * Latest posts from the blog's RSS feed, read once at build time.
 * Returns `fallback` if the feed can't be fetched or parsed, so a build never fails on it.
 */
export async function getLatestPosts(feedUrl: string, fallback: Article[], count = 3): Promise<Article[]> {
  try {
    const res = await fetch(feedUrl, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`feed ${res.status}`);
    const xml = await res.text();
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => ({
        title: tag(item, 'title'),
        url: tag(item, 'link'),
        publishedDate: new Date(tag(item, 'pubDate')).toISOString().slice(0, 10),
      }))
      .filter((p) => p.title && p.url.startsWith('https://'));
    return posts.length ? posts.slice(0, count) : fallback.slice(0, count);
  } catch {
    return fallback.slice(0, count);
  }
}
