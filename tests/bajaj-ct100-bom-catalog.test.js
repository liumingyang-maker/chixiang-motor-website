const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const LANGS = ['en', 'fr', 'es', 'pt', 'ru', 'ar'];
const SYSTEM_IDS = [
  'crankcase-covers',
  'cylinder-head-valvetrain',
  'cylinder-piston-crankshaft',
  'clutch-primary-drive',
  'transmission-shifting',
  'lubrication-bearings',
  'electrical-magneto',
  'gaskets-seals-fasteners'
];

test('data/bajaj-ct100-parts-catalog.json is sanitized, complete (127 items), and free of temp imports', () => {
  assert.equal(fs.existsSync(path.join(root, 'data', 'imports')), false, 'temporary data/imports must not exist in repo');

  const raw = read('data/bajaj-ct100-parts-catalog.json');
  const catalog = JSON.parse(raw);

  assert.equal(catalog.catalog_meta.sanitized, true);
  assert.equal(catalog.catalog_meta.total_items, 127);
  assert.equal(catalog.catalog_meta.core_parts_count, 78);
  assert.equal(catalog.catalog_meta.fastener_kit_count, 49);
  assert.equal(catalog.parts.length, 127);
  assert.equal(catalog.parts.filter((p) => !p.is_fastener).length, 78);
  assert.equal(catalog.parts.filter((p) => p.is_fastener).length, 49);

  // Sensitive data & internal ERP leak assertions
  assert.doesNotMatch(raw, /\b1[3-9]\d{9}\b/, 'no personal mobile phone numbers');
  assert.doesNotMatch(raw, /¥|￥|\bRMB\b|\bCNY\b|单价|成本|erp_sku|有限公司|配套厂/i, 'no internal pricing/ERP/supplier leaks');

  // Verify CX-CT100-078 & complete engine overview binding
  const sprocket15 = catalog.parts.find((p) => p.part_id === 'CX-CT100-078');
  assert.ok(sprocket15, 'CX-CT100-078 must exist');
  assert.equal(sprocket15.system_group, 'transmission-shifting');
  assert.equal(sprocket15.images[0].src, 'images/bajaj-ct100/bajaj-ct100-front-drive-sprocket-15t-splined.webp');

  const engineImgs = catalog.complete_engine.images.map((im) => im.src);
  assert.deepEqual(engineImgs, [
    'images/bajaj-ct100/bajaj-ct100-engine-assembly-right-side-overview.webp',
    'images/bajaj-ct100/bajaj-ct100-engine-assembly-left-side-overview.webp'
  ]);

  // Verify 8 system groups and localized fields across 6 languages
  assert.deepEqual(catalog.systems.map((s) => s.id), SYSTEM_IDS);
  for (const part of catalog.parts) {
    assert.ok(SYSTEM_IDS.includes(part.system_group), `${part.part_id}: invalid system_group`);
    for (const lang of LANGS) {
      assert.ok(part[`name_${lang}`] && part[`name_${lang}`].trim(), `${part.part_id}: missing name_${lang}`);
    }
  }
});

test('all 54 WebP images exist in images/bajaj-ct100/, stay <= 180 KB, and match SEO manifest', () => {
  const dir = path.join(root, 'images', 'bajaj-ct100');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.webp'));
  assert.equal(files.length, 54, 'expected exactly 54 WebP files in images/bajaj-ct100/');

  const manifest = JSON.parse(read('data/image-seo-manifest.json'));
  const catalog = JSON.parse(read('data/bajaj-ct100-parts-catalog.json'));

  for (const file of files) {
    const rel = `images/bajaj-ct100/${file}`;
    const size = fs.statSync(path.join(root, rel)).size;
    assert.ok(size <= 180 * 1024, `${rel} exceeds 180 KB (${size})`);
    assert.ok(manifest.assets[rel], `${rel} missing from image-seo-manifest.json`);
    for (const lang of LANGS) {
      assert.ok(manifest.assets[rel].alt[lang], `${rel}: missing alt.${lang}`);
    }
  }

  for (const part of catalog.parts) {
    for (const im of part.images || []) {
      assert.ok(fs.existsSync(path.join(root, im.src)), `missing part image on disk: ${im.src}`);
    }
  }
});

