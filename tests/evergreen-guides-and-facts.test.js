const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { TARGETED_GUIDE_ROUTES, LANGS, HREFLANG_MAP, ORIGIN } = require('../scripts/i18n-matrix');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function walkFiles(dir, extRe, out = []) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return out;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    const p = path.posix.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, extRe, out);
    else if (extRe.test(e.name)) out.push(p);
  }
  return out;
}

test('Step 1 Fact Gate: zero 60-day warranty and zero non-negated TVS complete-engine offers sitewide', () => {
  const targets = [
    ...['en', 'fr', 'es', 'pt', 'ru', 'ar', 'zh-cn'].flatMap((d) => walkFiles(d, /\.html$/)),
    'llms.txt',
    'llms-full.txt',
    'data/i18n/core-pages-locales.json',
    'data/i18n/hw-parts-locales.json'
  ];
  const warranty60Re = /\b60[\s-]*(?:day|days|jours|días|dias|d)\b|60\s*(?:дней|дн\.|يوماً|天)|到港后\s*60\s*天/i;
  for (const rel of targets) {
    const text = read(rel);
    assert.doesNotMatch(text, warranty60Re, `${rel}: lingering 60-day warranty copy found`);
  }

  // Retired zh-cn TVS complete-engine detail pages must remain removed
  assert.equal(fs.existsSync(path.join(root, 'zh-cn/bajaj-tvs-engines-parts/tvs-hlx-150-complete-engine.html')), false);
  assert.equal(fs.existsSync(path.join(root, 'zh-cn/bajaj-tvs-engines-parts/tvs-king-200-complete-engine.html')), false);
  for (const tvsFile of LANGS.map((l) => `${l}/tvs-engine-parts.html`)) {
    const html = read(tvsFile);
    assert.doesNotMatch(html, /tvs-hlx-150-complete-engine|tvs-king-200-complete-engine|CX-TVS-HLX150-ENG|CX-TVS-KING200-ENG/);
  }
});

test('Step 2 Guides: 13 targeted pages exist with strict subset hreflang, static tables, 5 FAQs, and clean scripts', () => {
  const sitemap = read('sitemap.xml');
  const slugs = Object.keys(TARGETED_GUIDE_ROUTES);
  assert.equal(slugs.length, 3);
  let pageCount = 0;

  for (const slug of slugs) {
    const group = TARGETED_GUIDE_ROUTES[slug];
    const activeLangs = Object.keys(group);
    for (const lang of LANGS) {
      const rel = `${lang}/${slug}.html`;
      if (!activeLangs.includes(lang)) {
        assert.equal(fs.existsSync(path.join(root, rel)), false, `${rel}: must NOT exist outside target languages`);
        continue;
      }
      pageCount += 1;
      const html = read(rel);
      const url = `${ORIGIN}${group[lang]}`;
      assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${rel}: missing in sitemap.xml`);
      assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${rel}: single visible H1 required`);
      assert.ok(html.includes(`<link rel="canonical" href="${url}">`), `${rel}: self canonical required`);

      // Strict reciprocal hreflang only for published languages of this guide
      for (const l of activeLangs) {
        assert.ok(html.includes(`<link rel="alternate" hreflang="${HREFLANG_MAP[l]}" href="${ORIGIN}${group[l]}">`), `${rel}: missing hreflang=${l}`);
      }
      for (const l of LANGS.filter((x) => !activeLangs.includes(x))) {
        assert.equal(html.includes(`hreflang="${HREFLANG_MAP[l]}"`), false, `${rel}: must NOT advertise non-existent hreflang=${l}`);
      }
      assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}${group.en}">`), `${rel}: x-default -> en required`);

      // Language cleanliness + anti-hype/anti-leak checks (strip language switcher label Русский)
      const mainAndHead = html
        .replace(/<div class="lang-dropdown">[\s\S]*?<\/div>/g, '')
        .replace(/<div class="mobile-nav-langs">[\s\S]*?<\/div>/g, '');
      assert.doesNotMatch(mainAndHead, /[\u4e00-\u9fff]/, `${rel}: zero CJK leakage allowed`);
      if (lang !== 'ru') {
        assert.doesNotMatch(mainAndHead, /[\u0400-\u04ff]/, `${rel}: zero Cyrillic on non-RU page`);
      }
      assert.doesNotMatch(html, /Top\s+10|within\s+24\s+hours|"Offer"|"InStock"|"AggregateRating"|"Review"/i, `${rel}: banned schema/claim`);

      // Answer-first capsule + >=2 static tables + 5 visible FAQs + JSON-LD
      assert.ok(html.includes('class="hw-ai-capsule"'), `${rel}: Answer-First capsule required`);
      assert.ok((html.match(/<table\b/gi) || []).length >= 2, `${rel}: at least 2 static tables required`);

      const ldBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
        .map((m) => JSON.parse(m[1]));
      const flat = ldBlocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
      const faq = flat.find((n) => n['@type'] === 'FAQPage');
      const art = flat.find((n) => {
        const t = Array.isArray(n['@type']) ? n['@type'] : [n['@type']];
        return t.includes('Article') && t.includes('TechArticle');
      });
      const bc = flat.find((n) => n['@type'] === 'BreadcrumbList');
      assert.ok(art, `${rel}: Article/TechArticle schema required`);
      assert.ok(bc, `${rel}: BreadcrumbList schema required`);
      assert.ok(faq && Array.isArray(faq.mainEntity) && faq.mainEntity.length === 5, `${rel}: 5 FAQPage items required`);

      // Verify internal fragment anchors (#cx-cb-*, #cx-hz-*) resolve on target pages
      const bodyOnly = html.slice(html.indexOf('<main>'), html.indexOf('</main>'));
      for (const m of bodyOnly.matchAll(/href="([^"]+#(cx-(?:cb|hz)-[a-z0-9-]+))"/gi)) {
        const targetRel = `${m[1].split('#')[0].slice(1)}.html`;
        const targetHtml = read(targetRel);
        assert.ok(targetHtml.includes(`id="${m[2]}"`), `${rel}: broken SKU anchor ${m[1]}`);
      }
    }
  }
  assert.equal(pageCount, 13);
});

