import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import worker from '../workers/site-router.mjs';
import {
  HOST,
  KEY,
  KEY_FILE_NAME,
  KEY_LOCATION,
  ORIGIN,
  PUBLIC_LANGS,
  collectCoreUrls,
  filePathToCanonicalUrl,
  parseGitDiffLines,
  verifyLocalKeyFile
} from '../scripts/submit-indexnow.mjs';
import {
  canonicalUrlToRelPath,
  syncSitemapLastmodContent
} from '../scripts/sync-sitemap-lastmod.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

test('IndexNow key file exists at repo root, matches 32-hex format, and aligns with submit-indexnow.mjs & push-indexnow.js', () => {
  const verified = verifyLocalKeyFile(ROOT);
  assert.match(verified, /^[0-9a-f]{32}$/);
  assert.equal(verified, KEY);
  assert.equal(KEY_LOCATION, `${ORIGIN}/${KEY}.txt`);

  const legacyPush = fs.readFileSync(path.join(ROOT, 'scripts', 'push-indexnow.js'), 'utf8');
  assert.ok(legacyPush.includes(KEY), 'scripts/push-indexnow.js should reference the active IndexNow key');
});

test('.assetsignore and workers/site-router.mjs allow public HTTP 200 text/plain access to the IndexNow key file', async () => {
  const assetsIgnore = fs.readFileSync(path.join(ROOT, '.assetsignore'), 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  assert.ok(!assetsIgnore.includes(KEY_FILE_NAME), `.assetsignore must not ignore ${KEY_FILE_NAME}`);
  assert.ok(!assetsIgnore.includes('*.txt'), '.assetsignore must not ignore root *.txt verification files');

  let capturedAssetUrl = null;
  const mockEnv = {
    ASSETS: {
      async fetch(req) {
        capturedAssetUrl = req.url;
        return new Response(KEY, {
          status: 200,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    }
  };

  const req = new Request(`${ORIGIN}/${KEY_FILE_NAME}`);
  const res = await worker.fetch(req, mockEnv);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') || '', /^text\/plain\b/i);
  assert.equal((await res.text()).trim(), KEY);
  assert.equal(capturedAssetUrl, `${ORIGIN}/${KEY_FILE_NAME}`);
});

test('filePathToCanonicalUrl and parseGitDiffLines map public HTML/PDF changes cleanly and exclude non-public files', () => {
  const sampleDiff = [
    'M\ten/index.html',
    'A\tes/contacto.html',
    'D\tfr/20gp-40hq-motorcycle-engine-container-loading-guide.html',
    'M\tpdf/chixiang-motorcycle-engine-catalog-en.pdf',
    'M\tzh-cn/about.html',
    'M\tads/algerie-moteur-moto-grossiste.html',
    'M\tdocs/geo-entity/README.md',
    'M\tscripts/submit-indexnow.mjs',
    'M\ten/product-detail.html',
    'M\tpdf/extracted.txt',
    'R100\tru/about.html\tru/evidence.html'
  ].join('\n');

  const urls = parseGitDiffLines(sampleDiff);
  assert.deepEqual(urls, [
    `${ORIGIN}/en/`,
    `${ORIGIN}/es/contacto`,
    `${ORIGIN}/fr/20gp-40hq-motorcycle-engine-container-loading-guide`,
    `${ORIGIN}/pdf/chixiang-motorcycle-engine-catalog-en.pdf`,
    `${ORIGIN}/ru/about`,
    `${ORIGIN}/ru/evidence`
  ]);
  assert.equal(filePathToCanonicalUrl('pt/cg-engine/cg200.html'), `${ORIGIN}/pt/cg-engine/cg200`);
});

test('collectCoreUrls produces the full 44-URL core + 2 new guides + 6 PDFs + retired zh-cn batch', () => {
  const core = collectCoreUrls();
  assert.equal(core.length, 44);
  for (const lang of PUBLIC_LANGS) {
    assert.ok(core.includes(`${ORIGIN}/${lang}/`));
    assert.ok(core.includes(`${ORIGIN}/${lang}/about`));
    assert.ok(core.includes(`${ORIGIN}/${lang}/products`));
    assert.ok(core.includes(`${ORIGIN}/${lang}/20gp-40hq-motorcycle-engine-container-loading-guide`));
    assert.ok(core.includes(`${ORIGIN}/${lang}/hw300-20-roller-vs-16-roller-starter-clutch`));
  }
  assert.ok(core.includes(`${ORIGIN}/es/contacto`));
  assert.ok(core.includes(`${ORIGIN}/pt/contato`));
  assert.ok(core.includes(`${ORIGIN}/ru/kontakty`));
  assert.ok(core.includes(`${ORIGIN}/pdf/chixiang-motorcycle-engine-catalog-en.pdf`));
  assert.ok(core.includes(`${ORIGIN}/pdf/chixiang-motorcycle-engine-catalog-ar.pdf`));
  assert.ok(core.includes(`${ORIGIN}/zh-cn/`));
  assert.ok(core.includes(`${ORIGIN}/zh-cn/about`));

  const dryOut = execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'submit-indexnow.mjs'), '--all-core', '--dry-run'], {
    cwd: ROOT,
    encoding: 'utf8'
  });
  assert.match(dryOut, /Mode=all-core/);
  assert.match(dryOut, /URLs=44/);
  assert.match(dryOut, new RegExp(`Host=${HOST}`.replace('Host=', '')));
});

test('sync-sitemap-lastmod helpers map canonical URLs and advance stale lastmod dates deterministically', () => {
  assert.equal(canonicalUrlToRelPath(`${ORIGIN}/en/`), 'en/index.html');
  assert.equal(canonicalUrlToRelPath(`${ORIGIN}/es/contacto`), 'es/contacto.html');
  assert.equal(canonicalUrlToRelPath(`${ORIGIN}/pdf/chixiang-motorcycle-engine-catalog-en.pdf`), 'pdf/chixiang-motorcycle-engine-catalog-en.pdf');

  const sampleXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset>\n  <url>\n    <loc>${ORIGIN}/en/about</loc>\n    <lastmod>2026-11-23</lastmod>\n  </url>\n  <url>\n    <loc>${ORIGIN}/fr/about</loc>\n    <lastmod>2026-12-05</lastmod>\n  </url>\n</urlset>\n`;
  const dateMap = new Map([
    ['en/about.html', '2026-12-01'],
    ['fr/about.html', '2026-11-30']
  ]);

  const synced = syncSitemapLastmodContent(sampleXml, dateMap);
  assert.equal(synced.changed, true);
  assert.equal(synced.updatedCount, 1);
  assert.match(synced.nextXml, /<loc>https:\/\/chixiangmotor\.com\/en\/about<\/loc>\s*<lastmod>2026-12-01<\/lastmod>/);
  assert.match(synced.nextXml, /<loc>https:\/\/chixiangmotor\.com\/fr\/about<\/loc>\s*<lastmod>2026-12-05<\/lastmod>/);
});
