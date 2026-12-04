const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { LANGS, ROUTE_GROUPS } = require('../scripts/i18n-matrix');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function routeToFile(route) {
  return route.endsWith('/') ? `${route.slice(1)}index.html` : `${route.slice(1)}.html`;
}

test('P0-1: CN221435312U carries verified surface rust-removal title and boundary across all languages and llms files', () => {
  const llms = read('llms.txt');
  const llmsFull = read('llms-full.txt');
  const factPack = read('docs/geo-entity/fact-calibration/COMPANY_FACT_PACK.csv');

  const expectedByLang = {
    en: /Surface Rust Removal Device for Engine Components/i,
    fr: /Dispositif de dérouillage de surface pour composants moteur/i,
    es: /Dispositivo de eliminación de óxido superficial para componentes de motor/i,
    pt: /Dispositivo de remoção de ferrugem superficial para componentes de motor/i,
    ru: /Устройство для удаления поверхностной ржавчины с деталей двигателя/i,
    ar: /جهاز إزالة الصدأ السطحي لمكونات المحرك/
  };

  for (const doc of [llms, llmsFull, factPack]) {
    assert.ok(!/transmission\/lubrication/i.test(doc), 'llms/CSV must not keep erroneous transmission/lubrication wording');
    assert.match(doc, /Surface Rust Removal Device for Engine Components/);
  }
  assert.match(factPack, /一种发动机零部件表面除锈装置/);
  assert.match(read('zh-cn/evidence.html'), /一种发动机零部件表面除锈装置/);
  assert.match(read('zh-cn/evidence.html'), /CN221435312U/);

  for (const lang of LANGS) {
    const aboutHtml = read(routeToFile(ROUTE_GROUPS.about[lang]));
    const evidenceHtml = read(routeToFile(ROUTE_GROUPS.evidence[lang]));
    assert.ok(!/transmission\/lubrication/i.test(aboutHtml), `${lang} about must not have erroneous patent text`);
    assert.ok(!/transmission\/lubrication/i.test(evidenceHtml), `${lang} evidence must not have erroneous patent text`);
    assert.match(aboutHtml, expectedByLang[lang], `${lang} about must include accurate CN221435312U title`);
    assert.match(evidenceHtml, expectedByLang[lang], `${lang} evidence must include accurate CN221435312U title`);
  }
});

test('P0-2: Horizontal lower mount coordinate is 170.5 mm rear / 26 mm down and CX152FMH-6 positioning is unified', () => {
  const llms = read('llms.txt');
  const llmsFull = read('llms-full.txt');
  const specMaster = read('docs/geo-entity/fact-calibration/ENGINE_SPEC_MASTER.csv');

  assert.ok(!/26 mm up/i.test(llmsFull), 'llms-full.txt must not state 26 mm up');
  assert.match(llmsFull, /170\.5 mm rear \/ 26 mm down/);
  assert.match(llms, /170\.5 mm rear \/ 26 mm down/);
  assert.match(llms, /110cc-platform bored-out 125cc-class nominal model/);
  assert.match(llmsFull, /110cc-platform bored-out 125cc-class nominal/);
  assert.match(specMaster, /110cc-platform bored-out 125cc-class nominal model/);

  const wrongDownByLang = {
    en: /170\.5 mm rear \/ 26 mm up/i,
    fr: /170[,.]5 mm arrière \/ 26 mm haut/i,
    es: /170\.5 mm atrás \/ 26 mm arriba/i,
    pt: /170\.5 mm atrás \/ 26 mm acima/i,
    ru: /170\.5 мм назад \/ 26 мм вверх/i,
    ar: /170\.5 مم خلف \/ 26 مم أعلى/
  };
  const rightDownByLang = {
    en: /170\.5 mm rear \/ 26 mm down/,
    fr: /170[,.]5 mm arrière \/ 26 mm bas/,
    es: /170\.5 mm atrás \/ 26 mm abajo/,
    pt: /170\.5 mm atrás \/ 26 mm abaixo/,
    ru: /170\.5 мм назад \/ 26 мм вниз/,
    ar: /170\.5 مم خلف \/ 26 مم للأسفل/
  };

  for (const lang of LANGS) {
    const html = read(routeToFile(ROUTE_GROUPS.horizontal[lang]));
    assert.ok(!wrongDownByLang[lang].test(html), `${lang} horizontal page still has wrong up coordinate`);
    assert.match(html, rightDownByLang[lang], `${lang} horizontal page missing 170.5 mm rear / 26 mm down`);
    assert.match(html, /CX152FMH-6/);
    assert.match(html, /107\s*(?:ml|mL|мл|مل)/i);
  }
});

test('P0-3: Bajaj CT100 unifies 428-14T standard / 428-15T optional + CX-CT100-078 spare and OEM platform reference qualifiers', () => {
  const llms = read('llms.txt');
  const llmsFull = read('llms-full.txt');
  const ct100Detail = read('en/bajaj-tvs-engines-parts/bajaj-boxer-ct100-bm100-complete-engine.html');
  const ct100BomJson = read('data/bajaj-ct100-parts-catalog.json');

  for (const doc of [llms, llmsFull, ct100Detail]) {
    assert.match(doc, /428-14T/);
    assert.match(doc, /428-15T/);
    assert.match(doc, /CX-CT100-078/);
    assert.match(doc, /OEM platform ref|OEM reference benchmark/i);
  }
  assert.match(ct100BomJson, /428-15T standalone aftermarket spare/);
  assert.match(ct100BomJson, /428-14T standard on complete engine/);

  for (const lang of LANGS) {
    const bajajPage = read(routeToFile(ROUTE_GROUPS['btv-bajaj'][lang]));
    assert.match(bajajPage, /428-14T/, `${lang} bajaj page missing 428-14T`);
    assert.match(bajajPage, /428-15T/, `${lang} bajaj page missing 428-15T`);
    assert.match(bajajPage, /CX-CT100-078/, `${lang} bajaj page missing CX-CT100-078`);
    assert.match(bajajPage, /OEM/, `${lang} bajaj page missing OEM qualifier`);
  }
});

