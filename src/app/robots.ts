import type { MetadataRoute } from 'next';

const PRIVATE_PATHS = ['/admin/', '/portal/', '/client-portal/', '/api/', '/thank-you', '/congratulations'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Bingbot', 'GPTBot', 'Google-Extended', 'anthropic-ai', 'ClaudeBot', 'CCBot', '*'],
        allow: '/',
        disallow: PRIVATE_PATHS,
      },
      // Link-preview crawlers may fetch anything, so shared links always unfurl.
      { userAgent: ['Twitterbot', 'facebookexternalhit'], allow: '/' },
    ],
    sitemap: 'https://vareweb.com/sitemap.xml',
  };
}