test('Guide 1 displacement calculator renders statically and computes exact swept volume in JS', () => {
  const calcSlug = 'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3';
  for (const lang of ['en', 'ru', 'es', 'pt']) {
    const html = read(`${lang}/${calcSlug}.html`);
    assert.ok(html.includes('id="displacement-calculator"'));
    assert.ok(html.includes('src="/js/engine-displacement-calc.js"'));
    assert.ok(html.includes('197.0'), `${lang}: static fallback 197.0 cc missing`);
    for (const preset of ['162FMJ', '163FML', '172FMM', '175FMM', '174MN-2', '1P60FMJ']) {
      assert.ok(html.includes(`data-disp-preset="${preset}"`), `${lang}: missing preset ${preset}`);
    }
  }

  // Exercise DOM script cleanly with lightweight mock elements
  const makeEl = (val = '') => ({
    value: val, textContent: '', listeners: {},
    attrs: {},
    getAttribute(k) { return this.attrs[k] || null; },
    addEventListener(ev, fn) { this.listeners[ev] = fn; }
  });
  const form = makeEl(); form.attrs['data-unit-label'] = 'cc';
  const bore = makeEl('63.5');
  const stroke = makeEl('62.2');
  const outCc = makeEl();
  const outClass = makeEl();
  const outFormula = makeEl();
  const presets = ['172FMM', '174MN-2', '1P60FMJ'].map((p) => {
    const btn = makeEl(); btn.attrs['data-disp-preset'] = p; return btn;
  });
  const map = { dispCalcForm: form, dispBore: bore, dispStroke: stroke, dispOutCc: outCc, dispOutClass: outClass, dispOutFormula: outFormula };
  const ctx = {
    document: {
      readyState: 'complete',
      getElementById: (id) => map[id] || null,
      querySelectorAll: () => presets,
      addEventListener: () => {}
    },
    Math
  };
  vm.runInNewContext(read('js/engine-displacement-calc.js'), ctx);
  assert.equal(outCc.textContent, '197.0 cc');
  presets[0].listeners.click.call(presets[0]);
  assert.equal(outCc.textContent, '250.0 cc');
  presets[1].listeners.click.call(presets[1]);
  assert.equal(outCc.textContent, '275.3 cc');
  presets[2].listeners.click.call(presets[2]);
  assert.equal(outCc.textContent, '149.9 cc');
});

test('Modularity line-count limit keeps all new scripts <= 250 lines', () => {
  for (const rel of [
    'js/engine-displacement-calc.js',
    'scripts/lib/displacement-calc-html.js',
    'scripts/lib/evergreen-guide-links.js'
  ]) {
    const lines = read(rel).split(/\r?\n/).length;
    assert.ok(lines <= 250, `${rel}: ${lines} lines exceeds 250-line budget`);
  }
});
