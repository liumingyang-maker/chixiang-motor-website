const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const LANGS = ['en', 'fr', 'es', 'pt', 'ru', 'ar'];
const AIR_SVG = 'images/mounting/cg-air-cooled-mounting-dimensions.svg';
const WATER_SVG = 'images/mounting/hw-cg-water-cooled-mounting-dimensions.svg';
const HORIZONTAL_SVG = 'images/mounting/horizontal-engine-mounting-dimensions.svg';

const CG_HUB_FILES = {
  en: 'en/cg-engine.html',
  fr: 'fr/cg-engine.html',
  es: 'es/motor-cg.html',
  pt: 'pt/motor-cg.html',
  ru: 'ru/dvigatel-cg.html',
  ar: 'ar/cg-engine.html'
};

const HORIZONTAL_FILES = {
  en: 'en/horizontal-engine.html',
  fr: 'fr/horizontal-engine.html',
  es: 'es/motor-horizontal.html',
  pt: 'pt/motor-horizontal.html',
  ru: 'ru/gorizontalnyj-dvigatel.html',
  ar: 'ar/horizontal-engine.html'
};

test('CAD mounting SVG blueprints meet precision vector styling, title/desc, and locked coordinates', () => {
  for (const [rel, expectedEnvelope] of [
    [AIR_SVG, ['430', '341', 'CG AIR-COOLED ENGINE SERIES']],
    [WATER_SVG, ['446', '337', 'HW / CG WATER-COOLED ENGINE SERIES', 'COOLANT OUTLET', 'WATER PUMP']]
  ]) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing SVG file: ${rel}`);
    const svg = read(rel);
    const svgBody = svg.replace(/<!--[\s\S]*?-->/g, '');
    assert.doesNotMatch(svgBody, /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/, `${rel}: contains unescaped XML ampersand`);
    assert.match(svg, /<title\b[^>]*>[\s\S]+<\/title>/, `${rel}: missing <title>`);
    assert.match(svg, /<desc\b[^>]*>[\s\S]+<\/desc>/, `${rel}: missing <desc>`);
    assert.doesNotMatch(svg, /<linearGradient|<radialGradient|<filter\b/i, `${rel}: must stay flat CAD without gradients/filters`);
    assert.match(svg, /fill="#ffffff"/);
    assert.match(svg, /stroke="#111111" stroke-width="2"/);
    assert.match(svg, /stroke="#444444" stroke-width="0\.9"/);
    assert.match(svg, /stroke="#C62828" stroke-width="0\.8" stroke-dasharray="10 3 2 3"/);
    assert.match(svg, />66\.5</, `${rel}: decimal 66.5 must render as single unbroken text`);
    assert.match(svg, />156\.5</, `${rel}: decimal 156.5 must render as single unbroken text`);
    assert.match(svg, />15°</);
    assert.match(svg, />95</);
    assert.match(svg, />32</);
    assert.match(svg, />60</);
    assert.match(svg, />70</);
    assert.match(svg, />92</);
    assert.match(svg, />172</);
    assert.match(svg, /2 × φ9 mm/);
    assert.match(svg, /2 × φ11 mm/);
    assert.match(svg, /CHIXIANG MOTOR/);
    assert.match(svg, /UNIT: mm/);
    assert.match(svg, /paint-order="stroke" stroke="#ffffff" stroke-width="4"[^>]*>DATUM \(0, 0\)<\/text>/);
    assert.match(svg, /STANDARD CHINA CG MOUNTING FOOTPRINT/);
    assert.match(svg, /Reference mounting coordinates from crankshaft datum\. Confirm final tolerances on formal PI\./);
    for (const token of expectedEnvelope) {
      assert.ok(svg.includes(token), `${rel}: missing expected token "${token}"`);
    }
  }

  // Horizontal Engine 2D CAD SVG (strictly excludes any unverified bolt hole diameter phi)
  assert.ok(fs.existsSync(path.join(root, HORIZONTAL_SVG)), `Missing SVG file: ${HORIZONTAL_SVG}`);
  const hzSvg = read(HORIZONTAL_SVG);
  const hzSvgBody = hzSvg.replace(/<!--[\s\S]*?-->/g, '');
  assert.doesNotMatch(hzSvgBody, /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/, `${HORIZONTAL_SVG}: contains unescaped XML ampersand`);
  assert.match(hzSvg, /<title\b[^>]*>[\s\S]+<\/title>/);
  assert.match(hzSvg, /<desc\b[^>]*>[\s\S]+<\/desc>/);
  assert.doesNotMatch(hzSvg, /<linearGradient|<radialGradient|<filter\b/i);
  assert.doesNotMatch(hzSvg, /φ\s*\d/, `${HORIZONTAL_SVG}: must not fabricate unverified bolt hole diameters`);
  assert.match(hzSvg, />477</);
  assert.match(hzSvg, />280</);
  assert.match(hzSvg, />60\.5</);
  assert.match(hzSvg, />81</);
  assert.match(hzSvg, />170\.5</);
  assert.match(hzSvg, />26</);
  assert.match(hzSvg, />116\.5</);
  assert.match(hzSvg, /COUNTERSHAFT \/ OUTPUT SHAFT/);
  assert.match(hzSvg, /HORIZONTAL ENGINE SERIES/);
  assert.match(hzSvg, /STANDARD CHINA HORIZONTAL MOUNTING FOOTPRINT/);
  assert.match(hzSvg, /UNIT: mm/);
  assert.match(hzSvg, /paint-order="stroke" stroke="#ffffff" stroke-width="4"[^>]*>DATUM \(0, 0\)<\/text>/);
});

test('6-language CG flagship & family pages publish SVG mounting diagrams, coordinate tables, bidirectional links, 3-interface check, and enriched JSON-LD', () => {
  const banned = /(99%|36JZ|18-pole|18 pôles)/i;

  for (const lang of LANGS) {
    // 1. Flagship Air-Cooled (CG150 & CG200) -> links to HW300 Water-Cooled
    for (const slug of ['cg150-air-cooled-engine', 'cg200-air-cooled-engine']) {
      const file = `${lang}/cg-engine/${slug}.html`;
      const html = read(file);
      assert.doesNotMatch(html, banned, `${file}: contains banned term`);
      assert.ok(html.includes(`src="/${AIR_SVG}"`), `${file}: missing air mounting SVG`);
      assert.ok(html.includes(`href="/${lang}/cg-engine/hw300-water-cooled-engine"`), `${file}: missing forward link to HW water engine`);
      assert.ok(html.includes('430 × 341'), `${file}: missing 430x341 envelope`);
      assert.ok(html.includes('156.5') && html.includes('66.5'), `${file}: missing measured decimal coordinates`);
      assert.ok(html.includes('8-coil / 12-coil / 18-coil'), `${file}: missing 8/12/18-coil options`);

      const schemas = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
      assert.equal(schemas.filter((s) => s['@type'] === 'FAQPage').length, 1, `${file}: expected single merged FAQPage`);
      const faq = schemas.find((s) => s['@type'] === 'FAQPage');
      assert.equal(faq.mainEntity.length, 7, `${file}: expected 7 merged FAQs`);
      const product = schemas.find((s) => s['@type'] === 'Product');
      const propNames = (product.additionalProperty || []).map((p) => p.name);
      for (const reqProp of ['Mounting Standard', 'Envelope Dimensions', 'Cylinder Tilt Angle', 'Front Mounting Holes', 'Rear Mounting Holes', 'Magneto Stator Options']) {
        assert.ok(propNames.includes(reqProp), `${file}: Product missing PropertyValue ${reqProp}`);
      }
      assert.ok(
        (product.image || []).some((img) => img.encodingFormat === 'image/svg+xml' && img.contentUrl.endsWith(AIR_SVG)),
        `${file}: Product.image missing ImageObject for air mounting SVG`
      );
    }

    // 2. Flagship Water-Cooled (CG250SB & HW300) -> reverse links to CG200 Air-Cooled
    for (const slug of ['cg250sb-water-cooled-engine', 'hw300-water-cooled-engine']) {
      const file = `${lang}/cg-engine/${slug}.html`;
      const html = read(file);
      assert.doesNotMatch(html, banned, `${file}: contains banned term`);
      assert.ok(html.includes(`src="/${WATER_SVG}"`), `${file}: missing water mounting SVG`);
      assert.ok(html.includes(`href="/${lang}/cg-engine/cg200-air-cooled-engine"`), `${file}: missing reverse link to CG air engine`);
      assert.ok(html.includes('446 × 337'), `${file}: missing 446x337 envelope`);
      assert.ok(html.includes('8-coil / 12-coil / 18-coil'), `${file}: missing 8/12/18-coil options`);

      const schemas = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
      assert.equal(schemas.filter((s) => s['@type'] === 'FAQPage').length, 1, `${file}: expected single merged FAQPage`);
      const faq = schemas.find((s) => s['@type'] === 'FAQPage');
      assert.equal(faq.mainEntity.length, 7, `${file}: expected 7 merged FAQs`);
      const product = schemas.find((s) => s['@type'] === 'Product');
      const propNames = (product.additionalProperty || []).map((p) => p.name);
      for (const reqProp of ['Mounting Standard', 'Envelope Dimensions', 'Cylinder Tilt Angle', 'Front Mounting Holes', 'Rear Mounting Holes', 'Magneto Stator Options']) {
        assert.ok(propNames.includes(reqProp), `${file}: Product missing PropertyValue ${reqProp}`);
      }
    }

    // 3. CG Family Hub Pages -> publish both SVGs and unified table + ItemList Product properties
    const cgFile = CG_HUB_FILES[lang];
    const cgHtml = read(cgFile);
    assert.doesNotMatch(cgHtml, banned, `${cgFile}: contains banned term`);
    assert.ok(cgHtml.includes(`src="/${AIR_SVG}"`), `${cgFile}: missing air SVG`);
    assert.ok(cgHtml.includes(`src="/${WATER_SVG}"`), `${cgFile}: missing water SVG`);
    assert.ok(cgHtml.includes('id="frame-mounting-compatibility"'), `${cgFile}: missing mounting section`);
    assert.ok(cgHtml.includes('430 × 341') && cgHtml.includes('446 × 337'), `${cgFile}: missing dual envelopes`);
    const cgSchemas = [...cgHtml.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
    assert.equal(cgSchemas.filter((s) => s['@type'] === 'FAQPage').length, 1, `${cgFile}: expected single merged FAQPage`);
    const cgList = cgSchemas.find((s) => s['@type'] === 'ItemList');
    const cgFirstProps = cgList.itemListElement[0].item.additionalProperty.map((p) => p.name);
    assert.ok(cgFirstProps.includes('Mounting Standard') && cgFirstProps.includes('Magneto Stator Options'));

    // 4. Horizontal Engine Pages -> SVG figure + 5 measured coords + 3-interface check + enriched JSON-LD + FAQPage
    const hzFile = HORIZONTAL_FILES[lang];
    const hzHtml = read(hzFile);
    assert.doesNotMatch(hzHtml, banned, `${hzFile}: contains banned term`);
    assert.ok(hzHtml.includes('id="frame-mounting-compatibility"'), `${hzFile}: missing frame mounting block`);
    assert.ok(hzHtml.includes(HORIZONTAL_SVG), `${hzFile}: missing horizontal mounting SVG`);
    assert.ok(hzHtml.includes('477 × 280'), `${hzFile}: missing 477 x 280 envelope`);
    assert.ok(hzHtml.includes('60.5') && hzHtml.includes('170.5') && hzHtml.includes('116.5'), `${hzFile}: missing horizontal measured coordinates`);
    assert.ok(hzHtml.includes('8-coil / 12-coil / 18-coil'), `${hzFile}: missing 8/12/18-coil check`);
    assert.doesNotMatch(hzHtml, /156\.5\s*(?:mm|мм|مم)/, `${hzFile}: must not apply CG coordinates to horizontal engine`);
    assert.doesNotMatch(hzHtml, /φ\s*\d/, `${hzFile}: must not fabricate unverified bolt hole diameters for horizontal engine`);
    const hzSchemas = [...hzHtml.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => JSON.parse(m[1]));
    assert.equal(hzSchemas.filter((s) => s['@type'] === 'FAQPage').length, 1, `${hzFile}: expected single FAQPage`);
    const hzFaq = hzSchemas.find((s) => s['@type'] === 'FAQPage');
    assert.ok(hzFaq.mainEntity.some((q) => /477/.test(q.acceptedAnswer.text) && /116\.5/.test(q.acceptedAnswer.text)), `${hzFile}: FAQPage missing horizontal coordinates`);
    const hzList = hzSchemas.find((s) => s['@type'] === 'ItemList');
    const hzFirstProps = hzList.itemListElement[0].item.additionalProperty.map((p) => p.name);
    for (const reqProp of ['Mounting Standard', 'Envelope Dimensions', 'Upper / Lower Mounting Coordinates', 'Countershaft Position', 'Magneto Stator Options']) {
      assert.ok(hzFirstProps.includes(reqProp), `${hzFile}: Product missing PropertyValue ${reqProp}`);
    }
  }
});

test('image manifest, sitemap.xml, llms.txt, and llms-full.txt include mounting SVGs and standardized coordinates', () => {
  const manifest = JSON.parse(read('data/image-seo-manifest.json'));
  assert.equal(manifest.assets[AIR_SVG].mimeType, 'image/svg+xml');
  assert.equal(manifest.assets[WATER_SVG].mimeType, 'image/svg+xml');
  assert.equal(manifest.assets[HORIZONTAL_SVG].mimeType, 'image/svg+xml');

  const sm = read('sitemap.xml');
  assert.ok(sm.includes(`https://chixiangmotor.com/${AIR_SVG}`), 'sitemap.xml missing CG air mounting SVG <image:loc>');
  assert.ok(sm.includes(`https://chixiangmotor.com/${WATER_SVG}`), 'sitemap.xml missing HW/CG water mounting SVG <image:loc>');
  assert.ok(sm.includes(`https://chixiangmotor.com/${HORIZONTAL_SVG}`), 'sitemap.xml missing Horizontal mounting SVG <image:loc>');

  for (const docRel of ['llms.txt', 'llms-full.txt']) {
    const txt = read(docRel);
    assert.ok(txt.includes('430 × 341 mm') && txt.includes('446 × 337 mm') && txt.includes('477 × 280 mm'), `${docRel}: missing envelope metrics`);
    assert.ok(txt.includes('116.5 mm'), `${docRel}: missing horizontal countershaft spec`);
    assert.ok(txt.includes('8-coil / 12-coil / 18-coil'), `${docRel}: missing magneto options`);
    assert.ok(txt.includes(AIR_SVG) && txt.includes(WATER_SVG) && txt.includes(HORIZONTAL_SVG), `${docRel}: missing SVG URLs`);
  }
});
