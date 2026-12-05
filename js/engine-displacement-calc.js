(function () {
  var PRESET_DIMS = {
    '162FMJ': { bore: 62.0, stroke: 49.5 },
    '163FML': { bore: 63.5, stroke: 62.2 },
    '172FMM': { bore: 72.0, stroke: 61.4 },
    '175FMM': { bore: 75.0, stroke: 61.4 },
    '174MN-2': { bore: 74.0, stroke: 64.0 },
    '1P60FMJ': { bore: 60.0, stroke: 53.0 }
  };

  var I18N = {
    en: {
      ml: 'mL',
      bands: ['110cc class', '125cc / 130-series', '150cc class', '175cc class', '200cc class', '250cc class', '300cc commercial class', 'cc class'],
      presets: {
        '162FMJ': 'CG150 / CX162FMJ (149.4 mL catalog \u00B7 150cc class)',
        '163FML': 'CG200 / CX163FML (197.0 mL catalog \u00B7 200cc class)',
        '172FMM': 'CB250-F / 172FMM-3A (249.9 mL catalog \u00B7 250cc class)',
        '175FMM': 'CB300-F / 175FMM-3A (271.3 mL catalog \u00B7 commercial 300-class)',
        '174MN-2': 'HW300 / 174MN-2 (275.3 mL catalog \u00B7 cargo 300cc class)',
        '1P60FMJ': 'WD150 / CX1P60FMJ (149.8 mL catalog \u00B7 150cc horizontal)'
      }
    },
    ru: {
      ml: 'мл',
      bands: ['класс 110 см\u00B3', 'класс 125 / серия 130', 'класс 150 см\u00B3', 'класс 175 см\u00B3', 'класс 200 см\u00B3', 'класс 250 см\u00B3', 'коммерч. класс 300 см\u00B3', 'см\u00B3 (класс)'],
      presets: {
        '162FMJ': 'CG150 / CX162FMJ (149,4 мл по каталогу \u00B7 класс 150 см\u00B3)',
        '163FML': 'CG200 / CX163FML (197,0 мл по каталогу \u00B7 класс 200 см\u00B3)',
        '172FMM': 'CB250-F / 172FMM-3A (249,9 мл по каталогу \u00B7 класс 250 см\u00B3)',
        '175FMM': 'CB300-F / 175FMM-3A (271,3 мл по каталогу \u00B7 коммерч. 300)',
        '174MN-2': 'HW300 / 174MN-2 (275,3 мл по каталогу \u00B7 трицикл 300 см\u00B3)',
        '1P60FMJ': 'WD150 / CX1P60FMJ (149,8 мл по каталогу \u00B7 гориз. 150 см\u00B3)'
      }
    },
    es: {
      ml: 'mL',
      bands: ['clase 110 cc', 'clase 125 / serie 130', 'clase 150 cc', 'clase 175 cc', 'clase 200 cc', 'clase 250 cc', 'clase comercial 300 cc', 'cc (clase)'],
      presets: {
        '162FMJ': 'CG150 / CX162FMJ (149.4 mL catálogo \u00B7 clase 150 cc)',
        '163FML': 'CG200 / CX163FML (197.0 mL catálogo \u00B7 clase 200 cc)',
        '172FMM': 'CB250-F / 172FMM-3A (249.9 mL catálogo \u00B7 clase 250 cc)',
        '175FMM': 'CB300-F / 175FMM-3A (271.3 mL catálogo \u00B7 300 comercial)',
        '174MN-2': 'HW300 / 174MN-2 (275.3 mL catálogo \u00B7 carguero 300 cc)',
        '1P60FMJ': 'WD150 / CX1P60FMJ (149.8 mL catálogo \u00B7 horizontal 150 cc)'
      }
    },
    pt: {
      ml: 'mL',
      bands: ['classe 110 cc', 'classe 125 / série 130', 'classe 150 cc', 'classe 175 cc', 'classe 200 cc', 'classe 250 cc', 'classe comercial 300 cc', 'cc (classe)'],
      presets: {
        '162FMJ': 'CG150 / CX162FMJ (149,4 mL catálogo \u00B7 classe 150 cc)',
        '163FML': 'CG200 / CX163FML (197,0 mL catálogo \u00B7 classe 200 cc)',
        '172FMM': 'CB250-F / 172FMM-3A (249,9 mL catálogo \u00B7 classe 250 cc)',
        '175FMM': 'CB300-F / 175FMM-3A (271,3 mL catálogo \u00B7 300 comercial)',
        '174MN-2': 'HW300 / 174MN-2 (275,3 mL catálogo \u00B7 triciclo 300 cc)',
        '1P60FMJ': 'WD150 / CX1P60FMJ (149,8 mL catálogo \u00B7 horizontal 150 cc)'
      }
    }
  };

  function calcCc(boreMm, strokeMm) {
    if (!(boreMm > 0) || !(strokeMm > 0)) return 0;
    return (Math.PI * boreMm * boreMm * strokeMm) / 4000;
  }

  function classifyNominal(cc, dict) {
    if (cc <= 0) return '--';
    var b = dict.bands;
    if (cc < 115) return b[0];
    if (cc < 135) return b[1];
    if (cc < 160) return b[2];
    if (cc < 185) return b[3];
    if (cc < 215) return b[4];
    if (cc < 260) return b[5];
    if (cc < 310) return b[6];
    return Math.round(cc) + ' ' + b[7];
  }

  function initCalculator() {
    var form = document.getElementById('dispCalcForm');
    if (!form) return;
    var boreInput = document.getElementById('dispBore');
    var strokeInput = document.getElementById('dispStroke');
    var outCc = document.getElementById('dispOutCc');
    var outClass = document.getElementById('dispOutClass');
    var outFormula = document.getElementById('dispOutFormula');
    var unitLabel = form.getAttribute('data-unit-label') || 'cc';
    var rawLang = form.getAttribute('data-calc-lang') || (document.documentElement && document.documentElement.lang) || 'en';
    var lang = String(rawLang).slice(0, 2).toLowerCase();
    var dict = I18N[lang] || I18N.en;

    function update(presetKey) {
      var bore = parseFloat(boreInput.value);
      var stroke = parseFloat(strokeInput.value);
      var cc = calcCc(bore, stroke);
      if (!cc) {
        outCc.textContent = '--';
        outClass.textContent = '--';
        if (outFormula) outFormula.textContent = '';
        return;
      }
      outCc.textContent = cc.toFixed(2) + ' ' + unitLabel;
      outClass.textContent = (presetKey && dict.presets[presetKey]) || classifyNominal(cc, dict);
      if (outFormula) {
        outFormula.textContent =
          'V = \u03C0 \u00D7 ' + bore.toFixed(1) + '\u00B2 \u00D7 ' + stroke.toFixed(1) + ' \u00F7 4000 = ' + cc.toFixed(2) + ' ' + dict.ml;
      }
    }

    boreInput.addEventListener('input', function () { update(''); });
    strokeInput.addEventListener('input', function () { update(''); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      update('');
    });

    var buttons = document.querySelectorAll('[data-disp-preset]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function () {
        var key = this.getAttribute('data-disp-preset');
        var p = PRESET_DIMS[key];
        if (!p) return;
        boreInput.value = String(p.bore);
        strokeInput.value = String(p.stroke);
        update(key);
      });
    }

    update(parseFloat(boreInput.value) === 63.5 && parseFloat(strokeInput.value) === 62.2 ? '163FML' : '');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
  } else {
    initCalculator();
  }
})();
