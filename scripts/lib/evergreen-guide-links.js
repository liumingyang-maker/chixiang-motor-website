const { TARGETED_GUIDE_ROUTES, escapeHtml, escapeAttr } = require('../i18n-matrix');

const GUIDE_CARDS = {
  'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3': {
    en: 'Chinese Engine Codes Explained (152FMH–174MN-3) + Calculator',
    ru: 'Расшифровка кодов (152FMH–174MN-3) и Калькулятор кубатуры',
    es: 'Códigos de Motores Chinos (152FMH–174MN-3) + Calculadora',
    pt: 'Códigos de Motores Chineses (152FMH–174MN-3) + Calculadora'
  },
  'china-motorcycle-engine-wholesale-price-bom-cost-guide': {
    en: '2026–2027 Wholesale Price & BOM Cost Guide (FOB Guangzhou)',
    es: 'Guía de Precios Mayoristas FOB y Costo BOM 2026–2027',
    fr: 'Guide Prix de Gros & Coût BOM Moteurs (FOB Guangzhou)',
    ar: 'دليل أسعار الجملة وتكلفة مكونات BOM (FOB قوانغتشو)',
    ru: 'Оптовые цены и структура себестоимости BOM 2026–2027'
  },
  '172fmm-3a-vs-pr250-pr300-cbs300-174mn3-nb300-enduro-engine-guide': {
    ru: '172FMM-3A vs PR250 / PR300 / CBS300 / NB300: запчасти эндуро',
    es: '172FMM-3A vs PR250 / PR300 / CBS300 / NB300: repuestos enduro',
    pt: '172FMM-3A vs PR250 / PR300 / CBS300 / NB300: peças trilha',
    en: '172FMM-3A vs PR250 / CBS300 (174MN-3) & NB300 Enduro Guide'
  }
};

const HEADINGS = {
  en: 'Technical Buyer & Cross-Reference Guides',
  fr: 'Guides Techniques & Approvisionnement',
  es: 'Guías Técnicas y Tablas de Referencia',
  pt: 'Guias Técnicos e Referência de Engenharia',
  ru: 'Инженерные справочники и руководства',
  ar: 'أدلة الشراء والهندسة الفنية'
};

const FAMILY_SLUGS = {
  cg: [
    'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3',
    'china-motorcycle-engine-wholesale-price-bom-cost-guide'
  ],
  cb: [
    '172fmm-3a-vs-pr250-pr300-cbs300-174mn3-nb300-enduro-engine-guide',
    'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3',
    'china-motorcycle-engine-wholesale-price-bom-cost-guide'
  ],
  horizontal: [
    'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3',
    'china-motorcycle-engine-wholesale-price-bom-cost-guide'
  ],
  'cb-enduro-parts': [
    '172fmm-3a-vs-pr250-pr300-cbs300-174mn3-nb300-enduro-engine-guide',
    'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3',
    'china-motorcycle-engine-wholesale-price-bom-cost-guide'
  ],
  btv: [
    'china-motorcycle-engine-wholesale-price-bom-cost-guide',
    'chinese-motorcycle-engine-codes-152fmh-162fmj-163fml-167fmm-172fmm-174mn3'
  ]
};

function getAvailableFamilyLinks(family, lang) {
  const slugs = FAMILY_SLUGS[family] || [];
  const out = [];
  for (const slug of slugs) {
    const group = TARGETED_GUIDE_ROUTES[slug];
    const href = group && group[lang];
    const title = GUIDE_CARDS[slug] && GUIDE_CARDS[slug][lang];
    if (href && title) out.push({ href, title });
  }
  return out;
}

function renderFamilyGuideBox(family, lang, style = 'margin-top:1.75rem;') {
  const links = getAvailableFamilyLinks(family, lang);
  if (!links.length) return '';
  const heading = HEADINGS[lang] || HEADINGS.en;
  const items = links.map(({ href, title }) => (
    `<a class="btn btn-outline btn-sm" href="${escapeAttr(href)}">${escapeHtml(title)} &rarr;</a>`
  )).join('\n          ');
  return `\n      <div class="feature-item" data-evergreen-guide-links style="text-align:${lang === 'ar' ? 'right' : 'left'};${style}">
        <h3 style="margin-bottom:0.75rem;">${escapeHtml(heading)}</h3>
        <div class="cta-actions" style="justify-content:flex-start;gap:0.65rem;flex-wrap:wrap;">
          ${items}
        </div>
      </div>`;
}

module.exports = { getAvailableFamilyLinks, renderFamilyGuideBox };
