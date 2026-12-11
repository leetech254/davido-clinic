import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://davido-clinic.leetec.online';
  return {
    rules: [{ userAgent: '*', allow: ['/', '/services', '/programme', '/about', '/updates', '/research', '/scholars'], disallow: ['/admin', '/api/', '/account', '/register', '/retreat'] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
