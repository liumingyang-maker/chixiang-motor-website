const { escapeHtml } = require('../i18n-matrix');

const CALC_COPY = {
  en: {
    heading: 'Single-Cylinder Actual Displacement Calculator (Bore &times; Stroke to cc / mL)',
    sub: 'Enter the stamped piston bore (mm) and crankshaft stroke (mm) or tap a factory preset to verify true swept volume and spot rebadged commercial labels.',
    boreLabel: 'Cylinder Bore (mm)',
    strokeLabel: 'Crankshaft Stroke (mm)',
    presetsLabel: 'Factory SSOT Quick Presets:',
    unit: 'cc',
    mlUnit: 'mL',
    resultLabel: 'Calculated Actual Displacement',
    classLabel: 'Matched Series &amp; Commercial Class',
    defaultClass: 'CG200 / CX163FML (197.0 mL catalog &middot; 200cc class)',
    formulaNote: 'Formula: V = &pi; &times; Bore&sup2; &times; Stroke &divide; 4,000',
    roundingNote: 'Engineering Note: Geometric V = &pi; &times; D&sup2; &times; S &divide; 4,000 is shown to 2 decimals (e.g. 249.99 mL, 149.85 mL); factory catalogs may truncate or round stamped nominals (e.g. 249.9 mL, 149.8 mL, 197.0 mL) with a 0.1–0.3 mL tolerance.',
    presets: [
      ['162FMJ', '162FMJ CG150 (62&times;49.5 &rarr; 149.4)'],
      ['163FML', '163FML CG200 (63.5&times;62.2 &rarr; 197.0)'],
      ['172FMM', '172FMM CB250-F (72&times;61.4 &rarr; 249.9)'],
      ['175FMM', '175FMM CB300-F (75&times;61.4 &rarr; 271.3)'],
      ['174MN-2', '174MN-2 HW300 (74&times;64 &rarr; 275.3)'],
      ['1P60FMJ', '1P60FMJ WD150 (60&times;53 &rarr; 149.8)']
    ]
  },
  ru: {
    heading: 'Калькулятор реального рабочего объёма (Диаметр &times; Ход поршня &rarr; см&sup3; / мл)',
    sub: 'Введите диаметр цилиндра (мм) и ход поршня (мм) или выберите заводской код, чтобы проверить реальную кубатуру и отличить честный объём от маркетинговой наклейки.',
    boreLabel: 'Диаметр цилиндра (мм)',
    strokeLabel: 'Ход поршня (мм)',
    presetsLabel: 'Заводские эталоны SSOT:',
    unit: 'см³',
    mlUnit: 'мл',
    resultLabel: 'Расчётный рабочий объём',
    classLabel: 'Соответствующая серия и класс',
    defaultClass: 'CG200 / CX163FML (197,0 мл по каталогу &middot; класс 200 см&sup3;)',
    formulaNote: 'Формула: V = &pi; &times; D&sup2; &times; S &divide; 4000',
    roundingNote: 'Инженерное примечание: геометрический расчёт V = &pi; &times; D&sup2; &times; S &divide; 4000 показан с точностью до 0,01 мл (напр., 249,99 мл, 149,85 мл); в заводских каталогах встречаются усечённые значения (249,9 мл, 149,8 мл, 197,0 мл) с разницей округления 0,1–0,3 мл.',
    presets: [
      ['162FMJ', '162FMJ CG150 (62&times;49,5 &rarr; 149,4)'],
      ['163FML', '163FML CG200 (63,5&times;62,2 &rarr; 197,0)'],
      ['172FMM', '172FMM CB250-F (72&times;61,4 &rarr; 249,9)'],
      ['175FMM', '175FMM CB300-F (75&times;61,4 &rarr; 271,3)'],
      ['174MN-2', '174MN-2 HW300 (74&times;64 &rarr; 275,3)'],
      ['1P60FMJ', '1P60FMJ WD150 (60&times;53 &rarr; 149,8)']
    ]
  },
  es: {
    heading: 'Calculadora de Cilindrada Real Monocilíndrica (Diámetro &times; Carrera a cc / mL)',
    sub: 'Ingrese el diámetro del pistón (mm) y la carrera del cigüeñal (mm) o seleccione una plantilla oficial para calcular los cc reales y validar la ficha técnica.',
    boreLabel: 'Diámetro del cilindro (mm)',
    strokeLabel: 'Carrera del cigüeñal (mm)',
    presetsLabel: 'Accesos rápidos de fábrica (SSOT):',
    unit: 'cc',
    mlUnit: 'mL',
    resultLabel: 'Cilindrada real calculada',
    classLabel: 'Serie y clase comercial',
    defaultClass: 'CG200 / CX163FML (197.0 mL catálogo &middot; clase 200 cc)',
    formulaNote: 'Fórmula: V = &pi; &times; Diámetro&sup2; &times; Carrera &divide; 4,000',
    roundingNote: 'Nota técnica: el cálculo geométrico V = &pi; &times; D&sup2; &times; S &divide; 4,000 se muestra con 2 decimales (ej. 249.99 mL, 149.85 mL); las fichas de fábrica pueden truncar el nominal a 1 decimal (249.9 mL, 149.8 mL, 197.0 mL) con un margen de 0.1–0.3 mL.',
    presets: [
      ['162FMJ', '162FMJ CG150 (62&times;49.5 &rarr; 149.4)'],
      ['163FML', '163FML CG200 (63.5&times;62.2 &rarr; 197.0)'],
      ['172FMM', '172FMM CB250-F (72&times;61.4 &rarr; 249.9)'],
      ['175FMM', '175FMM CB300-F (75&times;61.4 &rarr; 271.3)'],
      ['174MN-2', '174MN-2 HW300 (74&times;64 &rarr; 275.3)'],
      ['1P60FMJ', '1P60FMJ WD150 (60&times;53 &rarr; 149.8)']
    ]
  },
  pt: {
    heading: 'Calculadora de Cilindrada Real Monocilíndrica (Diâmetro &times; Curso em cc / mL)',
    sub: 'Informe o diâmetro do cilindro (mm) e o curso do virabrequim (mm) ou clique em um código padrão de fábrica para calcular a cilindrada geométrica exata.',
    boreLabel: 'Diâmetro do cilindro (mm)',
    strokeLabel: 'Curso do virabrequim (mm)',
    presetsLabel: 'Atalhos oficiais de fábrica (SSOT):',
    unit: 'cc',
    mlUnit: 'mL',
    resultLabel: 'Cilindrada real calculada',
    classLabel: 'Família e classe comercial',
    defaultClass: 'CG200 / CX163FML (197,0 mL catálogo &middot; classe 200 cc)',
    formulaNote: 'Fórmula: V = &pi; &times; Diâmetro&sup2; &times; Curso &divide; 4.000',
    roundingNote: 'Nota de engenharia: a fórmula geométrica V = &pi; &times; D&sup2; &times; S &divide; 4.000 exibe 2 casas decimais (ex.: 249,99 mL, 149,85 mL); o catálogo de fábrica pode arredondar ou truncar o valor nominal (249,9 mL, 149,8 mL, 197,0 mL) dentro de 0,1–0,3 mL.',
    presets: [
      ['162FMJ', '162FMJ CG150 (62&times;49,5 &rarr; 149,4)'],
      ['163FML', '163FML CG200 (63,5&times;62,2 &rarr; 197,0)'],
      ['172FMM', '172FMM CB250-F (72&times;61,4 &rarr; 249,9)'],
      ['175FMM', '175FMM CB300-F (75&times;61,4 &rarr; 271,3)'],
      ['174MN-2', '174MN-2 HW300 (74&times;64 &rarr; 275,3)'],
      ['1P60FMJ', '1P60FMJ WD150 (60&times;53 &rarr; 149,8)']
    ]
  }
};

