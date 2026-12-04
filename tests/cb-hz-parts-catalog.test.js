const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { LANGS, ROUTE_GROUPS } = require('../scripts/i18n-matrix');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const ALL_7 = [...LANGS, 'zh-cn'];
const CJK_RE = /[\u4e00-\u9fff]/;
const CYR_RE = /[\u0400-\u04ff]/;

test('CB/Enduro (198) and Horizontal (26) SSOT catalogs have 100% 6-lang names, zero order_frequency, zero pin mistranslation, and clean WebPs <= 180 KB', () => {
  const cbRaw = read('data/cb-enduro-parts-catalog.json');
  const hzRaw = read('data/horizontal-parts-catalog.json');
  const cb = JSON.parse(cbRaw);
  const hz = JSON.parse(hzRaw);

  assert.equal(cb.parts.length, 198, 'CB/Enduro catalog must hold 198 SKUs');
  assert.equal(hz.parts.length, 26, 'Horizontal catalog must hold 26 SKUs');
  assert.equal(cb.parts.length + hz.parts.length, 224, 'total split SKUs must equal 224');

  assert.ok(!/order_frequency/i.test(cbRaw), 'data/cb-enduro-parts-catalog.json must not expose order_frequency');
  assert.ok(!/order_frequency/i.test(hzRaw), 'data/horizontal-parts-catalog.json must not expose order_frequency');
  assert.ok(!/piston\s+diameter\s+(?:15|17)\s*mm/i.test(cbRaw), 'must not contain piston diameter 15mm/17mm mistranslation');
  assert.ok(!/piston\s+diameter\s+(?:15|17)\s*mm/i.test(hzRaw), 'must not contain piston diameter 15mm/17mm mistranslation');

  const cxCb009 = cb.parts.find((p) => p.part_id === 'CX-CB-009');
  assert.ok(cxCb009 && !cxCb009.engine_models.includes('CG125'), 'CX-CB-009 must exclude CG125');
  const mat009 = (cb.cross_platform_matrix || []).find((m) => m.part_id === 'CX-CB-009');
  assert.ok(!mat009 || !mat009.compatible_models.includes('CG125'), 'CX-CB-009 matrix row must exclude CG125');

  const leakRe = /\b(?:Fiona|Игорь|Igor|Liyang|World\s*Motors|WM-\d+|TIEMA|KINGTON|FENG\s*RUI|Zongsheng|Zongshen|Loncin|Lifan)\b|宗申|隆鑫|力帆|翔驰|#10\d{3}|#11\d{3}/i;
  assert.ok(!leakRe.test(cbRaw), 'data/cb-enduro-parts-catalog.json must have zero commercial leaks');
  assert.ok(!leakRe.test(hzRaw), 'data/horizontal-parts-catalog.json must have zero commercial leaks');

  for (const [label, parts] of [['CB', cb.parts], ['HZ', hz.parts]]) {
    for (const lang of LANGS) {
      const seen = new Set();
      for (const p of parts) {
        assert.ok(p.names && typeof p.names[lang] === 'string' && p.names[lang].trim().length > 0, `${p.part_id}: missing names.${lang}`);
        assert.ok(!CJK_RE.test(p.names[lang]), `${p.part_id}: names.${lang} contains CJK`);
        if (lang !== 'ru') {
          assert.ok(!CYR_RE.test(p.names[lang]), `${p.part_id}: names.${lang} contains Cyrillic`);
        }
        assert.ok(!seen.has(p.names[lang]), `${label} duplicate names.${lang}: ${p.names[lang]}`);
        seen.add(p.names[lang]);
      }
    }
    for (const part of parts) {
      assert.equal(part.order_frequency, undefined, `${part.part_id}: must omit order_frequency`);
      if (part.has_photo) {
        assert.ok(part.image && part.image.endsWith('.webp'), `${part.part_id}: must point to .webp`);
        const abs = path.join(root, part.image);
        assert.ok(fs.existsSync(abs), `${part.part_id}: missing image ${part.image}`);
        assert.ok(fs.statSync(abs).size <= 180 * 1024, `${part.part_id}: image exceeds 180 KB`);
      }
    }
  }
});

