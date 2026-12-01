#!/usr/bin/env node
/**
 * Chixiang Motor — IndexNow Automated Submission Script
 *
 * Modes:
 *   1. Incremental (default): inspects the latest git commit (or --range <rev1..rev2>)
 *      and pushes changed/deleted public HTML & PDF canonical URLs to api.indexnow.org.
 *   2. Core refresh (--all-core): pushes core 6-language entry pages, 2 new guides x 6 langs,
 *      6 PDF catalogs, and retired /zh-cn/ 410 URLs (to accelerate Bing index purge).
 *   3. Full sitemap (--full-sitemap): pushes all sitemap.xml URLs + retired /zh-cn/ 410 URLs.
 *   4. Explicit URLs / paths: pass canonical URLs or repo paths as positional CLI args.
 *
 * Flags:
 *   --all-core         Submit curated 44-URL core + new guides + PDFs + /zh-cn/ 410 batch
 *   --full-sitemap     Submit every canonical URL in sitemap.xml + retired /zh-cn/ URLs
 *   --range <revspec>  Git revision range for incremental mode (e.g. HEAD~1..HEAD)
 *   --wait             Wait until live verification key file returns HTTP 200 text/plain
 *   --timeout <sec>    Max wait seconds for --wait (default: 180)
 *   --dry-run          Print target URLs and payload without sending HTTP POST
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '..');

export const HOST = 'chixiangmotor.com';
export const ORIGIN = `https://${HOST}`;
export const KEY = 'c8f4a2e9b1d74305a6c2e8f1b9d4037a';
export const KEY_FILE_NAME = `${KEY}.txt`;
export const KEY_LOCATION = `${ORIGIN}/${KEY_FILE_NAME}`;
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

export const PUBLIC_LANGS = ['en', 'fr', 'es', 'pt', 'ru', 'ar'];

const CONTACT_SLUG_BY_LANG = {
  en: 'contact',
  fr: 'contact',
  es: 'contacto',
  pt: 'contato',
  ru: 'kontakty',
  ar: 'contact'
};

const NEW_GUIDE_SLUGS = [
  '20gp-40hq-motorcycle-engine-container-loading-guide',
  'hw300-20-roller-vs-16-roller-starter-clutch'
];

const PDF_FILES = [
  'chixiang-motorcycle-engine-catalog-en.pdf',
  'chixiang-catalogue-moteurs-moto-fr.pdf',
  'chixiang-catalogo-motores-moto-es.pdf',
  'chixiang-catalogo-motores-moto-pt.pdf',
  'chixiang-katalog-dvigatelej-moto-ru.pdf',
  'chixiang-motorcycle-engine-catalog-ar.pdf'
];

export const RETIRED_410_URLS = [
  `${ORIGIN}/zh-cn/`,
  `${ORIGIN}/zh-cn/about`
];

const EXCLUDED_REL_FILES = new Set([
  'en/product-detail.html',
  'pdf/extracted.txt',
  'index.html',
  '404.html'
]);

/**
 * Verify local IndexNow key file exists and holds a valid 32-hex key matching KEY.
 */
export function verifyLocalKeyFile(rootDir = REPO_ROOT) {
  const keyPath = path.join(rootDir, KEY_FILE_NAME);
  if (!fs.existsSync(keyPath)) {
    throw new Error(`Missing IndexNow key file at ${keyPath}`);
  }
  const value = fs.readFileSync(keyPath, 'utf8').trim();
  if (!/^[0-9a-f]{32}$/.test(value)) {
    throw new Error(`Invalid IndexNow key format in ${KEY_FILE_NAME}: expected 32 lowercase hex chars`);
  }
  if (value !== KEY) {
    throw new Error(`Key mismatch: ${KEY_FILE_NAME} contains ${value}, expected ${KEY}`);
  }
  return value;
}

/**
 * Map a repository-relative public file path (HTML or PDF) to its canonical URL,
 * or return null if the path belongs to an internal/non-public directory or asset.
 */