function renderDisplacementCalculator(lang) {
  const safeLang = CALC_COPY[lang] ? lang : 'en';
  const c = CALC_COPY[safeLang];
  const presetsHtml = c.presets.map(([code, label]) => (
    `            <button type="button" class="btn btn-outline btn-sm" data-disp-preset="${escapeHtml(code)}" style="font-size:0.84rem;padding:0.4rem 0.7rem;">${label}</button>`
  )).join('\n');

  return `\n        <div id="displacement-calculator" class="calc-card" style="margin:2rem 0;padding:1.5rem;background:var(--bg-card);border:1px solid var(--border-color);border-radius:12px;">
          <h3 style="font-size:1.25rem;margin:0 0 0.5rem;">${c.heading}</h3>
          <p style="margin:0 0 1.15rem;color:var(--text-secondary);font-size:0.95rem;">${c.sub}</p>
          <div style="margin-bottom:1.1rem;">
            <div style="font-size:0.85rem;font-weight:600;color:var(--text-secondary);margin-bottom:0.5rem;">${c.presetsLabel}</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
${presetsHtml}
            </div>
          </div>
          <form id="dispCalcForm" data-unit-label="${escapeHtml(c.unit)}" data-calc-lang="${escapeHtml(safeLang)}" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:1rem;align-items:end;">
            <div>
              <label for="dispBore" style="display:block;font-size:0.86rem;font-weight:600;margin-bottom:0.35rem;">${c.boreLabel}</label>
              <input id="dispBore" type="number" step="0.1" min="30" max="110" value="63.5" required style="width:100%;padding:0.6rem 0.75rem;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-secondary);color:var(--text-primary);font-size:1rem;">
            </div>
            <div>
              <label for="dispStroke" style="display:block;font-size:0.86rem;font-weight:600;margin-bottom:0.35rem;">${c.strokeLabel}</label>
              <input id="dispStroke" type="number" step="0.1" min="30" max="110" value="62.2" required style="width:100%;padding:0.6rem 0.75rem;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-secondary);color:var(--text-primary);font-size:1rem;">
            </div>
          </form>
          <div aria-live="polite" style="margin-top:1.2rem;padding:1rem 1.15rem;background:var(--bg-secondary);border-radius:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.75rem;">
            <div>
              <div style="font-size:0.8rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.03em;">${c.resultLabel}</div>
              <div id="dispOutCc" style="font-size:1.45rem;font-weight:700;color:var(--accent-red);">196.98 ${escapeHtml(c.unit)}</div>
            </div>
            <div>
              <div style="font-size:0.8rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.03em;">${c.classLabel}</div>
              <div id="dispOutClass" style="font-size:1rem;font-weight:600;color:var(--text-primary);">${c.defaultClass}</div>
              <div id="dispOutFormula" style="font-size:0.82rem;color:var(--text-muted);margin-top:0.2rem;">${c.formulaNote} &rarr; 63.5&sup2; &times; 62.2 &rarr; 196.98 ${escapeHtml(c.mlUnit)}</div>
            </div>
          </div>
          <p style="margin:0.85rem 0 0;font-size:0.83rem;color:var(--text-muted);line-height:1.55;">${c.roundingNote}</p>
        </div>`;
}

module.exports = { renderDisplacementCalculator };
