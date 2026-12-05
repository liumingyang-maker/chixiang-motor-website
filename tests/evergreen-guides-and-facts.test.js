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

      // Verify <title> length <= 75 chars (60-75 golden window)
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      assert.ok(titleMatch, `${rel}: missing <title>`);
      assert.ok(titleMatch[1].length <= 75, `${rel}: <title> length ${titleMatch[1].length} exceeds 75 chars (${titleMatch[1]})`);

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
    assert.ok(html.includes('196.98'), `${lang}: static geometric 196.98 missing`);
    assert.ok(html.includes(`data-calc-lang="${lang}"`), `${lang}: data-calc-lang missing`);
    for (const preset of ['162FMJ', '163FML', '172FMM', '175FMM', '174MN-2', '1P60FMJ']) {
      assert.ok(html.includes(`data-disp-preset="${preset}"`), `${lang}: missing preset ${preset}`);
    }
    if (lang !== 'en') {
      assert.doesNotMatch(html, /CG200 \/ CX163FML \(197\.0 cc · 200cc class\)/, `${lang}: English calculator default leaked`);
    }
  }

  // Exercise DOM script cleanly across all 4 languages
  const runCalc = (lang, unitLabel) => {
    const makeEl = (val = '') => ({
      value: val, textContent: '', listeners: {}, attrs: {},
      getAttribute(k) { return this.attrs[k] || null; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; }
    });
    const form = makeEl();
    form.attrs['data-unit-label'] = unitLabel;
    form.attrs['data-calc-lang'] = lang;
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
        documentElement: { lang },
        getElementById: (id) => map[id] || null,
        querySelectorAll: () => presets,
        addEventListener: () => {}
      },
      Math
    };
    vm.runInNewContext(read('js/engine-displacement-calc.js'), ctx);
    return { outCc, outClass, outFormula, presets };
  };

  const enRun = runCalc('en', 'cc');
  assert.equal(enRun.outCc.textContent, '196.98 cc');
  enRun.presets[0].listeners.click.call(enRun.presets[0]);
  assert.equal(enRun.outCc.textContent, '249.99 cc');
  assert.match(enRun.outClass.textContent, /249\.9 mL/);
  enRun.presets[1].listeners.click.call(enRun.presets[1]);
  assert.equal(enRun.outCc.textContent, '275.25 cc');
  enRun.presets[2].listeners.click.call(enRun.presets[2]);
  assert.equal(enRun.outCc.textContent, '149.85 cc');
  assert.match(enRun.outClass.textContent, /149\.8 mL/);

  for (const [lang, unit, expectedWord] of [
    ['ru', 'см³', 'по каталогу'],
    ['es', 'cc', 'catálogo'],
    ['pt', 'cc', 'catálogo']
  ]) {
    const r = runCalc(lang, unit);
    r.presets[0].listeners.click.call(r.presets[0]);
    assert.ok(r.outClass.textContent.includes(expectedWord), `${lang}: preset label not localized`);
    assert.doesNotMatch(r.outClass.textContent, /\bclass\b|commercial 300-class/i, `${lang}: English leak in JS preset`);
  }
});

