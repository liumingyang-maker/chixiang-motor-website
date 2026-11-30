const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const ORIGIN = 'https://chixiangmotor.com';
const LANGS = ['en', 'fr', 'es', 'pt', 'ru', 'ar'];
const NEW_SLUGS = [
  '20gp-40hq-motorcycle-engine-container-loading-guide',
  'hw300-20-roller-vs-16-roller-starter-clutch'
];
const PACKAGING_SLUG = 'motorcycle-engine-export-packaging-moq-50-mixed-loading-guide';

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function resolveLocalHref(fromFile, href) {
  const clean = href.split(/[?#]/, 1)[0];
  if (!clean) return true;
  if (clean.endsWith('/')) {
    return fs.existsSync(path.join(root, clean.slice(1), 'index.html'));
  }
  const rel = clean.startsWith('/') ? clean.slice(1) : path.posix.join(path.posix.dirname(fromFile), clean);
  return fs.existsSync(path.join(root, rel)) || fs.existsSync(path.join(root, `${rel}.html`));
}

test('packaging guide calibrates horizontal cartons to 455 x 335 x 320 mm and avoids gross < net contradictions', () => {
  for (const lang of LANGS) {
    const html = read(`${lang}/${PACKAGING_SLUG}.html`);
    assert.ok(html.includes('455') && html.includes('335') && html.includes('320'), `${lang} packaging guide missing 455 × 335 × 320 mm horizontal carton`);
    assert.doesNotMatch(html, /477\s*[×x]\s*395\s*[×x]\s*280|450\s*[×x]\s*280\s*[×x]\s*277|460\s*[×x]\s*300\s*[×x]\s*260|435\s*[×x]\s*285\s*[×x]\s*235/, `${lang} packaging guide must not retain bare horizontal frame sizes as carton dimensions`);
    assert.match(html, /41[.,]5\s*(?:kg|кг)/i, `${lang} packaging guide must note HW350 gross weight >= 41.5 kg above 40.4 kg net`);
  }
});

test('HW300 flagship pages separate primary manual wet clutch from 20-roller starter clutch across 6 languages', () => {
  for (const lang of LANGS) {
    const html = read(`${lang}/cg-engine/hw300-water-cooled-engine.html`);
    assert.doesNotMatch(html, /20-roller one-way clutch \(manual wet multi-plate\)/i, `${lang}/hw300 retains merged English clutch string`);
    assert.doesNotMatch(html, /Embrayage à 20 rouleaux \(manuel multidisque à bain d'huile\)/i, `${lang}/hw300 retains merged French clutch string`);
    if (lang === 'fr') {
      assert.ok(html.includes('roue libre de démarreur à 20 galets') || html.includes('Roue libre de démarreur à 20 galets'), 'FR hw300 must use full phrase roue libre de démarreur à 20 galets');
    }
    const ldScripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    const product = ldScripts.map((m) => JSON.parse(m[1])).find((n) => n['@type'] === 'Product');
    assert.ok(product && Array.isArray(product.additionalProperty), `${lang}/hw300 missing Product JSON-LD`);
    assert.ok(product.additionalProperty.length >= 14, `${lang}/hw300 Product JSON-LD must emit split Primary & Starter Clutch properties`);
  }
});

test('all 12 new guide pages exist, close 6-way hreflang, have Article+FAQPage+BreadcrumbList JSON-LD, zero dead links, and obey redlines', () => {
  const ssot = JSON.parse(read('data/container-loading-specs.json'));
  assert.equal(ssot.families.length, 3);

  const sitemap = read('sitemap.xml');
  const llms = read('llms.txt');
  const llmsFull = read('llms-full.txt');
  const bannedGlobal = /(99%|Top 10|#1|Euro 5|36JZ|18-pole|18 pôles)/i;

  for (const slug of NEW_SLUGS) {
    for (const lang of LANGS) {
      const rel = `${lang}/${slug}.html`;
      const html = read(rel);
      const canonical = `${ORIGIN}/${lang}/${slug}`;
      assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), `${rel}: canonical missing`);
      assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), `sitemap.xml missing ${canonical}`);
      assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${rel}: single H1`);
      assert.doesNotMatch(html, bannedGlobal, `${rel}: banned phrase leaked`);
      assert.match(html, /275[.,]3\s*(?:mL|мл|مل)/i, `${rel}: HW300 actual displacement must remain 275.3 mL`);

      // Bidirectional 6-way hreflang + x-default
      for (const altLang of LANGS) {
        assert.ok(html.includes(`hreflang="${altLang}" href="${ORIGIN}/${altLang}/${slug}"`), `${rel}: missing hreflang ${altLang}`);
      }
      assert.ok(html.includes(`hreflang="x-default" href="${ORIGIN}/en/${slug}"`), `${rel}: missing x-default`);

      // JSON-LD Article + FAQPage + BreadcrumbList (zero Offer / Review / AggregateRating)
      const jsonLds = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
        .map((m) => JSON.parse(m[1]));
      const flat = JSON.stringify(jsonLds);
      assert.ok(flat.includes('Article') && flat.includes('FAQPage') && flat.includes('BreadcrumbList'), `${rel}: missing Article/FAQPage/BreadcrumbList schema`);
      assert.doesNotMatch(flat, /"@type"\s*:\s*"(?:Offer|AggregateRating|Review)"/, `${rel}: banned ecommerce schema`);

      // Regional redlines
      if (lang === 'fr') {
        assert.doesNotMatch(html, /groupage maritime/i, `${rel}: forbidden phrase groupage maritime`);
        assert.doesNotMatch(html, /\bJakarta\b/i, `${rel}: Jakarta forbidden on loading/clutch guide`);
      }
      if (lang === 'es') {
        assert.doesNotMatch(html, /Torito Bajaj RE/i, `${rel}: Torito Bajaj RE forbidden`);
      }
      if (lang === 'ar') {
        assert.match(html, /dir="rtl"/, `${rel}: AR page must set dir="rtl"`);
        assert.ok((html.match(/<bdi dir="ltr">/g) || []).length >= 8, `${rel}: AR page must wrap formulas/models/dimensions in <bdi dir="ltr">`);
      }

      // Container loading SSOT exact figures & zero dead internal links
      if (slug === NEW_SLUGS[0]) {
        assert.ok(html.includes('380 × 355 × 500') && html.includes('455 × 335 × 320') && html.includes('425 × 385 × 530'), `${rel}: missing calibrated carton sizes`);
        assert.ok((html.includes('3.37') || html.includes('3,37')) && (html.includes('2.44') || html.includes('2,44')) && (html.includes('4.34') || html.includes('4,34')), `${rel}: missing 50-unit LCL CBM`);
        assert.ok(html.includes('384') && html.includes('425') && html.includes('300–312'), `${rel}: missing 20GP limits`);
      } else {
        assert.ok(html.includes('hw-20-roller-clutch-assembly'), `${rel}: must reference SSOT HW parts SKU`);
      }

      for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
        const href = m[1];
        if (/^(?:https?:|mailto:|tel:|#)/i.test(href)) continue;
        assert.ok(resolveLocalHref(rel, href), `${rel}: dead internal link ${href}`);
      }
    }
    assert.ok(llms.includes(`${ORIGIN}/en/${slug}`) || llms.includes(`${slug}`), `llms.txt missing ${slug}`);
    assert.ok(llmsFull.includes(`${ORIGIN}/en/${slug}`), `llms-full.txt missing ${slug}`);
  }
});
