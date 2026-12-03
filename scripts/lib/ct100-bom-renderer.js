const fs = require('node:fs');
const path = require('node:path');

const LOCALES_PATH = path.join(__dirname, '..', '..', 'data', 'i18n', 'ct100-bom-locales.json');
let cachedLocales = null;

function loadBomLocales() {
  if (!cachedLocales) {
    cachedLocales = JSON.parse(fs.readFileSync(LOCALES_PATH, 'utf8'));
  }
  return cachedLocales;
}

function loadCt100Catalog(root) {
  const file = path.join(root, 'data', 'bajaj-ct100-parts-catalog.json');
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function localizedField(obj, prefix, lang) {
  return obj[`${prefix}_${lang}`] || obj[`${prefix}_en`] || '';
}

function partAlt(img, partName, lang) {
  if (img && img.alt && img.alt[lang]) return img.alt[lang];
  return partName;
}

function systemCounts(parts) {
  const map = new Map();
  for (const p of parts) {
    const entry = map.get(p.system_group) || { core: 0, fastener: 0, total: 0 };
    if (p.is_fastener) entry.fastener += 1;
    else entry.core += 1;
    entry.total += 1;
    map.set(p.system_group, entry);
  }
  return map;
}

function renderPartCard(part, systemTitle, lang, t, { escapeHtml, escapeAttr }) {
  const name = localizedField(part, 'name', lang);
  const imgs = part.images || [];
  const primary = imgs[0];
  const anchorId = part.part_id.toLowerCase();
  const searchTokens = [
    part.part_id,
    name,
    part.name_en,
    part.name_zh,
    part.key_spec,
    systemTitle,
    part.system_group,
    (part.compatibility || []).join(' ')
  ].filter(Boolean).join(' ').toLowerCase();

  let visualHtml;
  if (primary) {
    const mainAlt = partAlt(primary, name, lang);
    const thumbsHtml = imgs.length > 1
      ? `<div class="ct100-card-thumbs" role="group" aria-label="${escapeAttr(t.viewAngleAria)}">${imgs.map((im, idx) => {
          const thumbAlt = partAlt(im, name, lang);
          return `<button type="button" class="ct100-thumb-btn${idx === 0 ? ' is-active' : ''}" data-ct100-thumb data-src="/${escapeAttr(im.src)}" data-alt="${escapeAttr(thumbAlt)}" aria-label="${escapeAttr(`${t.viewAngleAria} ${idx + 1}`)}" aria-pressed="${idx === 0 ? 'true' : 'false'}"><img src="/${escapeAttr(im.src)}" alt="${escapeAttr(thumbAlt)}" width="48" height="48" loading="lazy" decoding="async"></button>`;
        }).join('')}</div>`
      : '';
    visualHtml = `<div class="ct100-card-media">
      <div class="product-img has-img"><img class="img-fit-contain ct100-card-main-img" src="/${escapeAttr(primary.src)}" alt="${escapeAttr(mainAlt)}" width="${primary.width || 800}" height="${primary.height || 800}" loading="lazy" decoding="async"></div>
      ${thumbsHtml}
    </div>`;
  } else {
    visualHtml = `<div class="ct100-spec-placeholder">
      <span class="ct100-spec-placeholder__eyebrow">${escapeHtml(t.specTagTitle)}</span>
      <strong class="ct100-spec-placeholder__id">${escapeHtml(part.part_id)}</strong>
      <span class="ct100-spec-placeholder__sys">${escapeHtml(systemTitle)}</span>
      <span class="ct100-spec-placeholder__note">${escapeHtml(t.specTagNote)}</span>
    </div>`;
  }

  return `          <article class="product-card ct100-part-card" id="${escapeAttr(anchorId)}" data-ct100-card data-ct100-system="${escapeAttr(part.system_group)}" data-ct100-search="${escapeAttr(searchTokens)}">
            ${visualHtml}
            <div class="product-info ct100-card-body">
              <div class="ct100-card-meta">
                <span class="ct100-sku-badge">${escapeHtml(part.part_id)}</span>
                <span class="ct100-qty-badge">${escapeHtml(t.qtyLabel)}: ${escapeHtml(String(part.qty_per_engine))} ${escapeHtml(part.unit)}</span>
              </div>
              <h3>${escapeHtml(name)}</h3>
              <p class="specs ct100-card-spec">${escapeHtml(part.key_spec)}</p>
              <label class="ct100-pick-label">
                <input type="checkbox" class="ct100-part-checkbox" data-ct100-id="${escapeAttr(part.part_id)}" data-ct100-name="${escapeAttr(name)}" data-ct100-spec="${escapeAttr(part.key_spec)}">
                <span>${escapeHtml(t.pickPart)}</span>
              </label>
            </div>
          </article>`;
}

function renderFastenerRow(part, lang, { escapeHtml, escapeAttr }) {
  const name = localizedField(part, 'name', lang);
  const imgs = part.images || [];
  const primary = imgs[0];
  const searchTokens = [
    part.part_id,
    name,
    part.name_en,
    part.name_zh,
    part.key_spec
  ].filter(Boolean).join(' ').toLowerCase();
  const thumbHtml = primary
    ? `<img class="ct100-fastener-thumb" src="/${escapeAttr(primary.src)}" alt="${escapeAttr(partAlt(primary, name, lang))}" width="44" height="44" loading="lazy" decoding="async">`
    : '';
  return `<tr id="${escapeAttr(part.part_id.toLowerCase())}" data-ct100-fastener-row data-ct100-system="${escapeAttr(part.system_group)}" data-ct100-search="${escapeAttr(searchTokens)}">
                  <td class="btv-col-select"><input type="checkbox" class="ct100-part-checkbox" aria-label="${escapeAttr(part.part_id)}" data-ct100-id="${escapeAttr(part.part_id)}" data-ct100-name="${escapeAttr(name)}" data-ct100-spec="${escapeAttr(part.key_spec)}"></td>
                  <td><code>${escapeHtml(part.part_id)}</code></td>
                  <th><div class="ct100-fastener-cell">${thumbHtml}<span>${escapeHtml(name)}</span></div></th>
                  <td>${escapeHtml(`${part.qty_per_engine} ${part.unit}`)}</td>
                  <td>${escapeHtml(part.key_spec)}</td>
                </tr>`;
}

function renderCt100BomSection(root, lang, helpers) {
  const catalog = loadCt100Catalog(root);
  if (!catalog) return '';
  const { escapeHtml, escapeAttr, rolePath, contactPath, waHref } = helpers;
  const loc = loadBomLocales();
  const t = loc[lang] || loc.en;
  const systems = catalog.systems || [];
  const sysMap = new Map(systems.map((s) => [s.id, s]));
  const counts = systemCounts(catalog.parts || []);
  const coreParts = (catalog.parts || [])
    .filter((p) => !p.is_fastener)
    .sort((a, b) => Number((b.images || []).length > 0) - Number((a.images || []).length > 0));
  const fastenerParts = (catalog.parts || []).filter((p) => p.is_fastener);

  const eng = catalog.complete_engine;
  const engName = localizedField(eng, 'name', lang);
  const engImg = (eng.images || [])[0];
  const engHref = `/${lang}/bajaj-tvs-engines-parts/${eng.detail_product_id}`;
  const engThumbs = (eng.images || []).map((im, idx) => {
    const alt = partAlt(im, engName, lang);
    return `<button type="button" class="ct100-thumb-btn${idx === 0 ? ' is-active' : ''}" data-ct100-thumb data-src="/${escapeAttr(im.src)}" data-alt="${escapeAttr(alt)}" aria-label="${escapeAttr(`${t.viewAngleAria} ${idx + 1}`)}" aria-pressed="${idx === 0 ? 'true' : 'false'}"><img src="/${escapeAttr(im.src)}" alt="${escapeAttr(alt)}" width="56" height="56" loading="lazy" decoding="async"></button>`;
  }).join('');

  const spotlightHtml = `        <div class="ct100-engine-spotlight" data-ct100-card>
          <div class="ct100-engine-spotlight__media">
            <div class="product-img has-img"><img class="img-fit-contain ct100-card-main-img" src="/${escapeAttr(engImg.src)}" alt="${escapeAttr(partAlt(engImg, engName, lang))}" width="${engImg.width || 800}" height="${engImg.height || 800}" loading="lazy" decoding="async"></div>
            <div class="ct100-card-thumbs" role="group" aria-label="${escapeAttr(t.viewAngleAria)}">${engThumbs}</div>
          </div>
          <div class="ct100-engine-spotlight__body">
            <span class="btv-supply-badge btv-supply-badge--engine">${escapeHtml(t.engineCardEyebrow)}</span>
            <h3><a href="${escapeAttr(engHref)}">${escapeHtml(t.engineCardTitle)}</a></h3>
            <p>${escapeHtml(t.engineCardDesc)}</p>
            <div class="ct100-engine-spotlight__actions">
              <a class="btn btn-primary btn-sm" href="${escapeAttr(engHref)}">${escapeHtml(t.engineCardDetailBtn)}</a>
              <label class="ct100-pick-label ct100-pick-label--engine">
                <input type="checkbox" class="ct100-part-checkbox" data-ct100-id="${escapeAttr(eng.part_id)}" data-ct100-name="${escapeAttr(engName)}" data-ct100-spec="99.27 cc SOHC Complete Engine Assembly">
                <span>${escapeHtml(t.engineCardPick)}</span>
              </label>
            </div>
          </div>
        </div>`;

  const tabsHtml = [
    `<button type="button" class="ct100-tab-btn is-active" role="tab" aria-selected="true" data-ct100-tab="all">${escapeHtml(t.allSystemsTab)} <span>(${catalog.parts.length})</span></button>`,
    ...systems.map((sys) => {
      const c = counts.get(sys.id) || { total: 0 };
      const label = localizedField(sys, 'name', lang);
      return `<button type="button" class="ct100-tab-btn" role="tab" aria-selected="false" data-ct100-tab="${escapeAttr(sys.id)}">${escapeHtml(label)} <span>(${c.total})</span></button>`;
    })
  ].join('\n          ');

  const coreCardsHtml = coreParts.map((part) => {
    const sys = sysMap.get(part.system_group);
    const sysTitle = sys ? localizedField(sys, 'name', lang) : part.system_group;
    return renderPartCard(part, sysTitle, lang, t, helpers);
  }).join('\n');

  const fastenerRowsHtml = fastenerParts.map((part) => renderFastenerRow(part, lang, helpers)).join('\n                ');
  const waBase = waHref(lang, 'Bajaj CT100 / Boxer 100 Complete Engine & BOM Parts');
  const contactUrl = contactPath(lang);
  const countInit = t.countTpl.replace('{core}', String(coreParts.length)).replace('{fasteners}', String(fastenerParts.length));

  return `      <section class="section ct100-bom-section" id="ct100-bom-catalog" data-ct100-catalog data-contact-url="${escapeAttr(contactUrl)}" data-wa-url="${escapeAttr(waBase)}" data-count-tpl="${escapeAttr(t.countTpl)}" data-toggle-show="${escapeAttr(t.fastenerToggleShow)}" data-toggle-hide="${escapeAttr(t.fastenerToggleHide)}">
        <div class="container">
          <div class="ct100-section-head">
            <span class="ct100-eyebrow">${escapeHtml(t.sectionEyebrow)}</span>
            <h2 class="section-title">${escapeHtml(t.sectionTitle)}</h2>
            <p class="section-subtitle">${escapeHtml(t.sectionSubtitle)}</p>
          </div>
${spotlightHtml}
          <div class="ct100-controls" id="ct100Controls">
            <div class="ct100-tabs" role="tablist" aria-label="${escapeAttr(t.sectionTitle)}">
          ${tabsHtml}
            </div>
            <div class="ct100-search-row">
              <div class="ct100-search-field">
                <label for="ct100SearchInput">${escapeHtml(t.searchLabel)}</label>
                <input type="search" id="ct100SearchInput" data-ct100-search-input placeholder="${escapeAttr(t.searchPlaceholder)}">
              </div>
              <div class="ct100-filter-count" data-ct100-count>${escapeHtml(countInit)}</div>
            </div>
          </div>
          <div class="products-grid ct100-parts-grid" id="ct100CoreGrid">
${coreCardsHtml}
          </div>
          <div class="ct100-fastener-kit" id="ct100FastenerBlock" data-ct100-system="gaskets-seals-fasteners">
            <div class="ct100-fastener-kit__head">
              <div>
                <span class="btv-supply-badge btv-supply-badge--parts">${escapeHtml(t.fastenerKitBadge)}</span>
                <h3>${escapeHtml(t.fastenerKitTitle)}</h3>
                <p>${escapeHtml(t.fastenerKitDesc)}</p>
              </div>
              <div class="ct100-fastener-kit__actions">
                <label class="ct100-pick-label ct100-pick-label--kit">
                  <input type="checkbox" class="ct100-part-checkbox" data-ct100-id="CX-CT100-FASTENER-KIT" data-ct100-name="${escapeAttr(t.fastenerKitTitle)}" data-ct100-spec="49-item M6/M7x212 & 204 mm cylinder studs, bolts, nuts, washers & clips">
                  <span>${escapeHtml(t.fastenerPickAll)}</span>
                </label>
              </div>
            </div>
            <details class="ct100-fastener-details" id="ct100FastenerDetails">
              <summary class="btn btn-outline btn-sm ct100-fastener-summary" id="ct100FastenerToggle" data-ct100-fasteners-toggle>${escapeHtml(t.fastenerToggleShow)}</summary>
              <div class="responsive-table-wrap ct100-fastener-table-wrap" id="ct100FastenerTableWrap" tabindex="0">
                <table class="specs-table catalog-spec-table btv-bom-table ct100-fastener-table">
                  <thead>
                    <tr>${t.fastenerCols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                  ${fastenerRowsHtml}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
          <div class="btv-quote-basket ct100-quote-basket" id="ct100QuoteBasket" hidden>
            <div class="btv-quote-basket__info">
              <strong>${escapeHtml(t.basketSelected)} (<span data-ct100-basket-count>0</span>)</strong>
            </div>
            <div class="btv-quote-basket__actions">
              <button type="button" class="btn btn-outline btn-sm" data-ct100-basket-clear>${escapeHtml(t.basketClear)}</button>
              <button type="button" class="btn btn-accent btn-sm" data-ct100-basket-form>${escapeHtml(t.basketFormBtn)}</button>
              <button type="button" class="btn btn-primary btn-sm" data-ct100-basket-wa>${escapeHtml(t.basketWaBtn)}</button>
            </div>
          </div>
        </div>
      </section>`;
}

function buildCt100BomSchema(root, lang, { ORIGIN, rolePath, imgSeo }) {
  const catalog = loadCt100Catalog(root);
  if (!catalog) return null;
  const pageUrl = `${ORIGIN}${rolePath('btv-bajaj', lang)}`;
  const engineUrl = `${ORIGIN}/${lang}/bajaj-tvs-engines-parts/${catalog.complete_engine.detail_product_id}`;
  const engineRef = {
    '@type': 'Product',
    '@id': `${engineUrl}#product`,
    name: localizedField(catalog.complete_engine, 'name', lang),
    sku: catalog.complete_engine.part_id
  };
  const schemaParts = (catalog.parts || []).filter((p) => !p.is_fastener && (p.images || []).length > 0);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: localizedField(catalog.complete_engine, 'name', lang) + ' — BOM Spare Parts',
    url: `${pageUrl}#ct100-bom-catalog`,
    numberOfItems: schemaParts.length,
    itemListElement: schemaParts.map((part, idx) => {
      const name = localizedField(part, 'name', lang);
      const firstImg = part.images[0];
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          '@id': `${pageUrl}#${part.part_id.toLowerCase()}`,
          name,
          sku: part.part_id,
          mpn: part.part_id,
          description: `${name} — ${part.key_spec}`,
          brand: { '@type': 'Brand', name: 'CHIXIANG MOTOR' },
          manufacturer: { '@id': `${ORIGIN}/#organization` },
          isRelatedTo: engineRef,
          image: imgSeo.imageObjectNode(firstImg.src, lang, {
            representativeOfPage: false,
            name,
            alt: partAlt(firstImg, name, lang),
            caption: partAlt(firstImg, name, lang)
          }),
          url: `${pageUrl}#${part.part_id.toLowerCase()}`,
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'System Group', value: part.system_group },
            { '@type': 'PropertyValue', name: 'Qty per Engine', value: `${part.qty_per_engine} ${part.unit}` },
            { '@type': 'PropertyValue', name: 'Engineering Specification', value: part.key_spec }
          ]
        }
      };
    })
  };
}

