const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex').toUpperCase();

function sourceFileForUrl(rawUrl) {
  const pathname = new URL(rawUrl).pathname;
  return pathname.endsWith('/') ? `${pathname.slice(1)}index.html` : `${pathname.slice(1)}.html`;
}

function decodeNumericEntities(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)));
}

function between(value, start, end) {
  const from = value.indexOf(start);
  assert.notEqual(from, -1, `missing start marker: ${start}`);
  const to = value.indexOf(end, from + start.length);
  assert.notEqual(to, -1, `missing end marker: ${end}`);
  return value.slice(from, to);
}

function around(value, marker, length = 2200) {
  const from = value.indexOf(marker);
  assert.notEqual(from, -1, `missing marker: ${marker}`);
  return value.slice(from, from + length);
}

const sitemapUrls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(match => match[1])
  .filter(url => !url.endsWith('.pdf'));
const publicFiles = sitemapUrls.map(sourceFileForUrl);
const publicSource = decodeNumericEntities([
  ...publicFiles.map(read),
  read('js/latam-cg-products.js'),
  read('js/central-asia-data.js')
].join('\n'));

test('tracking, form and Worker implementation files preserve behavioral contracts', () => {
  const workerIndex = read('workers/contact-api/src/index.mjs');
  assert.match(workerIndex, /handleContactRequest/);

  const mainJs = read('js/main.js');
  assert.match(mainJs, /leadFormEndpoint\s*=\s*'\/api\/contact'/);
  assert.match(mainJs, /AW-16777656395\/Om_nCMCV4swcEMvwmsA-/);
  assert.match(mainJs, /AW-16777656395\/bovKCKOx088cEMvwmsA-/);
  assert.match(mainJs, /cf-turnstile-response/);
  assert.match(mainJs, /gtag_report_conversion\(\)/);

  const ym = read('js/yandex-metrica.js');
  assert.match(ym, /110874170/);
  assert.match(ym, /ym-submit-leadform/);
  assert.match(ym, /ym-open-chat/);

  const ymAlias = read('js/yandex-metrika.js');
  assert.match(ymAlias, /110874170/);
  assert.match(ymAlias, /ym-submit-leadform/);
  assert.match(ymAlias, /ym-open-chat/);
});

test('About pages distinguish industry experience from company registration', () => {
  const required = {
    'en/about.html': [/industry experience since 2003/i, /company registered in 2007/i],
    'es/about.html': [/experiencia en el sector desde 2003/i, /empresa registrada en 2007/i],
    'pt/about.html': [/experiência no setor desde 2003/i, /empresa registrada em 2007/i],
    'ru/about.html': [/опыт работы в отрасли с 2003 года/i, /компания зарегистрирована в 2007 году/i],
    'ar/about.html': [/خبرة في القطاع منذ عام 2003/i, /تم تسجيل الشركة رسميًا عام 2007/i]
  };
  for (const [file, patterns] of Object.entries(required)) {
    const html = decodeNumericEntities(read(file));
    for (const pattern of patterns) assert.match(html, pattern, file);
  }
  for (const pattern of [
    /founded in 2003/i,
    /established in 2003/i,
    /fundada en 2003/i,
    /fundada em 2003/i,
    /основан[а-я]*\s+(?:в\s+)?2003/i,
    /تأسست[^<]{0,60}2003/i
  ]) assert.doesNotMatch(publicSource, pattern, String(pattern));
});