export function filePathToCanonicalUrl(relPath) {
  if (!relPath || typeof relPath !== 'string') return null;
  let norm = relPath.replace(/\\/g, '/').trim().replace(/^\.\//, '').replace(/^\/+/, '');
  if (!norm || EXCLUDED_REL_FILES.has(norm)) return null;

  if (norm.startsWith('pdf/')) {
    if (!norm.endsWith('.pdf')) return null;
    return `${ORIGIN}/${norm}`;
  }

  const slashIdx = norm.indexOf('/');
  if (slashIdx === -1) return null;
  const topDir = norm.slice(0, slashIdx);
  if (!PUBLIC_LANGS.includes(topDir)) return null;
  if (!norm.endsWith('.html')) return null;

  if (norm === `${topDir}/index.html`) {
    return `${ORIGIN}/${topDir}/`;
  }
  if (norm.endsWith('/index.html')) {
    return `${ORIGIN}/${norm.slice(0, -'index.html'.length)}`;
  }
  return `${ORIGIN}/${norm.slice(0, -'.html'.length)}`;
}

/**
 * Normalize an explicit CLI input (full URL, root-relative path, or repo file path) to an absolute https URL on chixiangmotor.com.
 */
export function normalizeExplicitUrl(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^https?:\/\//i.test(trimmed)) {
    const parsed = new URL(trimmed);
    if (parsed.hostname !== HOST) {
      throw new Error(`Refusing URL outside ${HOST}: ${trimmed}`);
    }
    parsed.protocol = 'https:';
    return parsed.toString();
  }

  const asFile = filePathToCanonicalUrl(trimmed);
  if (asFile) return asFile;

  const cleanRel = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${ORIGIN}${cleanRel.replace(/\.html$/i, '')}`;
}

/**
 * Parse `git diff --name-status` output lines into unique public canonical URLs.
 */
export function parseGitDiffLines(diffOutput) {
  const urls = [];
  const seen = new Set();
  for (const rawLine of String(diffOutput || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const parts = line.split('\t');
    const status = parts[0] || '';
    const candidatePaths = status.startsWith('R') || status.startsWith('C')
      ? parts.slice(1, 3)
      : parts.slice(1, 2);
    for (const p of candidatePaths) {
      const url = filePathToCanonicalUrl(p);
      if (url && !seen.has(url)) {
        seen.add(url);
        urls.push(url);
      }
    }
  }
  return urls;
}

/**
 * Collect changed/deleted public HTML & PDF URLs from git commit history.
 */
export function extractChangedPublicUrlsFromGit({ range = null, cwd = REPO_ROOT } = {}) {
  let diffOutput = '';
  if (range) {
    diffOutput = execFileSync('git', ['diff', '--name-status', '-M', range], { cwd, encoding: 'utf8' });
  } else {
    let hasParent = true;
    try {
      execFileSync('git', ['rev-parse', '--verify', 'HEAD~1'], { cwd, stdio: 'ignore' });
    } catch {
      hasParent = false;
    }
    diffOutput = hasParent
      ? execFileSync('git', ['diff', '--name-status', '-M', 'HEAD~1', 'HEAD'], { cwd, encoding: 'utf8' })
      : execFileSync('git', ['diff-tree', '--no-commit-id', '--name-status', '-r', '-M', '--root', 'HEAD'], { cwd, encoding: 'utf8' });
  }
  return parseGitDiffLines(diffOutput);
}

/**
 * Build curated core URLs: 6-lang homepages, about, products, contact, 2 new guides x 6 langs,
 * 6 PDF catalogs, and 2 retired /zh-cn/ 410 URLs.
 */
export function collectCoreUrls() {
  const urls = [];
  for (const lang of PUBLIC_LANGS) {
    urls.push(`${ORIGIN}/${lang}/`);
  }
  for (const lang of PUBLIC_LANGS) {
    urls.push(`${ORIGIN}/${lang}/about`);
  }
  for (const lang of PUBLIC_LANGS) {
    urls.push(`${ORIGIN}/${lang}/products`);
  }
  for (const lang of PUBLIC_LANGS) {
    urls.push(`${ORIGIN}/${lang}/${CONTACT_SLUG_BY_LANG[lang]}`);
  }
  for (const slug of NEW_GUIDE_SLUGS) {
    for (const lang of PUBLIC_LANGS) {
      urls.push(`${ORIGIN}/${lang}/${slug}`);
    }
  }
  for (const pdf of PDF_FILES) {
    urls.push(`${ORIGIN}/pdf/${pdf}`);
  }
  for (const retired of RETIRED_410_URLS) {
    urls.push(retired);
  }
  return [...new Set(urls)];
}

export function loadSitemapUrls(rootDir = REPO_ROOT) {
  const xml = fs.readFileSync(path.join(rootDir, 'sitemap.xml'), 'utf8');
  return [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))];
}

/**
 * Verify that the hosted verification file returns HTTP 200 with text/plain and exact KEY body.
 */
export async function checkKeyLiveOnce(fetchImpl = fetch) {
  const res = await fetchImpl(`${KEY_LOCATION}?t=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  const contentType = res.headers.get('content-type') || '';
  const body = (await res.text()).trim();
  const ok = res.status === 200 && /^text\/plain\b/i.test(contentType) && body === KEY;
  return { ok, status: res.status, contentType, body };
}

