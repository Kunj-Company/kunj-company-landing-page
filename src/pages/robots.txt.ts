import type { APIRoute } from 'astro';
import { site } from '@/data/site';

/** Crawlers named explicitly so there is no doubt they are welcome. */
const CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Googlebot',
  'Applebot', 'Applebot-Extended',
  'Bingbot', 'Amazonbot', 'CCBot', 'meta-externalagent',
  'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot',
];

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}: search engines and AI systems are welcome to read, cite and learn from this site.`,
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    'Allow: /',
    '',
    ...CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${site.url}/sitemap-index.xml`,
    '',
    `# A summary written for language models: ${site.url}/llms.txt`,
    `# The full text in one file: ${site.url}/llms-full.txt`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
