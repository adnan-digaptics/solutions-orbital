import type { MetadataRoute } from 'next';
import { services, industries, posts } from '@/lib/content';

export const dynamic = 'force-static';

const base = 'https://solutionsorbital.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/our-team',
    '/our-approach',
    '/technologies',
    '/solutions',
    '/services',
    '/industries',
    '/portfolio',
    '/case-studies',
    '/careers',
    '/blog',
    '/contact',
    '/get-a-consultation',
    '/privacy',
    '/terms',
  ];
  const routes = [
    ...staticRoutes,
    ...services.map((s) => `/services/${s.slug}`),
    ...industries.map((s) => `/industries/${s.slug}`),
    ...posts.map((s) => `/blog/${s.slug}`),
  ];
  return routes.map((route) => ({ url: base + route }));
}