test('all translated catalogues publish the approved HW Water family facts', () => {
  const catalogues = {
    'en/products.html': [/HW Water/, /1\.5 L/, /20-roller/i, /high-output magneto/i, /forward transmission/i],
    'es/products.html': [/HW Water/, /1,5 L/, /20 rodillos/i, /magneto de alta salida/i, /reversa externas/i],
    'pt/products.html': [/HW Water/, /1,5 L/, /20 roletes/i, /magneto de alta saída/i, /ré externas/i],
    'ru/products.html': [/HW Water/, /1,5 л/i, /20-роликовой/i, /магнето повышенной мощности/i, /редукторами реверса/i],
    'ar/products.html': [/HW Water/, /1\.5 لتر/i, /20 بكرة/i, /عالي الخرج/i, /الرجوع الخارجية/i]
  };
  for (const [file, patterns] of Object.entries(catalogues)) {
    const html = decodeNumericEntities(read(file));
    const section = around(html, 'HW Water');
    for (const pattern of patterns) assert.match(section, pattern, `${file}:${pattern}`);
    assert.doesNotMatch(section, /all gears plus built-in reverse|with built-in reverse|reverse gear included/i, file);
  }
});

test('public content removes rejected model and magneto wording', () => {
  assert.doesNotMatch(publicSource, /\bCG150B\b/);
  assert.doesNotMatch(publicSource, /18[- ]pole magneto/i);
  assert.doesNotMatch(publicSource, /18极磁电机/i);
  assert.doesNotMatch(publicSource, /18[- ]stage|18\s+etapas|18\s+estágios|18\s+этапов|18-катушеч|18\s+مرحلة/i);
  for (const llmsFile of ['llms.txt', 'llms-full.txt']) {
    const llms = read(llmsFile);
    assert.doesNotMatch(llms, /18[- ]stage|18[- ]pole/i, `${llmsFile}: rejected magneto wording`);
    assert.match(llms, /high-output DC magneto/i, `${llmsFile}: neutral high-output DC magneto`);
  }
});

test('KPI figures render as static HTML without zero-based JS counter overwrites', () => {
  const mainJs = read('js/main.js');
  assert.doesNotMatch(mainJs, /animateCounters|stat-number\[data-count\]|Math\.floor\(eased \* target\)/);

  const enAbout = read('en/about.html');
  assert.doesNotMatch(enAbout, /\bdata-count=/i);
  for (const token of ['>2007<', '>10,000+<', '>100%<', '>13<']) {
    assert.ok(enAbout.includes(token), `en/about.html missing static KPI ${token}`);
  }
  assert.doesNotMatch(publicSource, /\bdata-count=/i);
});

test('noindex product utility keeps family claims within approved boundaries', () => {
  const utility = decodeNumericEntities(read('en/product-detail.html'));
  const hw = between(utility, "'hanwei': {", "'efi-water': {");
  assert.match(hw, /HW Water Series Heavy-Duty Water-Cooled Engine/);
  assert.match(hw, /1\.5 L/);
  assert.match(hw, /20-roller one-way starter clutch/i);
  assert.match(hw, /high-output magneto/i);
  assert.match(hw, /forward transmission/i);
  assert.doesNotMatch(hw, /18[- ]pole|no slipping|eliminates overheating|reverse gear included/i);

  const balancer = between(utility, "'cg-balancer': {", "'cg-water': {");
  assert.match(balancer, /helps reduce single-cylinder vibration/i);
  assert.doesNotMatch(balancer, /2x longer|dramatically reduced|superior smoothness/i);

  const automatic = between(utility, "'auto-clutch': {", "'parts': {");
  assert.match(automatic, /CG150/);
  assert.match(automatic, /CG175/);
  assert.doesNotMatch(automatic, /CG200|CG250/);
});

test('market pages retain their existing conversion integrations', () => {
  const required = {
    'ru/gorizontalnyj-dvigatel.html': [/action="\/api\/contact"/i, /yandex-metrica\.js/i, /AW-16777656395/],
    'ru/russia/index.html': [/action="\/api\/contact"/i, /yandex-metrica\.js/i, /data-message-turnstile/i],
    'ru/central-asia/index.html': [/id="centralAsiaQuoteForm"/i, /action="\/api\/contact"/i, /data-message-turnstile/i],
    'es/peru/index.html': [/id="latamQuoteForm"/i, /action="\/api\/contact"/i, /AW-16777656395/],
    'es/colombia/index.html': [/id="latamQuoteForm"/i, /action="\/api\/contact"/i, /AW-16777656395/]
  };
  for (const [file, patterns] of Object.entries(required)) {
    const html = read(file);
    for (const pattern of patterns) assert.match(html, pattern, `${file}:${pattern}`);
  }
});

