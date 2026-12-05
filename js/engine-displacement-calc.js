(function () {
  var PRESETS = {
    '162FMJ': { bore: 62.0, stroke: 49.5, label: 'CG150 / CX162FMJ (149.4 cc · 150cc class)' },
    '163FML': { bore: 63.5, stroke: 62.2, label: 'CG200 / CX163FML (197.0 cc · 200cc class)' },
    '172FMM': { bore: 72.0, stroke: 61.4, label: 'CB250-F / 172FMM-3A (249.9 cc · 250cc class)' },
    '175FMM': { bore: 75.0, stroke: 61.4, label: 'CB300-F / 175FMM-3A (271.3 cc · commercial 300-class)' },
    '174MN-2': { bore: 74.0, stroke: 64.0, label: 'HW300 / 174MN-2 (275.3 cc · heavy-duty 300cc class)' },
    '1P60FMJ': { bore: 60.0, stroke: 53.0, label: 'WD150 / CX1P60FMJ (149.8 cc · 150cc horizontal)' }
  };

  function calcCc(boreMm, strokeMm) {
    if (!(boreMm > 0) || !(strokeMm > 0)) return 0;
    return (Math.PI * boreMm * boreMm * strokeMm) / 4000;
  }

  function classifyNominal(cc) {
    if (cc <= 0) return '--';
    if (cc < 115) return '110cc class';
    if (cc < 135) return '125cc / 130-series';
    if (cc < 160) return '150cc class';
    if (cc < 185) return '175cc class';
    if (cc < 215) return '200cc class';
    if (cc < 260) return '250cc class';
    if (cc < 310) return '300cc commercial class';
    return Math.round(cc) + 'cc class';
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

    function update() {
      var bore = parseFloat(boreInput.value);
      var stroke = parseFloat(strokeInput.value);
      var cc = calcCc(bore, stroke);
      if (!cc) {
        outCc.textContent = '--';
        outClass.textContent = '--';
        if (outFormula) outFormula.textContent = '';
        return;
      }
      outCc.textContent = cc.toFixed(1) + ' ' + unitLabel;
      outClass.textContent = classifyNominal(cc);
      if (outFormula) {
        outFormula.textContent =
          'V = \u03C0 \u00D7 ' + bore.toFixed(1) + '\u00B2 \u00D7 ' + stroke.toFixed(1) + ' \u00F7 4,000 = ' + cc.toFixed(2) + ' ml';
      }
    }

    boreInput.addEventListener('input', update);
    strokeInput.addEventListener('input', update);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      update();
    });

    var buttons = document.querySelectorAll('[data-disp-preset]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function () {
        var key = this.getAttribute('data-disp-preset');
        var p = PRESETS[key];
        if (!p) return;
        boreInput.value = String(p.bore);
        strokeInput.value = String(p.stroke);
        update();
        if (outClass && p.label) outClass.textContent = p.label;
      });
    }

    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
  } else {
    initCalculator();
  }
})();
