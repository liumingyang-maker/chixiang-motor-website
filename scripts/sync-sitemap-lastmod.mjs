#!/usr/bin/env node
/**
 * Chixiang Motor — Deterministic sitemap.xml <lastmod> Synchronizer
 *
 * Keeps every <url><lastmod> in sitemap.xml synchronized with the latest git commit date
 * of its corresponding public HTML/PDF file (or today's UTC date when modified locally
 * in the working tree), without ever downgrading newer existing dates and remaining
 * 100% idempotent in --check mode when nothing changed.
 *
 * Usage:
 *   node scripts/sync-sitemap-lastmod.mjs
 *   node scripts/sync-sitemap-lastmod.mjs --check
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '..');
const ORIGIN = 'https://chixiangmotor.com';
const PUBLIC_LANGS = new Set(['en', 'fr', 'es', 'pt', 'ru', 'ar']);

export function canonicalUrlToRelPath(url) {
  if (!url || !url.startsWith(`${ORIGIN}/`)) return null;
  const rel = url.slice(ORIGIN.length + 1);
  if (!rel) return 'index.html';
  if (rel.startsWith('pdf/')) return rel;
  const seg0 = rel.split('/')[0];
  if (!PUBLIC_LANGS.has(seg0)) return null;
  if (rel.endsWith('/')) return `${rel}index.html`;
  return `${rel}.html`;
}

export function collectGitFileDates(cwd = REPO_ROOT, today = new Date().toISOString().slice(0, 10)) {
  const dateMap = new Map();

  // 1. Scan git log chronologically (newest commit first) to record each path's latest commit date.
  const logOut = execFileSync('git', ['log', '--format=__COMMIT__%cs', '--name-only'], {
    cwd,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024
  });
  let currentDate = null;
  for (const rawLine of logOut.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('__COMMIT__')) {
      currentDate = line.slice('__COMMIT__'.length);
      continue;
    }
    if (currentDate && !dateMap.has(line)) {
      dateMap.set(line, currentDate);
    }
  }

  // 2. Any locally modified or untracked HTML/PDF gets today's date so pre-commit sync captures it.
  const statusOut = execFileSync('git', ['status', '--porcelain'], { cwd, encoding: 'utf8' });
  for (const rawLine of statusOut.split(/\r?\n/)) {
    if (!rawLine || rawLine.length < 4) continue;
    let filePart = rawLine.slice(3).trim();
    if (filePart.includes(' -> ')) {
      filePart = filePart.split(' -> ').pop().trim();
    }
    filePart = filePart.replace(/^"|"$/g, '').replace(/\\/g, '/');
    if (filePart) {
      dateMap.set(filePart, today);
    }
  }

  return dateMap;
}

export function syncSitemapLastmodContent(rawXml, dateMap) {
  let updatedCount = 0;
  const updatedUrls = [];

  const nextXml = rawXml.replace(/<url>([\s\S]*?)<\/url>/g, (block) => {
    const locM = block.match(/<loc>([^<]+)<\/loc>/);
    const lmM = block.match(/<lastmod>([^<]+)<\/lastmod>/);
    if (!locM || !lmM) return block;
    const url = locM[1].trim();
    const relPath = canonicalUrlToRelPath(url);
    if (!relPath) return block;
    const gitDate = dateMap.get(relPath);
    const currentLastmod = lmM[1].trim();
    if (!gitDate || gitDate <= currentLastmod) return block;

    updatedCount += 1;
    updatedUrls.push({ url, from: currentLastmod, to: gitDate });
    return block.replace(`<lastmod>${currentLastmod}</lastmod>`, `<lastmod>${gitDate}</lastmod>`);
  });

  return {
    changed: updatedCount > 0,
    updatedCount,
    updatedUrls,
    nextXml: nextXml.replace(/\r\n/g, '\n')
  };
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const sitemapPath = path.join(REPO_ROOT, 'sitemap.xml');
  const rawXml = fs.readFileSync(sitemapPath, 'utf8');
  const dateMap = collectGitFileDates(REPO_ROOT);
  const res = syncSitemapLastmodContent(rawXml, dateMap);

  if (checkOnly) {
    if (res.changed) {
      for (const u of res.updatedUrls.slice(0, 20)) {
        console.error(`STALE lastmod ${u.url}: ${u.from} -> ${u.to}`);
      }
      if (res.updatedUrls.length > 20) {
        console.error(`... and ${res.updatedUrls.length - 20} more.`);
      }
      console.error(`STALE sitemap.xml: ${res.updatedCount} <lastmod> entries need updating.`);
      process.exit(1);
    }
    console.log('sitemap.xml <lastmod> dates are in sync.');
    return;
  }

  if (res.changed) {
    fs.writeFileSync(sitemapPath, res.nextXml, 'utf8');
    console.log(`Updated ${res.updatedCount} <lastmod> entries in sitemap.xml.`);
  } else {
    console.log('sitemap.xml <lastmod> dates already up to date.');
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  main();
}
