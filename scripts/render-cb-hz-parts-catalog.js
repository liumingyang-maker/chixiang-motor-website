#!/usr/bin/env node
/**
 * Render 7-language CB/Enduro & Horizontal Engine Spare Parts catalog pages
 * from data/cb-enduro-parts-catalog.json, data/horizontal-parts-catalog.json,
 * and data/i18n/cb-hz-parts-locales.json.
 *
 * Usage:
 *   node scripts/render-cb-hz-parts-catalog.js
 *   node scripts/render-cb-hz-parts-catalog.js --check
 */
const fs = require('node:fs');
const path = require('node:path');
const { officialSameAs } = require('./site-entity-manifest');
const { applyToHtml } = require('./apply-site-entity-schema');
const {
  ORIGIN,
  ORG_ID,
  WEBSITE_ID,
  LANGS,
  LOCALE_CHROME,
  escapeHtml,
  escapeAttr,
  rolePath,
  hreflangTagsHtml,
  waHref,
  renderMobileNav,
  renderNavbar,
  renderFooter
} = require('./i18n-matrix');

const root = path.join(__dirname, '..');
const checkOnly = process.argv.includes('--check');
const ALL_LANGS = [...LANGS, 'zh-cn'];

const cbData = JSON.parse(fs.readFileSync(path.join(root, 'data', 'cb-enduro-parts-catalog.json'), 'utf8'));
const hzData = JSON.parse(fs.readFileSync(path.join(root, 'data', 'horizontal-parts-catalog.json'), 'utf8'));
const locData = JSON.parse(fs.readFileSync(path.join(root, 'data', 'i18n', 'cb-hz-parts-locales.json'), 'utf8'));

function localizedPartAlt(part, lang) {
  const sysLabel = (locData.systems[part.system_group] && locData.systems[part.system_group][lang]) || part.system_group;
  const models = (part.engine_models || []).slice(0, 3).join(' / ');
  if (lang === 'ru') {
    return `${part.russian_name || part.english_name}${models ? ` (${models})` : ''} — ${sysLabel} — CHIXIANG MOTOR`;
  }
  if (lang === 'zh-cn') {
    return `${part.chinese_name || part.english_name}${models ? ` (${models})` : ''} — ${sysLabel} — 重庆驰翔 CHIXIANG MOTOR`;
  }
  if (lang === 'en') {
    return `${part.english_name}${models ? ` (${models})` : ''} — ${sysLabel} — CHIXIANG MOTOR`;
  }
  const prefixes = {
    fr: 'Pièce moteur',
    es: 'Repuesto motor',
    pt: 'Peça motor',
    ar: 'قطعة غيار محرك'
  };
  return `${prefixes[lang] || 'Part'} ${part.part_id} (${models || sysLabel}) — ${sysLabel} — CHIXIANG MOTOR`;
}

function localizedPartTitle(part, lang) {
  if (lang === 'ru' && part.russian_name) return part.russian_name;
  if (lang === 'zh-cn' && part.chinese_name) return `${part.chinese_name} / ${part.english_name}`;
  return part.english_name;
}

