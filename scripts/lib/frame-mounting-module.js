/**
 * Shared 6-language renderer and Schema.org helper for
 * "Frame Mounting & Interface Compatibility" across CG Air, HW Water, and Horizontal pages.
 */
const fs = require('node:fs');
const path = require('node:path');
const imgSeo = require('./image-seo-helper');

const LOCALES_PATH = path.join(__dirname, '..', '..', 'data', 'i18n', 'frame-mounting-locales.json');
let cachedLocales = null;

function loadMountingLocales() {
  if (!cachedLocales) {
    cachedLocales = JSON.parse(fs.readFileSync(LOCALES_PATH, 'utf8'));
  }
  return cachedLocales;
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSvgPath(variant) {
  if (variant === 'water') return 'images/mounting/hw-cg-water-cooled-mounting-dimensions.svg';
  if (variant === 'horizontal') return 'images/mounting/horizontal-engine-mounting-dimensions.svg';
  return 'images/mounting/cg-air-cooled-mounting-dimensions.svg';
}

function renderSvgFigure(variant, lang) {
  const rel = getSvgPath(variant);
  const dims = imgSeo.getDims(rel, 1200, 850);
  const alt = imgSeo.getAlt(rel, lang, 'CHIXIANG MOTOR 2D mounting coordinates diagram');
  const caption = imgSeo.getCaption(rel, lang, alt);
  return `<figure style="margin:0;background:#ffffff;border:1px solid var(--border-color);border-radius:10px;overflow:hidden;">
          <img src="/${escapeHtml(rel)}" alt="${escapeHtml(alt)}" width="${dims.width}" height="${dims.height}" loading="lazy" decoding="async" style="width:100%;height:auto;display:block;background:#ffffff;">
          <figcaption style="padding:0.85rem 1rem;font-size:0.88rem;line-height:1.55;color:var(--text-secondary);border-top:1px solid var(--border-color);background:var(--bg-surface,#f8fafc);">${escapeHtml(caption)}</figcaption>
        </figure>`;
}

function renderSimpleTable(headers, rows) {
  const ths = headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
  const trs = rows.map((row) => {
    const [first, ...rest] = row;
    return `<tr><th scope="row">${escapeHtml(first)}</th>${rest.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`;
  }).join('');
  return `<div class="responsive-table-wrap" tabindex="0">
          <table class="specs-table catalog-spec-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>`;
}

/**
 * Render the Frame Mounting & Interface Compatibility HTML block.
 * @param {object} options
 * @param {'cg-air'|'cg-water'|'cg-hub'|'horizontal'} options.mode
 * @param {string} options.lang
 * @param {boolean} [options.includeHeading=true]
 */
function renderFrameMountingSection({ mode, lang, includeHeading = true }) {
  const all = loadMountingLocales();
  const loc = all[lang] || all.en;
  if (!loc) return '';

  let leadHtml = loc.leadCgHub;
  if (mode === 'cg-air') leadHtml = loc.leadAir;
  else if (mode === 'cg-water') leadHtml = loc.leadWater;
  else if (mode === 'horizontal') leadHtml = loc.leadHorizontal;

  let mediaAndCoordsHtml = '';
  if (mode === 'cg-hub') {
    mediaAndCoordsHtml = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.25rem;margin-top:1.25rem;">
        ${renderSvgFigure('air', lang)}
        ${renderSvgFigure('water', lang)}
      </div>
      <div style="margin-top:1.5rem;">
        <h3 style="margin-bottom:0.75rem;">${escapeHtml(loc.coordsTitle)}</h3>
        ${renderSimpleTable(loc.coordsHeaders, loc.coordsRows)}
      </div>`;
  } else if (mode === 'cg-air' || mode === 'cg-water') {
    const isWater = mode === 'cg-water';
    const singleRows = loc.coordsRows.map((row) => [row[0], isWater ? row[2] : row[1]]);
    mediaAndCoordsHtml = `
      <div style="margin-top:1.25rem;">
        ${renderSvgFigure(isWater ? 'water' : 'air', lang)}
      </div>
      <div style="margin-top:1.5rem;">
        <h3 style="margin-bottom:0.75rem;">${escapeHtml(loc.coordsTitle)}</h3>
        ${renderSimpleTable(loc.coordsHeadersSingle, singleRows)}
      </div>`;
  } else if (mode === 'horizontal') {
    mediaAndCoordsHtml = `
      <div style="margin-top:1.25rem;">
        ${renderSvgFigure('horizontal', lang)}
      </div>
      <div style="margin-top:1.5rem;">
        <h3 style="margin-bottom:0.75rem;">${escapeHtml(loc.coordsTitle)}</h3>
        ${renderSimpleTable(loc.coordsHeadersHorizontal || loc.coordsHeadersSingle, loc.coordsRowsHorizontal || [])}
      </div>`;
  }

  const checklistRows = mode === 'horizontal' ? loc.checklistRowsHorizontal : loc.checklistRowsCg;
  const headingHtml = includeHeading ? `<h3>${escapeHtml(loc.sectionTitle)}</h3>` : '';

  return `<div class="catalog-table-block" id="frame-mounting-compatibility" data-frame-mounting="${escapeHtml(mode)}" style="margin-top:2.25rem;">
        ${headingHtml}
        <p style="margin-top:0.5rem;color:var(--text-secondary);line-height:1.7;">${leadHtml}</p>${mediaAndCoordsHtml}
        <div style="margin-top:1.5rem;">
          <h3 style="margin-bottom:0.75rem;">${escapeHtml(loc.checklistTitle)}</h3>
          ${renderSimpleTable(loc.checklistHeaders, checklistRows)}
        </div>
      </div>`;
}

/**
 * Return the 2 GEO Frame-Fitment FAQs as [question, answer] pairs.
 */
function getFrameFaqs(mode, lang) {
  const all = loadMountingLocales();
  const loc = all[lang] || all.en;
  if (!loc) return [];
  return mode === 'horizontal' ? (loc.faqsHorizontal || []) : (loc.faqsCg || []);
}

/**
 * Return Schema.org PropertyValue tuples for Product JSON-LD additionalProperty.
 */
function getProductMountingPropertyPairs(mode) {
  if (mode === 'horizontal') {
    return [
      ['Mounting Standard', 'Standard China horizontal 2-point frame footprint (drop-in installation)'],
      ['Envelope Dimensions', '477 × 280 mm'],
      ['Upper / Lower Mounting Coordinates', 'Upper: 60.5 mm rear / 81 mm up; Lower: 170.5 mm rear / 26 mm down (from crankshaft 0, 0)'],
      ['Countershaft Position', '116.5 mm rear (on crankshaft horizontal centerline)'],
      ['Magneto Stator Options', '8-coil / 12-coil / 18-coil (AC CDI / DC matched to harness connector)']
    ];
  }
  const envelope = mode === 'cg-water' ? '446 × 337 mm' : '430 × 341 mm';
  return [
    ['Mounting Standard', 'Standard China CG 4-point frame footprint (drop-in air/water compatible)'],
    ['Envelope Dimensions', envelope],
    ['Cylinder Tilt Angle', '15°'],
    ['Front Mounting Holes', '2 × φ9 mm (Upper: +95 mm F, +32 mm U; Lower: +66.5 mm F, -60 mm D from crankshaft)'],
    ['Rear Mounting Holes', '2 × φ11 mm (Upper: -156.5 mm R, +70 mm U; Lower: -172 mm R, -92 mm D from crankshaft)'],
    ['Magneto Stator Options', '8-coil / 12-coil / 18-coil (matched to vehicle AC/DC harness plug)']
  ];
}

module.exports = {
  loadMountingLocales,
  getSvgPath,
  renderFrameMountingSection,
  getFrameFaqs,
  getProductMountingPropertyPairs
};