test('P0-4: Single-entity CHIXIANG MOTOR and contract/PI warranty remain clean with zero 60-day or 3-entity split copy', () => {
  const forbidden = [
    /重庆德谐科技有限公司/,
    /重庆驰德贸易有限公司/,
    /\b60-day\b/i,
    /\b60 days\b/i,
    /\b60 jours\b/i,
    /\b60 días\b/i,
    /\b60 dias\b/i,
    /\b60 дней\b/,
    /60 يوماً/,
    /到港后 60 天/
  ];

  const targets = [
    'llms.txt',
    'llms-full.txt',
    'zh-cn/about.html',
    'zh-cn/evidence.html'
  ];
  for (const lang of LANGS) {
    for (const role of ['home', 'about', 'evidence', 'horizontal', 'btv-hub', 'btv-bajaj', 'btv-tvs']) {
      targets.push(routeToFile(ROUTE_GROUPS[role][lang]));
    }
  }

  for (const rel of targets) {
    const content = read(rel);
    for (const pattern of forbidden) {
      assert.ok(!pattern.test(content), `${rel} contains forbidden pattern ${pattern}`);
    }
  }
});

test('P0-5: robots.txt allows major search & AI crawlers and Organization sameAs preserves verified entity anchors', () => {
  const robots = read('robots.txt');
  for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    assert.match(robots, new RegExp(`User-agent:\\s*${bot}`), `robots.txt missing ${bot}`);
  }
  assert.match(robots, /Sitemap:\s*https:\/\/chixiangmotor\.com\/sitemap\.xml/);

  const homeEn = read('en/index.html');
  assert.match(homeEn, /"https:\/\/chixiangmotor\.com\/#organization"/);
  assert.match(homeEn, /https:\/\/www\.youtube\.com\/@chixiangmotor/);
  assert.match(homeEn, /https:\/\/www\.linkedin\.com\/company\/chixiang-motor\//);
  assert.match(homeEn, /https:\/\/shop7p518ep539950\.1688\.com\//);
});

test('P0-6: All 7 language evidence pages and llms*.txt carry verified 2023-2026 fair anchors cleanly with zero tracking params', () => {
  const requiredLinks = [
    'https://www.shifair.com/informationDetails/396839.html',
    'https://exhibitors.emagecompany.com/big5/vehicle/mopeihui92.html',
    'https://www.yz-show.com/company-10377.html',
    'https://www.mopei8.com/news/zhanhui/4853.html'
  ];
  const evidenceFiles = [
    'zh-cn/evidence.html',
    ...LANGS.map((lang) => routeToFile(ROUTE_GROUPS.evidence[lang]))
  ];

  for (const rel of evidenceFiles) {
    const html = read(rel);
    for (const booth of ['5T38', '6T69', '2T85']) {
      assert.ok(html.includes(booth), `${rel} missing booth ${booth}`);
    }
    assert.ok(html.indexOf('5T38') < html.indexOf('6T69'), `${rel} must order 2026 (5T38) before 2025 (6T69)`);
    assert.ok(html.indexOf('6T69') < html.indexOf('2T85'), `${rel} must order 2025 (6T69) before 2023 (2T85)`);
    assert.ok(html.includes('MANUFACURE'), `${rel} missing MANUFACURE entity disambiguation note`);
    for (const link of requiredLinks) {
      assert.ok(html.includes(link), `${rel} missing deep link ${link}`);
    }
    assert.ok(html.includes('http://www.mopeihui.cn/index.php?a=lists'), `${rel} missing mopeihui.cn link`);
    assert.ok(!/utm_source=chatgpt\.com/i.test(html), `${rel} must not contain utm_source=chatgpt.com`);
  }

  const llms = read('llms.txt');
  const llmsFull = read('llms-full.txt');
  for (const doc of [llms, llmsFull]) {
    for (const booth of ['5T38', '6T69', '2T85']) {
      assert.ok(doc.includes(booth), `llms file missing booth ${booth}`);
    }
    assert.ok(!/utm_source=chatgpt\.com/i.test(doc), 'llms file must not contain tracking param');
  }
  for (const link of requiredLinks) {
    assert.ok(llmsFull.includes(link), `llms-full.txt missing deep link ${link}`);
  }
  assert.ok(llmsFull.includes('http://www.mopeihui.cn/index.php?a=lists&c=index&catid=27&m=content'), 'llms-full.txt missing mopeihui.cn deep link');

  const scanDirs = ['en', 'fr', 'es', 'pt', 'ru', 'ar', 'zh-cn', 'data', 'scripts'];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(html|json|js|mjs|txt|md|csv)$/i.test(entry.name)) {
        const text = read(full);
        assert.ok(!/utm_source=chatgpt\.com/i.test(text), `${full} contains forbidden tracking param utm_source=chatgpt.com`);
      }
    }
  };
  for (const d of scanDirs) walk(d);
});
