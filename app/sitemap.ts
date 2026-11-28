import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://hearthlight.org';
  const routes = ['', '/about', '/programs', '/get-involved', '/donate', '/contact'];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/donate' ? 0.9 : 0.7,
  }));
}
