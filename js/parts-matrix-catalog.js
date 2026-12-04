(() => {
  const root = document.querySelector('[data-parts-catalog]');
  if (!root) return;

  const cards = [...root.querySelectorAll('[data-part-card]')];
  const modelBtns = [...root.querySelectorAll('[data-model-filter]')];
  const sysBtns = [...root.querySelectorAll('[data-sys-filter]')];
  const bundleBtns = [...document.querySelectorAll('[data-bundle-skus]')];
  const searchInput = root.querySelector('[data-parts-search]');
  const countEl = root.querySelector('[data-parts-count]');
  const basket = document.querySelector('[data-parts-basket]');
  const basketCount = basket && basket.querySelector('[data-basket-count]');
  const basketList = basket && basket.querySelector('[data-basket-list]');
  const basketClear = basket && basket.querySelector('[data-basket-clear]');
  const formBtn = basket && basket.querySelector('[data-basket-form]');
  const waBtn = basket && basket.querySelector('[data-basket-wa]');

  const contactBase = root.dataset.contactHref || '/en/contact';
  const waBase = root.dataset.waBase || 'https://wa.me/8619008225410?text=';
  const waPrefix = root.dataset.waPrefix || 'CHIXIANG MOTOR B2B Quote ';
  const waSuffix = root.dataset.waSuffix || '';
  const countTpl = root.dataset.countTpl || 'Showing {visible} / {total} SKUs';
  const catalogTag = root.dataset.catalogTag || 'engine-parts';

  let activeModel = 'all';
  let activeSys = 'all';
  let query = '';
  const selected = new Map();
  const checkboxById = new Map();

  root.querySelectorAll('[data-part-pick]').forEach((cb) => {
    checkboxById.set(cb.dataset.partPick, cb);
  });

  function applyFilter() {
    const q = query.trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const models = (card.dataset.models || '').split('|').filter(Boolean);
      const sys = card.dataset.sys || '';
      const hay = card.dataset.search || '';
      const okModel = activeModel === 'all' || models.includes(activeModel);
      const okSys = activeSys === 'all' || sys === activeSys;
      const okQ = !q || hay.includes(q);
      const show = okModel && okSys && okQ;
      card.hidden = !show;
      if (show) visible += 1;
    }
    if (countEl) {
      countEl.textContent = countTpl
        .replace('{visible}', String(visible))
        .replace('{total}', String(cards.length));
    }
  }

  function updateBasket() {
    if (!basket) return;
    const items = [...selected.values()];
    basket.hidden = items.length === 0;
    if (basketCount) basketCount.textContent = String(items.length);
    if (basketList) {
      basketList.textContent = items.slice(0, 6).map((x) => x.id).join(', ') + (items.length > 6 ? ` +${items.length - 6}` : '');
    }
    const summary = items.map((x) => `${x.id} (${x.label})`).join('; ');
    if (formBtn) {
      const sep = contactBase.includes('?') ? '&' : '?';
      formBtn.href = `${contactBase}${sep}interest=${encodeURIComponent(catalogTag)}&models=${encodeURIComponent(summary.slice(0, 900))}`;
    }
    if (waBtn) {
      const msg = `${waPrefix}(${catalogTag}): ${summary.slice(0, 700)}${waSuffix}`;
      waBtn.href = `${waBase}${encodeURIComponent(msg)}`;
    }
  }

  modelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeModel = btn.dataset.modelFilter || 'all';
      modelBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      applyFilter();
    });
  });

  sysBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSys = btn.dataset.sysFilter || 'all';
      sysBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value || '';
      applyFilter();
    });
  }

  checkboxById.forEach((cb, id) => {
    cb.addEventListener('change', () => {
      const label = cb.dataset.partLabel || id;
      if (cb.checked) selected.set(id, { id, label });
      else selected.delete(id);
      const card = cb.closest('[data-part-card]');
      if (card) card.classList.toggle('is-picked', cb.checked);
      updateBasket();
    });
  });

  bundleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const skus = (btn.dataset.bundleSkus || '').split(',').map((s) => s.trim()).filter(Boolean);
      for (const id of skus) {
        const cb = checkboxById.get(id);
        if (!cb) continue;
        cb.checked = true;
        selected.set(id, { id, label: cb.dataset.partLabel || id });
        const card = cb.closest('[data-part-card]');
        if (card) card.classList.add('is-picked');
      }
      updateBasket();
    });
  });

  if (basketClear) {
    basketClear.addEventListener('click', () => {
      selected.clear();
      checkboxById.forEach((cb) => {
        cb.checked = false;
        const card = cb.closest('[data-part-card]');
        if (card) card.classList.remove('is-picked');
      });
      updateBasket();
    });
  }

  applyFilter();
  updateBasket();
})();