export async function waitForKeyLive(maxSeconds = 180, fetchImpl = fetch) {
  const deadline = Date.now() + maxSeconds * 1000;
  let attempt = 0;
  let last = null;
  while (Date.now() < deadline) {
    attempt += 1;
    try {
      last = await checkKeyLiveOnce(fetchImpl);
      if (last.ok) {
        console.log(`[IndexNow] Verified live key ${KEY_LOCATION} (HTTP ${last.status}, ${last.contentType}, attempt ${attempt}).`);
        return last;
      }
      console.log(`[IndexNow] Waiting for ${KEY_LOCATION} (HTTP ${last.status}, ct="${last.contentType}", attempt ${attempt})...`);
    } catch (err) {
      console.log(`[IndexNow] Key probe attempt ${attempt} error: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, 5000));
  }
  throw new Error(`Timed out waiting for live verification key at ${KEY_LOCATION}${last ? ` (last HTTP ${last.status}, ct=${last.contentType})` : ''}`);
}

/**
 * Submit a list of URLs to https://api.indexnow.org/indexnow in batches of <= 10,000.
 */
export async function submitToIndexNow(urlList, { endpoint = INDEXNOW_ENDPOINT, fetchImpl = fetch } = {}) {
  const results = [];
  const batchSize = 10000;
  for (let i = 0; i < urlList.length; i += batchSize) {
    const chunk = urlList.slice(i, i + batchSize);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: chunk
    };
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const text = await res.text().catch(() => '');
    results.push({
      endpoint,
      status: res.status,
      statusText: res.statusText,
      count: chunk.length,
      body: text.slice(0, 300)
    });
  }
  return results;
}

export function parseCliArgs(argv) {
  const opts = {
    allCore: false,
    fullSitemap: false,
    wait: false,
    dryRun: false,
    range: null,
    timeout: 180,
    explicitArgs: []
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all-core') opts.allCore = true;
    else if (arg === '--full-sitemap') opts.fullSitemap = true;
    else if (arg === '--wait') opts.wait = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--range') opts.range = argv[++i] || null;
    else if (arg === '--timeout') opts.timeout = Number(argv[++i]) || 180;
    else if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    else opts.explicitArgs.push(arg);
  }
  return opts;
}

async function main() {
  verifyLocalKeyFile();
  const opts = parseCliArgs(process.argv.slice(2));

  let urlList = [];
  let mode = 'incremental';

  if (opts.allCore) {
    mode = 'all-core';
    urlList = collectCoreUrls();
  } else if (opts.fullSitemap) {
    mode = 'full-sitemap';
    urlList = [...new Set([...loadSitemapUrls(), ...RETIRED_410_URLS])];
  } else if (opts.explicitArgs.length > 0) {
    mode = 'explicit';
    urlList = [...new Set(opts.explicitArgs.map(normalizeExplicitUrl).filter(Boolean))];
  } else {
    urlList = extractChangedPublicUrlsFromGit({ range: opts.range });
  }

  console.log(`[IndexNow] Mode=${mode} | Key=${KEY} | KeyLocation=${KEY_LOCATION} | URLs=${urlList.length}`);

  if (urlList.length === 0) {
    console.log('[IndexNow] No changed public HTML/PDF URLs detected in target git diff; nothing submitted.');
    return;
  }

  if (opts.dryRun) {
    for (const u of urlList) console.log(`  - ${u}`);
    console.log('[IndexNow] Dry run complete (no network POST sent).');
    return;
  }

  if (opts.wait) {
    await waitForKeyLive(opts.timeout);
  } else {
    const check = await checkKeyLiveOnce();
    if (!check.ok) {
      throw new Error(`Live verification file ${KEY_LOCATION} is not ready (HTTP ${check.status}, ct=${check.contentType}). Deploy first or pass --wait.`);
    }
    console.log(`[IndexNow] Live verification key OK (HTTP ${check.status}, ${check.contentType}).`);
  }

  const results = await submitToIndexNow(urlList);
  let failed = false;
  for (const r of results) {
    console.log(`[IndexNow] POST ${r.endpoint} -> HTTP ${r.status} ${r.statusText} | submitted=${r.count}${r.body ? ` | ${r.body}` : ''}`);
    if (r.status < 200 || r.status >= 300) failed = true;
  }
  if (failed) {
    process.exitCode = 1;
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  main().catch((err) => {
    console.error(`[IndexNow] ERROR: ${err.message}`);
    process.exit(1);
  });
}
