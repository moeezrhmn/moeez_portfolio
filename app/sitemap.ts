import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

export const dynamic = 'force-static';

/**
 * `loc` only. Google ignores `changefreq` and `priority`, and a `lastmod`
 * stamped with the build time claims every page changed on every deploy,
 * which teaches crawlers to distrust it. Add `lastmod` back only with a real
 * per-page date.
 */
const paths = [
  '',
  '/work',
  '/services',
  '/work/catalogue-sync',
  '/about',
  '/contact',
  siteConfig.resume,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