test('Audit P0/P1 invariants: FOB USD pricing, zero banned typos, 13/13 llms URLs & internal links', () => {
  // 1. Guide 2 public USD FOB bands & non-defensive FAQ #1
  const priceSlug = 'china-motorcycle-engine-wholesale-price-bom-cost-guide';
  for (const lang of ['en', 'es', 'fr', 'ar', 'ru']) {
    const html = read(`${lang}/${priceSlug}.html`);
    for (const usd of ['USD 115', 'USD 120', 'USD 155', 'USD 190', 'USD 135']) {
      assert.ok(html.includes(usd), `${lang}/${priceSlug}.html: missing ${usd}`);
    }
    assert.doesNotMatch(
      html,
      /Why won&#39;t CHIXIANG|Why won't CHIXIANG|Por qué no publican|Pourquoi n&#39;y a-t-il pas|Pourquoi n'y a-t-il pas|لماذا لا تنشر CHIXIANG|Почему на сайте не опубликован/i,
      `${lang}/${priceSlug}.html: defensive FAQ #1 still present`
    );
  }

  // 2. Sitewide zero banned typos / unverified figures
  const allTargets = [
    ...['en', 'fr', 'es', 'pt', 'ru', 'ar'].flatMap((d) => walkFiles(d, /\.html$/)),
    'data/i18n/core-pages-locales.json',
    ...fs.readdirSync(path.join(root, 'data', 'i18n', 'guides')).map((f) => `data/i18n/guides/${f}`)
  ];
  const bannedRe = /GB\/T\s*5363|Cotes exactas|مسامير البلي|\u041c\u041eQ|Более 70\s*%/;
  for (const rel of allTargets) {
    assert.doesNotMatch(read(rel), bannedRe, `${rel}: banned string detected`);
  }

  // 3. llms.txt & llms-full.txt contain all 13/13 targeted guide URLs
  const llms = read('llms.txt');
  const llmsFull = read('llms-full.txt');
  for (const group of Object.values(TARGETED_GUIDE_ROUTES)) {
    for (const relUrl of Object.values(group)) {
      const fullUrl = `${ORIGIN}${relUrl}`;
      assert.ok(llms.includes(fullUrl), `llms.txt missing ${fullUrl}`);
      assert.ok(llmsFull.includes(fullUrl), `llms-full.txt missing ${fullUrl}`);
    }
  }

  // 4. Internal guide links present on en/bajaj-tvs-engines-parts.html and ru/gorizontalnyj-dvigatel.html
  const enBtv = read('en/bajaj-tvs-engines-parts.html');
  assert.ok(enBtv.includes('/en/china-motorcycle-engine-wholesale-price-bom-cost-guide'));
  assert.ok(enBtv.includes('/en/chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3'));

  const ruHoriz = read('ru/gorizontalnyj-dvigatel.html');
  assert.ok(ruHoriz.includes('/ru/chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3'));
  assert.ok(ruHoriz.includes('/ru/china-motorcycle-engine-wholesale-price-bom-cost-guide'));
});

test('Agentic Browsing fixes: zero <ul role="navigation"> sitewide & Markdown links in llms*.txt', () => {
  const htmlFiles = [
    ...['en', 'fr', 'es', 'pt', 'ru', 'ar', 'zh-cn', 'images/factory-showcase'].flatMap((d) => walkFiles(d, /\.html$/))
  ];
  for (const rel of htmlFiles) {
    const html = read(rel);
    assert.doesNotMatch(html, /<ul\b[^>]*\brole=["']navigation["']/i, `${rel}: invalid role="navigation" on <ul>`);
    if (html.includes('<nav class="navbar"')) {
      assert.match(html, /<nav\b[^>]*class="navbar"[^>]*\baria-label=["'][^"']+["'][^>]*>/i, `${rel}: <nav class="navbar"> missing aria-label`);
    }
  }

  for (const llmsFile of ['llms.txt', 'llms-full.txt']) {
    const txt = read(llmsFile);
    assert.match(txt, /^# CHIXIANG MOTOR/m, `${llmsFile}: missing top # H1 heading`);
    const mdLinks = [...txt.matchAll(/\[[^\]]+\]\(https:\/\/chixiangmotor\.com\/[^)]*\)/g)];
    assert.ok(mdLinks.length >= 20, `${llmsFile}: expected Markdown links [Title](https://...)`);
    // Ensure zero bare/unlinked http(s):// URLs remain outside Markdown link targets ](url)
    const strippedMdTargets = txt.replace(/\]\(https?:\/\/[^)\s]+\)/g, ']()');
    assert.doesNotMatch(strippedMdTargets, /https?:\/\//i, `${llmsFile}: bare unlinked URL remains`);
  }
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
