/**
 * Interactive 8-system tab filter, keyword/dimension search, multi-angle thumbnail
 * switcher, expandable 49-item fastener table, and batch quote basket for the
 * Bajaj CT100 / Boxer 100 BOM spare parts catalog.
 */
(function () {
  'use strict';

  var root = document.querySelector('[data-ct100-catalog]');
  if (!root) return;

  var activeSystem = 'all';
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-ct100-tab]'));
  var searchInput = root.querySelector('[data-ct100-search-input]');
  var countEl = root.querySelector('[data-ct100-count]');
  var coreCards = Array.prototype.slice.call(root.querySelectorAll('#ct100CoreGrid [data-ct100-card]'));
  var fastenerBlock = document.getElementById('ct100FastenerBlock');
  var fastenerRows = Array.prototype.slice.call(root.querySelectorAll('[data-ct100-fastener-row]'));
  var fastenerToggle = root.querySelector('[data-ct100-fasteners-toggle]');
  var fastenerTableWrap = document.getElementById('ct100FastenerTableWrap');
  var checkboxes = Array.prototype.slice.call(root.querySelectorAll('.ct100-part-checkbox'));
  var basket = document.getElementById('ct100QuoteBasket');
  var basketCount = basket && basket.querySelector('[data-ct100-basket-count]');
  var basketClear = basket && basket.querySelector('[data-ct100-basket-clear]');
  var basketFormBtn = basket && basket.querySelector('[data-ct100-basket-form]');
  var basketWaBtn = basket && basket.querySelector('[data-ct100-basket-wa]');

  var countTpl = root.getAttribute('data-count-tpl') || 'Showing {core} core part(s) + {fasteners} fastener kit item(s)';
  var labelShow = root.getAttribute('data-toggle-show') || 'Expand 49-Item Fastener Specification Table';
  var labelHide = root.getAttribute('data-toggle-hide') || 'Collapse 49-Item Fastener Specification Table';

  function setFastenerTableOpen(open) {
    if (!fastenerTableWrap || !fastenerToggle) return;
    fastenerTableWrap.hidden = !open;
    fastenerToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    fastenerToggle.textContent = open ? labelHide : labelShow;
  }

  function applyFilters() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visibleCore = 0;
    var visibleFasteners = 0;

    coreCards.forEach(function (card) {
      var sys = card.getAttribute('data-ct100-system') || '';
      var haystack = card.getAttribute('data-ct100-search') || '';
      var sysMatch = activeSystem === 'all' || sys === activeSystem;
      var textMatch = !query || haystack.indexOf(query) !== -1;
      var show = sysMatch && textMatch;
      card.hidden = !show;
      if (show) visibleCore += 1;
    });

    var fastenerSysMatch = activeSystem === 'all' || activeSystem === 'gaskets-seals-fasteners';
    fastenerRows.forEach(function (row) {
      var haystack = row.getAttribute('data-ct100-search') || '';
      var textMatch = !query || haystack.indexOf(query) !== -1;
      var show = fastenerSysMatch && textMatch;
      row.hidden = !show;
      if (show) visibleFasteners += 1;
    });

    if (fastenerBlock) {
      fastenerBlock.hidden = !fastenerSysMatch || (query && visibleFasteners === 0);
    }
    if (query && visibleFasteners > 0) {
      setFastenerTableOpen(true);
    }
    if (countEl) {
      countEl.textContent = countTpl
        .replace('{core}', String(visibleCore))
        .replace('{fasteners}', String(visibleFasteners));
    }
  }

  function selectSystem(sys) {
    activeSystem = sys || 'all';
    tabs.forEach(function (btn) {
      var isTarget = btn.getAttribute('data-ct100-tab') === activeSystem;
      btn.classList.toggle('is-active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });
    applyFilters();
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectSystem(btn.getAttribute('data-ct100-tab') || 'all');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (fastenerToggle) {
    fastenerToggle.addEventListener('click', function () {
      var currentlyOpen = fastenerToggle.getAttribute('aria-expanded') === 'true';
      setFastenerTableOpen(!currentlyOpen);
    });
  }

  // Multi-angle image thumbnail switcher
  root.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-ct100-thumb]') : null;
    if (!btn) return;
    var card = btn.closest('[data-ct100-card]');
    if (!card) return;
    var mainImg = card.querySelector('.ct100-card-main-img');
    var src = btn.getAttribute('data-src');
    var alt = btn.getAttribute('data-alt') || '';
    if (mainImg && src) {
      mainImg.src = src;
      mainImg.alt = alt;
    }
    var group = btn.parentElement;
    if (group) {
      Array.prototype.slice.call(group.querySelectorAll('[data-ct100-thumb]')).forEach(function (other) {
        var active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  });

  function selectedItems() {
    return checkboxes
      .filter(function (cb) { return cb.checked; })
      .map(function (cb) {
        var id = cb.getAttribute('data-ct100-id') || '';
        return {
          brand: 'bajaj',
          model: 'Bajaj CT100 / Boxer 100',
          part: cb.getAttribute('data-ct100-name') || id,
          pn: id,
          oem: cb.getAttribute('data-ct100-spec') || ''
        };
      });
  }

  function updateBasket() {
    var items = selectedItems();
    if (!basket) return;
    if (basketCount) basketCount.textContent = String(items.length);
    basket.hidden = items.length === 0;
  }

  checkboxes.forEach(function (cb) {
    cb.addEventListener('change', updateBasket);
  });

  if (basketClear) {
    basketClear.addEventListener('click', function () {
      checkboxes.forEach(function (cb) { cb.checked = false; });
      updateBasket();
    });
  }

  if (basketFormBtn) {
    basketFormBtn.addEventListener('click', function () {
      var items = selectedItems();
      if (!items.length) return;
      var contactUrl = root.getAttribute('data-contact-url') || '/en/contact';
      var params = new URLSearchParams();
      params.set('product_interest', 'parts');
      params.set('source_form', 'bajaj-tvs-catalog');
      params.set('source_cta', 'ct100-bom-batch');
      params.set('btv_brand', 'bajaj');
      params.set('vehicle', 'Bajaj CT100 / Boxer 100');
      params.set('engine_code', 'CT100 / BM100 OHC (99.27cc)');

      var serialized = JSON.stringify(items);
      try {
        window.sessionStorage.setItem('btv_quote_basket', serialized);
      } catch (err) { /* ignore storage restrictions */ }
      if (serialized.length <= 1200) {
        params.set('btv_items', serialized);
      } else {
        params.set('btv_items_storage', '1');
      }
      window.location.href = contactUrl + '?' + params.toString();
    });
  }

  if (basketWaBtn) {
    basketWaBtn.addEventListener('click', function () {
      var items = selectedItems();
      if (!items.length) return;
      var lines = items.slice(0, 25).map(function (it) {
        return '- ' + it.pn + ': ' + it.part;
      });
      if (items.length > 25) {
        lines.push('... (+' + (items.length - 25) + ' more items)');
      }
      var msg = 'CHIXIANG MOTOR Bajaj CT100 / Boxer 100 Inquiry (' + items.length + ' items, email: sales@chixiangmotor.com):\n' + lines.join('\n');
      var url = 'https://wa.me/8619008225410?text=' + encodeURIComponent(msg);
      window.open(url, '_blank', 'noopener');
    });
  }

  // Deep-link support: ?sys=transmission-shifting#ct100-bom-catalog
  var urlParams = new URLSearchParams(window.location.search);
  var initialSys = urlParams.get('sys');
  if (initialSys && tabs.some(function (t) { return t.getAttribute('data-ct100-tab') === initialSys; })) {
    selectSystem(initialSys);
  } else {
    applyFilters();
  }
  updateBasket();
})();
