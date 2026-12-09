// Runs after `next build`. Writes out/_headers with a Content-Security-Policy
// for Netlify. Next.js/Turbopack and _document put a few inline <script>
// tags in every page, and their content changes per build, so the policy
// allows each one by its SHA-256 hash instead of 'unsafe-inline'.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = 'out';

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });

// Inline scripts the browser executes: no src, and no JSON type
// (__NEXT_DATA__ and JSON-LD are data, not code).
const inlineScript = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const isData = (attributes) => /type="application\/(ld\+)?json"/.test(attributes);

const hashes = new Set();

for (const file of htmlFiles(OUT_DIR)) {
  for (const [, attributes, code] of readFileSync(file, 'utf8').matchAll(
    inlineScript,
  )) {
    if (isData(attributes) || !code.trim()) continue;
    const digest = createHash('sha256').update(code, 'utf8').digest('base64');
    hashes.add(`'sha256-${digest}'`);
  }
}

// Hotjar and Clarity load only after cookie consent (src/utils/analytics.ts).
const hotjar = ['https://*.hotjar.com', 'https://*.hotjar.io'];
const clarity = ['https://*.clarity.ms', 'https://c.bing.com'];

const policy = {
  'default-src': ["'self'"],
  'script-src': ["'self'", ...hashes, ...hotjar, ...clarity],
  'style-src': ["'self'", "'unsafe-inline'", ...hotjar],
  'img-src': ["'self'", 'data:', ...hotjar, ...clarity],
  'font-src': ["'self'", ...hotjar],
  'connect-src': [
    "'self'",
    'https://formsubmit.co',
    ...hotjar,
    'wss://*.hotjar.com',
    ...clarity,
  ],
  'frame-src': ['https://*.hotjar.com'],
  'worker-src': ["'self'", 'blob:'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'", 'https://formsubmit.co'],
  'frame-ancestors': ["'none'"],
  'upgrade-insecure-requests': [],
};

const csp = Object.entries(policy)
  .map(([directive, sources]) => [directive, ...sources].join(' '))
  .join('; ');

writeFileSync(
  join(OUT_DIR, '_headers'),
  `/*\n  Content-Security-Policy: ${csp}\n`,
);

console.log(`CSP written to ${OUT_DIR}/_headers (${hashes.size} script hashes)`);