test('all 6 language Bajaj brand & CT100 detail pages render BOM UI, bidirectional links, and JSON-LD', () => {
  for (const lang of LANGS) {
    const bajajHtml = read(`${lang}/bajaj-engine-parts.html`);
    assert.ok(bajajHtml.includes('id="ct100-bom-catalog"'), `${lang}: missing #ct100-bom-catalog`);
    assert.ok(bajajHtml.includes('/js/ct100-bom-catalog.js'), `${lang}: missing ct100-bom-catalog.js`);
    assert.ok(bajajHtml.includes('data-ct100-bom-schema'), `${lang}: missing CT100 BOM ItemList schema`);
    assert.ok(bajajHtml.includes('CX-CT100-078'), `${lang}: missing CX-CT100-078`);
    assert.ok(bajajHtml.includes('CX-CT100-F49'), `${lang}: missing 49th fastener F49`);
    assert.ok(bajajHtml.includes('<details class="ct100-fastener-details" id="ct100FastenerDetails">'), `${lang}: fastener table must use semantic <details>`);
    assert.ok(!bajajHtml.includes('id="ct100FastenerTableWrap" hidden'), `${lang}: fastener table must not use hidden/display:none`);
    assert.ok(bajajHtml.includes('sales@chixiangmotor.com'), `${lang}: missing sales email`);
    assert.ok(bajajHtml.includes('19008225410'), `${lang}: missing WhatsApp number`);
    assert.ok(bajajHtml.includes(`/${lang}/bajaj-tvs-engines-parts/bajaj-boxer-ct100-bm100-complete-engine`), `${lang}: missing link to CT100 detail page`);
    assert.doesNotMatch(bajajHtml, /"Offer"|"InStock"|"AggregateRating"|"Review"/, `${lang}: forbidden schema`);

    for (const sys of SYSTEM_IDS) {
      assert.ok(bajajHtml.includes(`data-ct100-tab="${sys}"`), `${lang}: missing tab ${sys}`);
    }
    if (lang === 'ar') {
      assert.match(bajajHtml, /<html[^>]*dir="rtl"/i, 'ar/bajaj-engine-parts.html must keep dir="rtl"');
    }

    const detailHtml = read(`${lang}/bajaj-tvs-engines-parts/bajaj-boxer-ct100-bm100-complete-engine.html`);
    assert.ok(detailHtml.includes('id="ct100-bom-overview"'), `${lang}: CT100 detail missing BOM overview`);
    assert.ok(detailHtml.includes('id="flagshipMainImg"'), `${lang}: CT100 detail missing gallery`);
    assert.ok(detailHtml.includes(`/${lang}/bajaj-engine-parts?sys=transmission-shifting#ct100-bom-catalog`), `${lang}: CT100 detail missing deep-link back to BOM`);
    assert.ok(detailHtml.includes('"isRelatedTo"'), `${lang}: CT100 detail JSON-LD missing isRelatedTo`);
    assert.ok(detailHtml.includes('bajaj-ct100-engine-assembly-right-side-overview.webp'), `${lang}: missing right overview photo`);
    assert.ok(detailHtml.includes('bajaj-ct100-engine-assembly-left-side-overview.webp'), `${lang}: missing left overview photo`);
  }

  assert.match(read('en/bajaj-engine-parts.html'), /<title>[^<]*Bajaj CT100[^<]*<\/title>/i);
  assert.match(read('fr/bajaj-engine-parts.html'), /<title>[^<]*Pièces détachées moteur Bajaj CT100/i);
  assert.match(read('es/bajaj-engine-parts.html'), /<title>[^<]*Repuestos de motor Bajaj CT100/i);
});

test('llms.txt, llms-full.txt, modularity limits, and generator --check gates pass', () => {
  for (const f of ['llms.txt', 'llms-full.txt']) {
    const txt = read(f);
    for (const needle of ['99.27cc', '53.0×45.0mm', '25H-90L', '22×32×5 mm', '6203/6201/6001', 'M6/M7×212', '204 mm', 'CX-CT100-078']) {
      assert.ok(txt.includes(needle), `${f}: missing ${needle}`);
    }
  }

  const rendererLines = read('scripts/lib/ct100-bom-renderer.js').split(/\r?\n/).length;
  const jsLines = read('js/ct100-bom-catalog.js').split(/\r?\n/).length;
  assert.ok(rendererLines <= 380, `ct100-bom-renderer.js too long: ${rendererLines}`);
  assert.ok(jsLines <= 260, `ct100-bom-catalog.js too long: ${jsLines}`);

  for (const script of [
    'scripts/render-bajaj-tvs-catalog.js',
    'scripts/render-hw-parts-catalog.js',
    'scripts/sync-static-pages-image-seo.js',
    'scripts/sync-sitemap-images.js',
    'scripts/sync-sitemap-lastmod.mjs'
  ]) {
    const res = spawnSync(process.execPath, [script, '--check'], { cwd: root, encoding: 'utf8' });
    assert.equal(res.status, 0, `${script} --check failed:\n${res.stdout}\n${res.stderr}`);
  }
});

