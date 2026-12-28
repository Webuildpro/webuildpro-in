export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';

// Search and AI answer-engine crawlers are explicitly welcome. A bot that matches a named group
// ignores the '*' group, so every group carries the same disallow list.
const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Bingbot',
  'meta-webindexer', // Meta AI search index: lets Meta AI (Instagram/Facebook/WhatsApp) cite and link to the site
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Amazonbot',
  'DuckDuckBot',
  'YandexBot',
  'CCBot',
];

// URLs with tracking tags (?utm_source= etc.) must stay crawlable so Google can read their canonical tag.
// Only the API and Next.js internal prefetch files (?_rsc=) are blocked.
const disallow = ['/api/', '/*?_rsc='];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://webuildpro.in';

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: AI_AND_SEARCH_BOTS, allow: '/', disallow },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