function buildSchema(kind, lang, canonical, copy, catalog, ogImage) {
  const isZh = lang === 'zh-cn';
  const homeUrl = isZh ? `${ORIGIN}/zh-cn/` : `${ORIGIN}${rolePath('home', lang)}`;
  const partsHubUrl = isZh ? `${ORIGIN}/zh-cn/engine-parts` : `${ORIGIN}${rolePath('parts', lang)}`;
  const topProducts = catalog.parts.slice(0, 30).map((p, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    item: {
      '@type': 'Product',
      sku: p.part_id,
      name: `${p.part_id} — ${p.english_name}`,
      category: p.system_group,
      brand: { '@type': 'Brand', name: 'CHIXIANG MOTOR' },
      manufacturer: { '@id': ORG_ID },
      ...(p.has_photo && p.image ? { image: `${ORIGIN}/${p.image}` } : {}),
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Compatible Engine Models', value: (p.engine_models || []).join(', ') || 'General' },
        { '@type': 'PropertyValue', name: 'Supply Scope', value: p.supply_scope },
        ...(p.measured_specs && p.measured_specs.length
          ? [{ '@type': 'PropertyValue', name: 'Measured Specs', value: p.measured_specs.join(' · ') }]
          : [])
      ]
    }
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'CHIXIANG MOTOR',
        legalName: 'Chongqing Chixiang Motorcycle Manufacturing Co., Ltd.',
        url: `${ORIGIN}/`,
        logo: `${ORIGIN}/images/logo.webp`,
        sameAs: officialSameAs
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${ORIGIN}/`,
        name: 'CHIXIANG MOTOR',
        publisher: { '@id': ORG_ID }
      },
      {
        '@type': 'CollectionPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: copy.h1,
        description: copy.description,
        primaryImageOfPage: ogImage,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isZh ? '首页' : (LOCALE_CHROME[lang]?.nav.home || 'Home'), item: homeUrl },
          { '@type': 'ListItem', position: 2, name: isZh ? '发动机配件' : (LOCALE_CHROME[lang]?.nav.parts || 'Engine Parts'), item: partsHubUrl },
          { '@type': 'ListItem', position: 3, name: copy.h1, item: canonical }
        ]
      },
      {
        '@type': 'ItemList',
        name: copy.h1,
        numberOfItems: catalog.parts.length,
        itemListElement: topProducts
      }
    ]
  };
}

function renderCatalogCss() {
  return `<style>
    .pm-boundary{background:#fef2f2;border:1px solid #fecaca;border-left:4px solid #dc2626;border-radius:10px;padding:1.1rem 1.35rem;margin-top:1.25rem;color:#7f1d1d;line-height:1.7}
    .pm-boundary strong{display:block;font-size:1rem;margin-bottom:.25rem;color:#991b1b}
    .pm-controls{display:flex;flex-direction:column;gap:.85rem;margin-bottom:1.5rem;padding:1.15rem;background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:12px}
    .pm-search-row{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}
    .pm-search{flex:1;min-width:240px;padding:.65rem .95rem;border:1px solid var(--border-color);border-radius:8px;font-size:.95rem;background:#fff}
    .pm-chips{display:flex;flex-wrap:wrap;gap:.45rem}
    .pm-chip{padding:.38rem .75rem;border-radius:999px;border:1px solid var(--border-color);background:#fff;color:var(--text-primary);font-size:.82rem;font-weight:600;cursor:pointer}
    .pm-chip.is-active{background:var(--accent-color);color:#fff;border-color:var(--accent-color)}
    .pm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:1.1rem}
    .pm-card{background:#fff;border:1px solid var(--border-color);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .18s,border-color .18s}
    .pm-card.is-picked{border-color:#16a34a;box-shadow:0 0 0 2px rgba(22,163,74,.2)}
    .pm-media{aspect-ratio:1/1;background:#f5f7fb;display:flex;align-items:center;justify-content:center;padding:.75rem;border-bottom:1px solid var(--border-color)}
    .pm-media img{width:100%;height:100%;object-fit:contain;display:block}
    .pm-spec-card{aspect-ratio:1/1;background:linear-gradient(135deg,#f8fafc,#eef2f7);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:1.25rem;gap:.45rem;border-bottom:1px solid var(--border-color)}
    .pm-spec-card small{font-size:.75rem;text-transform:uppercase;letter-spacing:.05em;color:var(--text-muted);font-weight:700}
    .pm-spec-card strong{font-family:monospace;font-size:1.15rem;color:var(--text-primary)}
    .pm-body{padding:1rem;display:flex;flex-direction:column;gap:.45rem;flex:1}
    .pm-badges{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}
    .pm-sku{font-family:monospace;font-size:.8rem;font-weight:700;background:#f1f5f9;padding:.15rem .45rem;border-radius:4px}
    .pm-model{font-size:.74rem;font-weight:600;background:#dbeafe;color:#1e40af;padding:.15rem .45rem;border-radius:4px}
    .pm-scope{font-size:.72rem;font-weight:700;padding:.15rem .45rem;border-radius:4px}
    .pm-scope--both{background:#dcfce7;color:#166534}
    .pm-scope--parts{background:#fef3c7;color:#92400e}
    .pm-spec{font-size:.74rem;background:#ecfdf5;color:#065f46;padding:.15rem .45rem;border-radius:4px}
    .pm-title{font-size:.96rem;font-weight:700;color:var(--text-primary);margin:.15rem 0 0;line-height:1.4}
    .pm-sub{font-size:.82rem;color:var(--text-secondary);margin:0;line-height:1.45}
    .pm-pick{margin-top:auto;padding-top:.65rem;display:flex;align-items:center;gap:.45rem;font-size:.84rem;font-weight:600;color:var(--text-primary);cursor:pointer}
    .pm-basket{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);width:min(960px,calc(100% - 24px));background:#0f172a;color:#fff;padding:.9rem 1.2rem;border-radius:12px;box-shadow:0 12px 32px rgba(15,23,42,.35);display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between;z-index:80}
    .pm-basket[hidden]{display:none}
    .pm-basket-actions{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center}
    @media(max-width:768px){.pm-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:.75rem}.pm-basket{bottom:62px}}
  </style>`;
}

function renderZhHeader(activeSlug) {
  return `  <nav class="navbar"><div class="container">
    <a href="/zh-cn/" class="nav-logo"><span class="logo-icon"><img src="/images/logo.webp" alt="CHIXIANG MOTOR" width="36" height="36" decoding="async"></span><span class="logo-text">CHIXIANG MOTOR</span></a>
    <ul class="nav-links">
      <li><a href="/zh-cn/">首页</a></li>
      <li><a href="/zh-cn/products">发动机产品</a></li>
      <li><a href="/zh-cn/cb-engine">CB 链条机</a></li>
      <li><a href="/zh-cn/horizontal-engine">卧式发动机</a></li>
      <li><a href="/zh-cn/cb-enduro-engine-parts"${activeSlug === 'cb-enduro-engine-parts' ? ' class="active"' : ''}>CB/越野配件库</a></li>
      <li><a href="/zh-cn/horizontal-engine-parts"${activeSlug === 'horizontal-engine-parts' ? ' class="active"' : ''}>卧机配件库</a></li>
      <li><a href="/zh-cn/evidence">公开证据</a></li>
      <li><a href="/zh-cn/contact">联系询价</a></li>
    </ul>
  </div></nav>`;
}

function renderZhFooter() {
  return `  <footer class="footer"><div class="container"><div class="footer-bottom"><span>&copy; 2026 重庆驰翔摩托车制造有限公司 (CHIXIANG MOTOR)</span><span>重庆高新区含谷镇</span></div></div></footer>
  <script src="/js/main.js" defer></script>
  <script src="/js/parts-matrix-catalog.js" defer></script>`;
}

function renderPage(kind, lang) {
  const isCb = kind === 'cb';
  const role = isCb ? 'cb-enduro-parts' : 'horizontal-parts';
  const slug = isCb ? 'cb-enduro-engine-parts' : 'horizontal-engine-parts';
  const catalog = isCb ? cbData : hzData;
  const copy = (isCb ? locData.cb_parts : locData.hz_parts)[lang];
  const ui = locData.ui[lang];
  const isZh = lang === 'zh-cn';
  const chrome = isZh ? null : LOCALE_CHROME[lang];
  const dirAttr = !isZh && chrome.dir === 'rtl' ? ' dir="rtl"' : '';
  const align = !isZh && chrome.dir === 'rtl' ? 'right' : 'left';
  const canonical = `${ORIGIN}/${lang}/${slug}`;
  const firstPictured = catalog.parts.find((p) => p.has_photo && p.image);
  const ogImage = firstPictured ? `${ORIGIN}/${firstPictured.image}` : `${ORIGIN}/images/factory-showcase/chixiang-chongqing-engine-assembly-facility.webp`;
  const contactHref = isZh ? '/zh-cn/contact' : rolePath('contact', lang);
  const hubHref = isZh ? (isCb ? '/zh-cn/cb-engine' : '/zh-cn/horizontal-engine') : rolePath(isCb ? 'cb' : 'horizontal', lang);
  const evHref = isZh ? '/zh-cn/evidence' : rolePath('evidence', lang);
  const partsHubHref = isZh ? '/zh-cn/engine-parts' : rolePath('parts', lang);
  const homeHref = isZh ? '/zh-cn/' : rolePath('home', lang);
  const waUrl = isZh ? 'https://wa.me/8619008225410' : waHref(lang, isCb ? 'CB / PR / CBS300 / NC450 Parts' : '1P60FMJ WD150 / Wave 110 Parts');

  // Collect distinct model filter chips & system filter tabs
  const modelCounts = new Map();
  const sysCounts = new Map();
  for (const p of catalog.parts) {
    sysCounts.set(p.system_group, (sysCounts.get(p.system_group) || 0) + 1);
    for (const m of p.engine_models || []) {
      modelCounts.set(m, (modelCounts.get(m) || 0) + 1);
    }
  }
  const topModels = [...modelCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 18);
  const sysList = [...sysCounts.entries()].sort((a, b) => b[1] - a[1]);

  // Sort cards: pictured first, then order_frequency desc
  const orderedParts = [...catalog.parts].sort((a, b) => {
    if (a.has_photo !== b.has_photo) return a.has_photo ? -1 : 1;
    return (b.order_frequency || 0) - (a.order_frequency || 0);
  });

  const cardsHtml = orderedParts.map((p) => {
    const title = localizedPartTitle(p, lang);
    const sysLabel = (locData.systems[p.system_group] && locData.systems[p.system_group][lang]) || p.system_group;
    const alt = localizedPartAlt(p, lang);
    const searchStr = [p.part_id, p.english_name, p.russian_name, p.chinese_name, ...(p.engine_models || []), ...(p.measured_specs || []), sysLabel].filter(Boolean).join(' ').toLowerCase();
    const mediaHtml = p.has_photo && p.image
      ? `<div class="pm-media"><img src="/${escapeAttr(p.image)}" alt="${escapeAttr(alt)}" width="800" height="800" loading="lazy" decoding="async"></div>`
      : `<div class="pm-spec-card"><small>${escapeHtml(ui.specFallback)}</small><strong>${escapeHtml(p.part_id)}</strong><span>${escapeHtml(sysLabel)}</span><small style="text-transform:none;font-weight:400;">${escapeHtml(ui.specPending)}</small></div>`;
    const scopeCls = p.supply_scope === 'engines-and-parts' ? 'pm-scope--both' : 'pm-scope--parts';
    const scopeTxt = p.supply_scope === 'engines-and-parts' ? ui.completeBadge : ui.partsOnlyBadge;
    const subLine = lang === 'ru'
      ? (p.english_name && p.english_name !== title ? `<p class="pm-sub">${escapeHtml(p.english_name)}</p>` : '')
      : (p.russian_name ? `<p class="pm-sub">${escapeHtml(p.russian_name)}</p>` : '');
    return `        <article class="pm-card" id="${escapeAttr(p.part_id.toLowerCase())}" data-part-card data-models="${escapeAttr((p.engine_models || []).join('|'))}" data-sys="${escapeAttr(p.system_group)}" data-search="${escapeAttr(searchStr)}">
          ${mediaHtml}
          <div class="pm-body" style="text-align:${align};">
            <div class="pm-badges">
              <span class="pm-sku">${escapeHtml(p.part_id)}</span>
              <span class="pm-scope ${scopeCls}">${escapeHtml(scopeTxt)}</span>
              ${(p.engine_models || []).slice(0, 4).map((m) => `<span class="pm-model">${escapeHtml(m)}</span>`).join('')}
            </div>
            <h3 class="pm-title">${escapeHtml(title)}</h3>
            ${subLine}
            ${(p.measured_specs && p.measured_specs.length) ? `<div class="pm-badges">${p.measured_specs.slice(0, 4).map((s) => `<span class="pm-spec">${escapeHtml(s)}</span>`).join('')}</div>` : ''}
            <label class="pm-pick"><input type="checkbox" data-part-pick="${escapeAttr(p.part_id)}" data-part-label="${escapeAttr(p.english_name)}"> ${escapeHtml(ui.pickLabel)}</label>
          </div>
        </article>`;
  }).join('\n');

  let geoSectionHtml = '';
  if (isCb) {
    const disRows = copy.disambigRows.map((row) =>
      `<tr><th scope="row">${escapeHtml(row[0])}</th><td>${escapeHtml(row[1])}</td><td>${escapeHtml(row[2])}</td><td><strong>${escapeHtml(row[3])}</strong></td></tr>`
    ).join('\n            ');
    const crossTop = (cbData.cross_platform_matrix || []).slice(0, 20);
    const crossRows = crossTop.map((c) =>
      `<tr><th scope="row"><code>${escapeHtml(c.part_id)}</code></th><td>${escapeHtml(lang === 'ru' && c.russian_name ? c.russian_name : c.english_name)}</td><td>${escapeHtml((c.compatible_models || []).join(' · '))}</td><td>${escapeHtml((c.measured_specs || []).join(', ') || '—')}</td></tr>`
    ).join('\n            ');
    geoSectionHtml = `    <section class="section" id="platform-disambiguation" style="background:var(--bg-secondary);">
      <div class="container">
        <h2 class="section-title">${escapeHtml(copy.disambigTitle)}</h2>
        <div class="responsive-table-wrap" style="margin-top:1.25rem;">
          <table class="specs-table">
            <thead><tr>${copy.disambigCols.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>
            ${disRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section class="section" id="cross-platform-interchangeability">
      <div class="container">
        <h2 class="section-title">${escapeHtml(copy.crossTitle)}</h2>
        <p class="section-subtitle">${escapeHtml(copy.crossLead)}</p>
        <div class="responsive-table-wrap" style="margin-top:1.25rem;">
          <table class="specs-table">
            <thead><tr>${copy.crossCols.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>
            ${crossRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>`;
  } else {
    geoSectionHtml = `    <section class="section" id="wd150-highlights" style="background:var(--bg-secondary);">
      <div class="container">
        <h2 class="section-title">${escapeHtml(copy.wd150Title)}</h2>
        <ul style="color:var(--text-secondary);line-height:1.9;list-style:disc;padding-${align}:1.35rem;max-width:860px;margin-top:1rem;">
          ${copy.wd150Bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n          ')}
        </ul>
      </div>
    </section>`;
  }

  const schemaJson = JSON.stringify(buildSchema(kind, lang, canonical, copy, catalog, ogImage), null, 2);
  const hreflangs = isZh ? '' : `\n${hreflangTagsHtml(role)}`;
  const rtlCss = !isZh && chrome.dir === 'rtl' ? '\n  <style>body{direction:rtl;text-align:right;}</style>' : '';
  const navHtml = isZh ? renderZhHeader(slug) : `${renderMobileNav(lang, role, contactHref)}\n${renderNavbar(lang, role, 'parts', contactHref)}`;
  const footerHtml = isZh ? renderZhFooter() : renderFooter(lang, waUrl, contactHref, ['/js/parts-matrix-catalog.js']);

  let html = `<!DOCTYPE html>
<html lang="${isZh ? 'zh-CN' : lang}"${dirAttr}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(copy.title)}</title>
  <meta name="description" content="${escapeAttr(copy.description)}">
  <link rel="canonical" href="${escapeAttr(canonical)}">${hreflangs}
  <meta property="og:title" content="${escapeAttr(copy.title)}">
  <meta property="og:description" content="${escapeAttr(copy.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeAttr(canonical)}">
  <meta property="og:image" content="${escapeAttr(ogImage)}">
  <link rel="icon" type="image/webp" href="/images/logo.webp">
  <link rel="stylesheet" href="/css/style.css?v=20261123-matrix">${rtlCss}
  ${renderCatalogCss()}
  <script type="application/ld+json">
${schemaJson}
  </script>
</head>
<body>
${navHtml}
  <main>
    <section class="page-header about-page-header">
      <div class="container">
        <nav class="breadcrumb entity-breadcrumb" aria-label="Breadcrumb"><a href="${homeHref}">${escapeHtml(isZh ? '首页' : chrome.nav.home)}</a><span aria-hidden="true">/</span><a href="${partsHubHref}">${escapeHtml(isZh ? '发动机配件' : chrome.nav.parts)}</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(copy.h1)}</span></nav>
        <div class="about-page-header-content">
          <span class="eyebrow">${escapeHtml(copy.eyebrow)}</span>
          <h1>${escapeHtml(copy.h1)}</h1>
          <p class="section-subtitle">${escapeHtml(copy.lead)}</p>
          <div class="pm-boundary" role="note" style="text-align:${align};">
            <strong>${escapeHtml(copy.boundaryTitle)}</strong>
            ${escapeHtml(copy.boundaryBody)}
          </div>
          <div class="cta-actions" style="margin-top:1.25rem;justify-content:flex-start;gap:.75rem;flex-wrap:wrap;">
            <a href="${hubHref}" class="btn btn-accent">${escapeHtml(copy.backHubText)}</a>
            <a href="${evHref}" class="btn btn-outline">${escapeHtml(copy.evidenceLinkText)}</a>
          </div>
        </div>
      </div>
    </section>
${geoSectionHtml}
    <section class="section" id="verified-parts-catalog">
      <div class="container" data-parts-catalog data-contact-href="${escapeAttr(contactHref)}" data-catalog-tag="${escapeAttr(slug)}" data-count-tpl="${escapeAttr(ui.countTpl)}">
        <div class="pm-controls">
          <div class="pm-search-row">
            <input type="search" class="pm-search" data-parts-search placeholder="${escapeAttr(ui.searchPlaceholder)}" aria-label="${escapeAttr(ui.searchPlaceholder)}">
            <span data-parts-count style="font-size:.9rem;font-weight:600;color:var(--text-secondary);"></span>
          </div>
          <div class="pm-chips" role="group" aria-label="${escapeAttr(ui.modelsLabel)}">
            <button type="button" class="pm-chip is-active" data-model-filter="all" aria-pressed="true">${escapeHtml(ui.allModels)} (${catalog.parts.length})</button>
            ${topModels.map(([m, cnt]) => `<button type="button" class="pm-chip" data-model-filter="${escapeAttr(m)}" aria-pressed="false">${escapeHtml(m)} (${cnt})</button>`).join('\n            ')}
          </div>
          <div class="pm-chips" role="group" aria-label="Systems">
            <button type="button" class="pm-chip is-active" data-sys-filter="all" aria-pressed="true">${escapeHtml(ui.allSys)}</button>
            ${sysList.map(([s, cnt]) => `<button type="button" class="pm-chip" data-sys-filter="${escapeAttr(s)}" aria-pressed="false">${escapeHtml((locData.systems[s] && locData.systems[s][lang]) || s)} (${cnt})</button>`).join('\n            ')}
          </div>
        </div>
        <div class="pm-grid">
${cardsHtml}
        </div>
      </div>
    </section>
  </main>
  <aside class="pm-basket" data-parts-basket hidden aria-live="polite">
    <div>
      <strong>${escapeHtml(ui.basketLabel)}: <span data-basket-count>0</span></strong>
      <div data-basket-list style="font-size:.82rem;color:#cbd5e1;margin-top:.15rem;"></div>
    </div>
    <div class="pm-basket-actions">
      <button type="button" class="btn btn-outline btn-sm" data-basket-clear style="color:#fff;border-color:#64748b;">${escapeHtml(ui.clear)}</button>
      <a href="${escapeAttr(contactHref)}" class="btn btn-accent btn-sm" data-basket-form>${escapeHtml(ui.sendForm)}</a>
      <a href="${escapeAttr(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" data-basket-wa style="background:#16a34a;color:#fff;">${escapeHtml(ui.sendWa)}</a>
    </div>
  </aside>
${footerHtml}
</body>
</html>
`;

  if (!isZh) {
    html = applyToHtml(html, canonical);
  }
  return html;
}

function syncSitemap(urls) {
  const smPath = path.join(root, 'sitemap.xml');
  let xml = fs.readFileSync(smPath, 'utf8');
  let added = 0;
  for (const url of urls) {
    if (xml.includes(`<loc>${url}</loc>`)) continue;
    const entry = `  <url>\n    <loc>${url}</loc>\n    <lastmod>2026-12-04</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    xml = xml.replace('</urlset>', `${entry}</urlset>`);
    added += 1;
  }
  if (added > 0 && !checkOnly) {
    fs.writeFileSync(smPath, xml, 'utf8');
  }
  return added;
}

function main() {
  const targets = [];
  for (const lang of ALL_LANGS) {
    targets.push({ kind: 'cb', lang, rel: `${lang}/cb-enduro-engine-parts.html` });
    targets.push({ kind: 'hz', lang, rel: `${lang}/horizontal-engine-parts.html` });
  }

  let dirty = 0;
  for (const t of targets) {
    const abs = path.join(root, t.rel);
    const next = renderPage(t.kind, t.lang);
    const prev = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
    if (prev !== next) {
      dirty += 1;
      if (!checkOnly) {
        fs.mkdirSync(path.dirname(abs), { recursive: true });
        fs.writeFileSync(abs, next, 'utf8');
      }
    }
  }

  const publicUrls = [];
  for (const lang of LANGS) {
    publicUrls.push(`${ORIGIN}/${lang}/cb-enduro-engine-parts`);
    publicUrls.push(`${ORIGIN}/${lang}/horizontal-engine-parts`);
  }
  const smAdded = syncSitemap(publicUrls);

  if (checkOnly) {
    if (dirty > 0 || smAdded > 0) {
      console.error(`${dirty} CB/Horizontal parts pages need updates (sitemap +${smAdded}).`);
      process.exit(1);
    }
    console.log('0 CB/Horizontal parts pages need updates.');
  } else {
    console.log(`${dirty} CB/Horizontal parts pages updated (sitemap +${smAdded}).`);
  }
}

main();
