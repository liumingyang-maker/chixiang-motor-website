const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { LANGS, ROUTE_GROUPS } = require('../scripts/i18n-matrix');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const ALL_7 = [...LANGS, 'zh-cn'];

test('CB/Enduro and Horizontal SSOT catalogs are sanitized, split cleanly (224 SKUs total), and all WebP images exist <= 180 KB', () => {
  const cbRaw = read('data/cb-enduro-parts-catalog.json');
  const hzRaw = read('data/horizontal-parts-catalog.json');
  const cb = JSON.parse(cbRaw);
  const hz = JSON.parse(hzRaw);

  assert.equal(cb.parts.length + hz.parts.length, 224, 'total split SKUs must equal 224');
  assert.ok(cb.parts.length >= 190, 'CB/Enduro catalog should hold >= 190 SKUs');
  assert.ok(hz.parts.length >= 20, 'Horizontal catalog should hold >= 20 SKUs');

  const leakRe = /\b(?:Fiona|Игорь|Igor|Liyang|World\s*Motors|WM-\d+|TIEMA|KINGTON|FENG\s*RUI|Zongsheng|Zongshen|Loncin|Lifan)\b|宗申|隆鑫|力帆|翔驰|#10\d{3}|#11\d{3}/i;
  assert.ok(!leakRe.test(cbRaw), 'data/cb-enduro-parts-catalog.json must have zero commercial leaks');
  assert.ok(!leakRe.test(hzRaw), 'data/horizontal-parts-catalog.json must have zero commercial leaks');

  for (const part of [...cb.parts, ...hz.parts]) {
    if (part.has_photo) {
      assert.ok(part.image && part.image.endsWith('.webp'), `${part.part_id}: must point to .webp`);
      const abs = path.join(root, part.image);
      assert.ok(fs.existsSync(abs), `${part.part_id}: missing image ${part.image}`);
      assert.ok(fs.statSync(abs).size <= 180 * 1024, `${part.part_id}: image exceeds 180 KB`);
    }
  }
});

test('all 7 language versions of CB/Horizontal hub & new parts catalog pages render with strict supply boundaries and zero leaks', () => {
  const sitemap = read('sitemap.xml');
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

    const cbParts = read(cbPartsRel);
    assert.match(cbParts, /174MN-3/);
    assert.match(cbParts, /172FMM-5/);
    assert.match(cbParts, /194MQ/);
    assert.match(cbParts, /CX-CB-001/);
    assert.ok(!/Complete\s+(?:PR250|PR300|CBS300|NC450)\s+Engine/i.test(cbParts), `${cbPartsRel} must never claim complete PR/CBS300/NC450 engines`);

    const hzParts = read(hzPartsRel);
    assert.match(hzParts, /1P60FMJ/);
    assert.match(hzParts, /1P39FMB/);
    assert.match(hzParts, /CX-HZ-001/);
    assert.ok(!/Complete\s+1P39FMB\s+Engine/i.test(hzParts), `${hzPartsRel} must never claim complete 1P39FMB engines`);

    if (lang !== 'zh-cn') {
      assert.ok(sitemap.includes(`<loc>https://chixiangmotor.com/${lang}/cb-enduro-engine-parts</loc>`), `sitemap missing ${lang} cb-enduro-engine-parts`);
      assert.ok(sitemap.includes(`<loc>https://chixiangmotor.com/${lang}/horizontal-engine-parts</loc>`), `sitemap missing ${lang} horizontal-engine-parts`);
      assert.match(cbParts, /hreflang="x-default"/);
      assert.match(hzParts, /hreflang="x-default"/);
    }
  }
});