test('ct100-bom-catalog.js filters by system tab, searches specs/Chinese keywords, switches angles, and submits batch quote', () => {
  const vm = require('node:vm');
  const scriptSrc = read('js/ct100-bom-catalog.js');

  function makeEl(attrs = {}) {
    const listeners = {};
    const classes = new Set();
    return {
      ...attrs,
      hidden: Boolean(attrs.hidden),
      checked: Boolean(attrs.checked),
      value: attrs.value || '',
      textContent: '',
      attributes: { ...attrs },
      classList: {
        toggle(name, force) { force ? classes.add(name) : classes.delete(name); },
        contains(name) { return classes.has(name); }
      },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attributes, k) ? String(this.attributes[k]) : null; },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
      trigger(type, ev = {}) { (listeners[type] || []).forEach((fn) => fn(ev)); }
    };
  }

  const tabTrans = makeEl({ 'data-ct100-tab': 'transmission-shifting' });
  const tabAll = makeEl({ 'data-ct100-tab': 'all' });
  const card078 = makeEl({ 'data-ct100-system': 'transmission-shifting', 'data-ct100-search': 'cx-ct100-078 15t 15齿主动链轮 front drive sprocket' });
  const card034 = makeEl({ 'data-ct100-system': 'lubrication-bearings', 'data-ct100-search': 'cx-ct100-034 6203 deep groove ball bearing 6203' });
  const rowF43 = makeEl({ 'data-ct100-system': 'gaskets-seals-fasteners', 'data-ct100-search': 'cx-ct100-f43 m6/m7x212 缸体拉杆' });
  const row050 = makeEl({ 'data-ct100-system': 'gaskets-seals-fasteners', 'data-ct100-search': 'cx-ct100-050 22x32x5 oil seal' });
  const searchInput = makeEl();
  const countEl = makeEl();
  const fastenerBlock = makeEl();
  const fastenerDetails = makeEl({ open: false });
  const fastenerToggle = makeEl();
  const basket = makeEl({ hidden: true });
  const basketCount = makeEl();
  const basketForm = makeEl();
  const cb078 = makeEl({ 'data-ct100-id': 'CX-CT100-078', 'data-ct100-name': 'Front Drive Sprocket 15T', 'data-ct100-spec': '15T' });
  const storage = {};
  const win = { location: { search: '', href: '' }, sessionStorage: { setItem(k, v) { storage[k] = v; } }, open() {} };

  const rootEl = makeEl({
    'data-contact-url': '/en/contact',
    'data-count-tpl': '{core}|{fasteners}',
    'data-toggle-show': 'Show',
    'data-toggle-hide': 'Hide'
  });
  rootEl.querySelector = (sel) => ({
    '[data-ct100-search-input]': searchInput,
    '[data-ct100-count]': countEl,
    '[data-ct100-fasteners-toggle]': fastenerToggle
  }[sel] || null);
  rootEl.querySelectorAll = (sel) => ({
    '[data-ct100-tab]': [tabAll, tabTrans],
    '#ct100CoreGrid [data-ct100-card]': [card078, card034],
    '[data-ct100-fastener-row]': [rowF43, row050],
    '.ct100-part-checkbox': [cb078]
  }[sel] || []);
  basket.querySelector = (sel) => ({
    '[data-ct100-basket-count]': basketCount,
    '[data-ct100-basket-form]': basketForm
  }[sel] || null);

  vm.runInNewContext(scriptSrc, {
    window: win,
    document: {
      querySelector: (sel) => (sel === '[data-ct100-catalog]' ? rootEl : null),
      getElementById: (id) => ({
        ct100FastenerBlock: fastenerBlock,
        ct100FastenerDetails: fastenerDetails,
        ct100QuoteBasket: basket
      }[id] || null)
    },
    URLSearchParams,
    encodeURIComponent
  });

  // 1. Tab filter
  tabTrans.trigger('click');
  assert.equal(card078.hidden, false);
  assert.equal(card034.hidden, true);

  // 2. Search by spec (22x32x5 / M7 / 6203)
  tabAll.trigger('click');
  searchInput.value = '6203';
  searchInput.trigger('input');
  assert.equal(card034.hidden, false);
  assert.equal(card078.hidden, true);

  searchInput.value = 'm7';
  searchInput.trigger('input');
  assert.equal(rowF43.hidden, false);
  assert.equal(fastenerDetails.open, true, 'fastener <details> auto-opens on fastener search match');

  // 3. Batch quote submit
  cb078.checked = true;
  cb078.trigger('change');
  assert.equal(basket.hidden, false);
  assert.equal(basketCount.textContent, '1');
  basketForm.trigger('click');
  assert.match(win.location.href, /^\/en\/contact\?/);
  assert.match(win.location.href, /btv_brand=bajaj/);
  assert.ok(storage.btv_quote_basket.includes('CX-CT100-078'));
});