test('.assetsignore blocks data/ from public static CDN upload', () => {
  const ai = read('.assetsignore');
  assert.match(ai, /^data\/$/m, '.assetsignore must include data/');
  assert.match(ai, /^data\/\*\*$/m, '.assetsignore must include data/**');
});

test('all 7 language versions of CB/Horizontal hub & parts catalog pages enforce GEO/SEO localization, schemas, and clean markup', () => {
  const sitemap = read('sitemap.xml');
  const cbIds = new Set(JSON.parse(read('data/cb-enduro-parts-catalog.json')).parts.map((p) => p.part_id));
  const hzIds = new Set(JSON.parse(read('data/horizontal-parts-catalog.json')).parts.map((p) => p.part_id));
  const leakRe = /\b(?:Fiona|Игорь|Igor|Liyang|World\s*Motors|WM-\d+|TIEMA|KINGTON|FENG\s*RUI|Zongsheng|Zongshen)\b|#10\d{3}|#11\d{3}/i;

  for (const lang of ALL_7) {
    const cbHubRel = lang === 'zh-cn' ? 'zh-cn/cb-engine.html' : `${ROUTE_GROUPS.cb[lang].slice(1)}.html`;
    const hzHubRel = lang === 'zh-cn' ? 'zh-cn/horizontal-engine.html' : `${ROUTE_GROUPS.horizontal[lang].slice(1)}.html`;
    const cbPartsRel = `${lang}/cb-enduro-engine-parts.html`;
    const hzPartsRel = `${lang}/horizontal-engine-parts.html`;

    for (const rel of [cbHubRel, hzHubRel, cbPartsRel, hzPartsRel]) {
      assert.ok(fs.existsSync(path.join(root, rel)), `missing ${rel}`);
      const html = read(rel);
      assert.ok(!leakRe.test(html), `${rel} contains sensitive commercial leak`);
      assert.ok(!/piston\s+diameter\s+(?:15|17)\s*mm/i.test(html), `${rel} contains piston diameter mistranslation`);
      assert.ok(!/landing-product-image"\.\.\//.test(html), `${rel} contains broken about-hero-img residue`);
      assert.match(html, /<h1\b/i, `${rel} missing H1`);
      assert.match(html, /rel="canonical"/i, `${rel} missing canonical`);
    }

    const cbHub = read(cbHubRel);
    assert.match(cbHub, /CB250-F/);
    assert.match(cbHub, /CB300-F/);
    assert.match(cbHub, /172FMM-3A/);
    assert.match(cbHub, /175FMM-3A/);
    assert.match(cbHub, /cb-enduro-engine-parts/);

    const hzHub = read(hzHubRel);
    assert.match(hzHub, /1P60FMJ/);
    assert.match(hzHub, /WD150/);
    assert.match(hzHub, /horizontal-engine-parts/);

    for (const [partsRel, expectedCount, validSet] of [[cbPartsRel, 198, cbIds], [hzPartsRel, 26, hzIds]]) {
      const html = read(partsRel);
      assert.match(html, /class="pm-consolidation"/, `${partsRel}: missing consolidation rules card`);
      assert.match(html, /id="faq"/, `${partsRel}: missing FAQ section`);
      assert.ok(!/aria-label="Systems"/i.test(html), `${partsRel}: untranslated aria-label="Systems"`);

      // Verify quick-select bundle SKUs exist in SSOT
      for (const m of html.matchAll(/data-bundle-skus="([^"]+)"/g)) {
        for (const id of m[1].split(',').map((s) => s.trim()).filter(Boolean)) {
          assert.ok(validSet.has(id), `${partsRel}: unknown bundle SKU ${id}`);
        }
      }

      if (partsRel === cbPartsRel) {
        const searchM = html.match(/class="pm-search"[^>]*>/);
        assert.ok(searchM && !searchM[0].includes('1P60FMJ'), `${partsRel}: search placeholder must not leak 1P60FMJ`);
        assert.ok(!/>1174MN-3|1174MN-3</.test(html), `${partsRel}: typo 1174MN-3 must be fixed`);
      }

      if (lang !== 'zh-cn') {
        assert.ok(!html.includes('class="pm-sub"'), `${partsRel}: non-zh page must not render .pm-sub`);
        for (const m of html.matchAll(/<h3 class="pm-title">([\s\S]*?)<\/h3>/g)) {
          assert.ok(!CJK_RE.test(m[1]), `${partsRel}: .pm-title contains CJK: ${m[1]}`);
        }
        for (const m of html.matchAll(/<img\b[^>]*\balt="([^"]*)"/g)) {
          assert.ok(!CJK_RE.test(m[1]), `${partsRel}: img alt contains CJK: ${m[1]}`);
        }

        if (lang !== 'ru') {
          // Strip switcher UI (which legitimately shows native link label "Русский") before checking Cyrillic leaks
          const bodyCheck = html
            .replace(/<div class="lang-dropdown">[\s\S]*?<\/div>/g, '')
            .replace(/<div class="mobile-nav-langs">[\s\S]*?<\/div>/g, '')
            .replace(/<span class="footer-langs">[\s\S]*?<\/span>/g, '');
          assert.ok(!CYR_RE.test(bodyCheck), `${partsRel}: non-RU page contains unexpected Cyrillic characters`);
        }

        // Verify full localized ItemList + FAQPage JSON-LD and zero Offer
        const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
        const nodes = scripts.flatMap((m) => {
          const d = JSON.parse(m[1]);
          return d['@graph'] ? d['@graph'] : [d];
        });
        assert.ok(nodes.every((n) => n['@type'] !== 'Offer'), `${partsRel}: must never emit Offer schema`);
        const faqNode = nodes.find((n) => n['@type'] === 'FAQPage');
        assert.ok(faqNode && Array.isArray(faqNode.mainEntity) && faqNode.mainEntity.length === 5, `${partsRel}: expected 5-question FAQPage schema`);
        const listNode = nodes.find((n) => n['@type'] === 'ItemList');
        assert.ok(listNode && listNode.numberOfItems === expectedCount, `${partsRel}: ItemList.numberOfItems must equal ${expectedCount}`);
        assert.equal(listNode.itemListElement.length, expectedCount, `${partsRel}: ItemList.itemListElement must contain all ${expectedCount} SKUs`);
        assert.ok(sitemap.includes(`<loc>https://chixiangmotor.com/${lang}/${partsRel.split('/')[1].replace('.html', '')}</loc>`), `sitemap missing ${partsRel}`);
        assert.match(html, /hreflang="x-default"/);
      }
    }
  }

  // Regional hub assertions (RU/ES/PT)
  const ruHub = read('ru/dvigatel-cb.html');
  assert.match(ruHub, /оптом из Китая/);
  assert.match(ruHub, /KAYO.*Motoland.*Racer/);
  assert.match(read('es/motor-cb.html'), /al por mayor/i);
  assert.match(read('es/motor-cb.html'), /cadenilla/i);
  assert.match(read('pt/motor-cb.html'), /atacado/i);
  assert.match(read('pt/motor-cb.html'), /corrente de comando/i);
  assert.match(read('pt/cb-enduro-engine-parts.html'), /Santos \/ Paranaguá \/ Itajaí/);
});

test('parts-matrix-catalog.js handles filters, bundles, localized WA template, and batch RFQ', () => {
  const js = read('js/parts-matrix-catalog.js');
  assert.match(js, /data-model-filter/);
  assert.match(js, /data-sys-filter/);
  assert.match(js, /data-parts-search/);
  assert.match(js, /data-bundle-skus/);
  assert.match(js, /waPrefix/);
  assert.match(js, /encodeURIComponent\(catalogTag\)/);
  assert.match(js, /encodeURIComponent\(summary\.slice\(0,\s*900\)\)/);
});