function renderCt100DetailEnhancement(root, lang, { escapeHtml, escapeAttr, rolePath }) {
  const catalog = loadCt100Catalog(root);
  if (!catalog) return '';
  const loc = loadBomLocales();
  const t = loc[lang] || loc.en;
  const counts = systemCounts(catalog.parts || []);
  const bajajHref = rolePath('btv-bajaj', lang);

  const cards = (catalog.systems || []).map((sys) => {
    const c = counts.get(sys.id) || { core: 0, fastener: 0, total: 0 };
    const sysName = localizedField(sys, 'name', lang);
    const sysDesc = localizedField(sys, 'desc', lang);
    return `<div class="feature-item ct100-detail-sys-card">
          <h3><a href="${escapeAttr(`${bajajHref}?sys=${sys.id}#ct100-bom-catalog`)}">${escapeHtml(sysName)} (${c.total})</a></h3>
          <p>${escapeHtml(sysDesc)}</p>
          <a class="btn btn-outline btn-sm" style="margin-top:0.75rem;" href="${escapeAttr(`${bajajHref}?sys=${sys.id}#ct100-bom-catalog`)}">${escapeHtml(t.detailSystemBtn)}</a>
        </div>`;
  }).join('\n        ');

  return `    <section class="section" id="ct100-bom-overview" style="background:var(--bg-secondary);">
      <div class="container">
        <h2 class="section-title">${escapeHtml(t.detailBomTitle)}</h2>
        <p class="section-subtitle">${escapeHtml(t.detailBomSub)}</p>
        <div class="features-grid" style="margin-top:1.5rem;">
        ${cards}
        </div>
        <div class="cta-actions" style="margin-top:2rem;">
          <a class="btn btn-primary btn-lg" href="${escapeAttr(`${bajajHref}#ct100-bom-catalog`)}">${escapeHtml(t.detailBomBtn)}</a>
        </div>
      </div>
    </section>`;
}

module.exports = {
  loadBomLocales,
  loadCt100Catalog,
  renderCt100BomSection,
  buildCt100BomSchema,
  renderCt100DetailEnhancement
};