test('every canonical source page has one H1 and a self-referencing canonical', () => {
  for (const url of sitemapUrls) {
    const file = sourceFileForUrl(url);
    const html = read(file);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${file}:H1`);
    const canonicalTags = [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi)].map(match => match[0]);
    assert.equal(canonicalTags.length, 1, `${file}:canonical-count`);
    assert.match(canonicalTags[0], new RegExp(`href=["']${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'), `${file}:canonical-url`);
  }
});

test('the nine shared page groups retain complete five-language hreflang sets', () => {
  const groups = [
    ['/en/', '/es/', '/pt/', '/ru/', '/ar/'],
    ['/en/about', '/es/about', '/pt/about', '/ru/about', '/ar/about'],
    ['/en/products', '/es/products', '/pt/products', '/ru/products', '/ar/products'],
    ['/en/news', '/es/news', '/pt/news', '/ru/news', '/ar/news'],
    ['/en/contact', '/es/contacto', '/pt/contato', '/ru/kontakty', '/ar/contact'],
    ['/en/cg-engine', '/es/motor-cg', '/pt/motor-cg', '/ru/dvigatel-cg', '/ar/cg-engine'],
    ['/en/cb-engine', '/es/motor-cb', '/pt/motor-cb', '/ru/dvigatel-cb', '/ar/cb-engine'],
    ['/en/horizontal-engine', '/es/motor-horizontal', '/pt/motor-horizontal', '/ru/gorizontalnyj-dvigatel', '/ar/horizontal-engine'],
    ['/en/engine-parts', '/es/repuestos-motor', '/pt/pecas-de-motor', '/ru/zapchasti-dvigatelya', '/ar/engine-parts']
  ];
  const languages = ['en', 'es', 'pt', 'ru', 'ar'];
  for (const paths of groups) {
    for (const pagePath of paths) {
      const file = sourceFileForUrl(`https://chixiangmotor.com${pagePath}`);
      const html = read(file);
      languages.forEach((language, index) => {
        const href = `https://chixiangmotor.com${paths[index]}`;
        const tag = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]).find(value => new RegExp(`hreflang=["']${language}["']`, 'i').test(value));
        assert.ok(tag, `${file}:${language}:missing`);
        assert.match(tag, new RegExp(`href=["']${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'), `${file}:${language}:href`);
      });
      const defaultTag = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]).find(value => /hreflang=["']x-default["']/i.test(value));
      assert.ok(defaultTag, `${file}:x-default:missing`);
      assert.match(defaultTag, new RegExp(`href=["']https://chixiangmotor\\.com${paths[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'), `${file}:x-default:href`);
    }
  }
});

test('HW market records never claim reverse or 18-pole magnetos', () => {
  const latam = between(read('js/latam-cg-products.js'), "'hw-water': {", "'engine-spares': {");
  assert.match(latam, /HW Water/);
  assert.match(latam, /Sin reversa interna/i);
  assert.match(latam, /magneto de alta salida/i);
  assert.doesNotMatch(latam, /18[- ]pole|18 polos|según el modelo.*reverse|reversa incorporada/i);

  const centralAsia = between(read('js/central-asia-data.js'), "slug: 'cg-heavy'", '    applications: [');
  assert.match(centralAsia, /name: 'HW Water'/);
  assert.match(centralAsia, /Без встроенного реверса/i);
  assert.match(centralAsia, /магнето повышенной мощности/i);
  assert.doesNotMatch(centralAsia, /18[- ]pole|18-?полюс|CG Heavy/i);
});

test('the noindex product utility remains outside the canonical sitemap', () => {
  assert.doesNotMatch(read('sitemap.xml'), /product-detail/i);
  assert.match(read('en/product-detail.html'), /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex[^"']*["']/i);
});

test('translated contact honeypots do not create an RTL off-canvas viewport', () => {
  const contactPages = ['ar/contact.html', 'es/contacto.html', 'pt/contato.html', 'ru/kontakty.html'];
  for (const file of contactPages) {
    const html = read(file);
    assert.match(html, /class=["']contact-honeypot["']/i, `${file}:honeypot-class`);
    assert.doesNotMatch(html, /<div\b[^>]*style=["'][^"']*left\s*:\s*-9999px/i, `${file}:off-canvas-honeypot`);
  }

  const css = read('css/style.css');
  assert.match(css, /\.contact-honeypot\s*\{[^}]*clip-path\s*:\s*inset\(50%\)/is);
  assert.doesNotMatch(css, /\.contact-honeypot\s*\{[^}]*left\s*:\s*-9999px/is);
});

test('all horizontal owner pages use the existing WebP hero asset', () => {
  const pages = [
    'en/horizontal-engine.html',
    'es/motor-horizontal.html',
    'pt/motor-horizontal.html',
    'ar/horizontal-engine.html'
  ];
  const asset = 'images/horizontal-electric-start/chixiang-cx-horizontal-110-125-electric-start-engine-02.webp';
  assert.ok(fs.existsSync(path.join(root, asset)), `${asset}:missing`);
  for (const file of pages) {
    const html = read(file);
    assert.match(html, /chixiang-cx-horizontal-110-125-electric-start-engine-02\.webp/i, `${file}:webp`);
    assert.doesNotMatch(html, /chixiang-horizontal-electric-start-02\.png/i, `${file}:missing-png`);
  }
});

test('all 6 active export languages enforce single-entity SSOT, defect warranty, relocation + dual patents, YouTube links, and clean terminology', () => {
  const langs = ['en', 'fr', 'es', 'pt', 'ru', 'ar'];
  const htmlFiles = [];
  function walkHtml(dir) {
    for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walkHtml(rel);
      else if (entry.name.endsWith('.html')) htmlFiles.push(rel);
    }
  }
  langs.forEach(walkHtml);
  assert.ok(htmlFiles.length >= 195, `expected 195+ public HTML files, got ${htmlFiles.length}`);

  const globalBanned = /Dexie|Chide|德谐|驰德|designated export division|division export désignée|división de exportación designada|divisão de exportação designada|قسم التصدير المعتمد|Approved factory facts|Approved product family information|Approved family configurations|confirm per approved factory spec|60-day warranty|60 Days After Destination Port Arrival|garantie de 60 jours|garantie 60 jours|garantía de 60 días|garantía por 60 días|garantia de 60 dias|гарантия 60 дней|Гарантия 60 дн|ضمان 60 يوماً|ضمان الـ 60 يوماً|International 5-speed/i;
  for (const rel of htmlFiles) {
    const html = read(rel);
    assert.doesNotMatch(html, globalBanned, `${rel}: leaked banned/stale entity or warranty phrase`);
    if (rel.startsWith('fr/')) {
      assert.doesNotMatch(html, /\bCB125\b|Centre de preuves/, `${rel}: stale FR badge or Evidence phrasing`);
    }
    if (rel.startsWith('ru/')) {
      assert.doesNotMatch(html, /водянк|обкатк|Центр доказательств|Центре доказательств/i, `${rel}: informal RU term present`);
    }
  }

  for (const lang of langs) {
    const about = read(`${lang}/about.html`);
    assert.match(about, /Baishiyi|Байшии|بايشي/i, `${lang}/about.html: missing Baishiyi relocation history`);
    assert.match(about, /CN221406869U/, `${lang}/about.html: missing patent CN221406869U`);
    assert.match(about, /CN221435312U/, `${lang}/about.html: missing patent CN221435312U`);
    assert.match(about, /href="https:\/\/www\.youtube\.com\/@chixiangmotor"/, `${lang}/about.html: missing clickable YouTube link`);

    const evidence = read(`${lang}/evidence.html`);
    assert.match(evidence, /CN221406869U/, `${lang}/evidence.html: missing patent CN221406869U`);
    assert.match(evidence, /CN221435312U/, `${lang}/evidence.html: missing patent CN221435312U`);
    assert.match(evidence, /href="https:\/\/www\.youtube\.com\/@chixiangmotor"/, `${lang}/evidence.html: missing clickable YouTube link`);
  }

  const enTvs = read('en/tvs-engine-parts.html');
  assert.doesNotMatch(enTvs, /CX-TVS-HLX150-ENG|CX-TVS-KING200-ENG|tvs-hlx-150-complete-engine|tvs-king-200-complete-engine/);
  assert.match(enTvs, /Aftermarket Spare Parts Only/i);

  // CG150 air-cooled stays 149 cc across all 6 languages; no Torito brand misuse in ES; EN about merges 100%
  assert.match(read('en/about.html'), /<div class="stat-number">100%<\/div>/);
  assert.doesNotMatch(read('en/cg-engine.html'), /<h1>CG Motorcycle Engine<\/h1>[\s\S]*<h2>CG Motorcycle Engine<\/h2>/i);
  for (const lang of langs) {
    assert.doesNotMatch(read(`${lang}/index.html`), /CG150[^<\n]{0,40}149[.,]5/i, `${lang}/index.html: CG150 air spotlight must use 149 not 149.5`);
    assert.doesNotMatch(read(`${lang}/products.html`), /cg150-air-cooled-engine[\s\S]{0,220}149[.,]5/i, `${lang}/products.html: CG150 air card must use 149 not 149.5`);
  }
  for (const rel of htmlFiles.filter(f => f.startsWith('es/'))) {
    assert.doesNotMatch(read(rel), /\bTorito\b/i, `${rel}: Torito should be normalized to Bajaj RE 4S aftermarket compatibility`);
  }
});

test('v2.1 GEO/SEO & supply-boundary regression: zero 60-day warranty, TVS parts-only, CT100 dual supply, and Wave 110/130cc horizontal coverage', () => {
  const llms = `${read('llms.txt')}\n${read('llms-full.txt')}`;
  assert.doesNotMatch(llms, /60-day|60 days|60 jours|CX-TVS-HLX150-ENG|CX-TVS-KING200-ENG|tvs-hlx-150-complete-engine|tvs-king-200-complete-engine/i);

  for (const lang of ['en', 'fr', 'es', 'pt', 'ru', 'ar']) {
    const tvsPage = read(`${lang}/tvs-engine-parts.html`);
    assert.doesNotMatch(tvsPage, /tvs-hlx-150-complete-engine|tvs-king-200-complete-engine|CX-TVS-HLX150-ENG|CX-TVS-KING200-ENG/);
    const bajajPage = read(`${lang}/bajaj-engine-parts.html`);
    assert.match(bajajPage, /bajaj-boxer-ct100-bm100-complete-engine/);
    assert.match(bajajPage, /CX-BJ-CT100-ENG/);
    assert.match(bajajPage, /CX-BJ-CT100-CY|CX-BJ-CT100-CC/);
  }

  const enHorizontal = read('en/horizontal-engine.html');
  for (const kw of ['Wave 110', '130cc', 'dual-clutch', 'single-clutch', 'tricycle', '1P52FMH', '110–150']) {
    assert.ok(enHorizontal.toLowerCase().includes(kw.toLowerCase()), `en/horizontal-engine.html missing keyword: ${kw}`);
    assert.ok(llms.toLowerCase().includes(kw.toLowerCase()), `llms*.txt missing keyword: ${kw}`);
  }
});
