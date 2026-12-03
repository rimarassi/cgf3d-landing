/*
 * CGF 3D — lógica da landing page.
 * Sem frameworks e sem dependências externas.
 */
(function () {
  'use strict';

  const data = window.CGF_DATA;
  if (!data) return;

  document.documentElement.classList.add('js');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const products = data.products;
  const productById = new Map(products.map((product) => [product.id, product]));
  const categoryById = new Map(data.categories.map((category) => [category.id, category]));
  const whatsappNumber = String(data.settings.whatsapp || data.brand.whatsapp).replace(/\D/g, '');

  const catalogState = { filter: 'all' };
  const cardSelections = new Map();

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const icon = (name, extraClass) => `<svg class="icon${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  const compactSize = (label) => String(label)
    .replace(/\bPequeno\b/g, 'P')
    .replace(/\bPequena\b/g, 'P')
    .replace(/\bMédio\b/g, 'M')
    .replace(/\bMédia\b/g, 'M')
    .replace(/\bGrande\b/g, 'G');

  const formatPrice = (price) => {
    if (typeof price !== 'number' || Number.isNaN(price)) return 'Sob consulta';
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const waUrl = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  /* ---------- Seleções dos cards ---------- */

  const firstAvailable = (group) => {
    const option = group.find((item) => item.available !== false);
    return option ? option.value : null;
  };

  function getSelection(product) {
    if (!cardSelections.has(product.id)) {
      cardSelections.set(product.id, {
        material: firstAvailable(product.options.material || []),
        size: firstAvailable(product.options.size || []),
        color: firstAvailable(product.options.color || []),
        qty: 1
      });
    }
    return cardSelections.get(product.id);
  }

  const findOption = (product, group, value) =>
    (product.options[group] || []).find((option) => option.value === value) || null;

  function selectedLabels(product) {
    const selection = getSelection(product);
    const material = findOption(product, 'material', selection.material);
    const size = findOption(product, 'size', selection.size);
    const color = findOption(product, 'color', selection.color);
    return { material, size, color };
  }

  /* ---------- Catálogo ---------- */

  function renderFilters() {
    const holder = $('#filter-chips');
    if (!holder) return;

    const chips = [
      `<button class="chip-filter is-active" type="button" data-filter="all" aria-pressed="true">Todos</button>`,
      ...data.categories.map((category) =>
        `<button class="chip-filter" type="button" data-filter="${esc(category.id)}" aria-pressed="false">${esc(category.label)}</button>`
      )
    ];

    holder.innerHTML = chips.join('');
  }

  function optionButtons(product, group) {
    const selection = getSelection(product);
    const options = product.options[group] || [];

    return options.map((option) => {
      const isSelected = selection[group] === option.value;
      const isAvailable = option.available !== false;
      const label = group === 'size' ? compactSize(option.label).split(' · ')[0] : option.label;

      if (!isAvailable) {
        return `<button class="option-card is-unavailable" type="button" disabled aria-disabled="true" title="${esc(option.label)}">
          ${esc(label)}<span class="opt-flag">Indisponível</span>
        </button>`;
      }

      return `<button class="option-card${isSelected ? ' is-selected' : ''}" type="button"
        data-opt="${group}" data-value="${esc(option.value)}"
        aria-pressed="${isSelected ? 'true' : 'false'}" title="${esc(option.label)}">${esc(label)}</button>`;
    }).join('');
  }

  function colorSwatches(product) {
    const selection = getSelection(product);
    const colors = product.options.color || [];

    return colors.map((color) => {
      const isSelected = selection.color === color.value;
      const isAvailable = color.available !== false;
      return `<button class="swatch${isSelected ? ' is-selected' : ''}${!isAvailable ? ' is-unavailable' : ''}" type="button"
        data-opt="color" data-value="${esc(color.value)}"
        style="--swatch: var(--${esc(color.token)})"
        aria-label="Cor: ${esc(color.label)}${!isAvailable ? ' (indisponível)' : ''}"
        aria-pressed="${isSelected ? 'true' : 'false'}"
        ${!isAvailable ? 'disabled aria-disabled="true"' : ''}><span class="swatch-dot" aria-hidden="true"></span></button>`;
    }).join('');
  }

  function productCard(product) {
    const category = categoryById.get(product.category);
    const selection = getSelection(product);
    const labels = selectedLabels(product);
    const media = product.image
      ? `<img src="${esc(product.image)}" alt="${esc(product.alt)}" width="600" height="600" loading="lazy">`
      : `<div class="product-media" role="img" aria-label="${esc(product.alt)} — imagem ilustrativa">
           ${icon(category ? category.icon : 'layers', 'media-icon')}
           <span class="media-tag">Imagem ilustrativa</span>
         </div>`;

    return `<article class="product-card" data-product-id="${esc(product.id)}">
      <div class="product-media-wrap">
        ${media}
        ${product.badge ? `<span class="card-badge">${esc(product.badge)}</span>` : ''}
      </div>
      <div class="product-body">
        <h3 class="product-name">${esc(product.name)}</h3>
        <p class="product-category">${esc(category ? category.label : '')}</p>
        <p class="product-price">${formatPrice(product.price)}</p>

        <div class="opt-group" role="group" aria-label="Material de ${esc(product.name)}">
          <span class="opt-label">Material</span>
          <div class="opt-options">${optionButtons(product, 'material')}</div>
        </div>

        <div class="opt-group" role="group" aria-label="Tamanho de ${esc(product.name)}">
          <span class="opt-label">Tamanho <span class="opt-value" data-size-label>${esc(labels.size ? compactSize(labels.size.label) : '')}</span></span>
          <div class="opt-options">${optionButtons(product, 'size')}</div>
        </div>

        <div class="opt-group" role="group" aria-label="Cor de ${esc(product.name)}">
          <span class="opt-label">Cor <span class="opt-value" data-color-label>${esc(labels.color ? labels.color.label : '')}</span></span>
          <div class="opt-options opt-options--swatches">${colorSwatches(product)}</div>
        </div>

        <div class="qty-row">
          <span class="opt-label">Quantidade</span>
          <div class="qty">
            <button class="qty-btn" type="button" data-qty="-1" aria-label="Diminuir quantidade de ${esc(product.name)}">${icon('minus')}</button>
            <output class="qty-value" data-qty-value aria-live="polite">${selection.qty}</output>
            <button class="qty-btn" type="button" data-qty="1" aria-label="Aumentar quantidade de ${esc(product.name)}">${icon('plus')}</button>
          </div>
        </div>

        <div class="card-actions">
          <button class="btn btn-secondary btn-card" type="button" data-add>Adicionar ao pedido</button>
          <a class="btn btn-whatsapp btn-card" href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener"
            data-card-wa aria-label="Pedir pelo WhatsApp: ${esc(product.name)}">${icon('whatsapp', 'icon--fill')}Pedir pelo WhatsApp</a>
        </div>
      </div>
    </article>`;
  }

  function renderCatalog() {
    const grid = $('#product-grid');
    if (!grid) return;

    const filtered = catalogState.filter === 'all'
      ? products
      : products.filter((product) => product.category === catalogState.filter);

    grid.innerHTML = filtered.map(productCard).join('');

    const empty = $('#catalog-empty');
    if (empty) empty.hidden = filtered.length > 0;

    const count = $('#catalog-count');
    if (count) {
      const label = catalogState.filter === 'all'
        ? 'em todas as categorias'
        : `em ${categoryById.get(catalogState.filter).label}`;
      count.textContent = `${filtered.length} ${filtered.length === 1 ? 'peça' : 'peças'} ${label}`;
    }

    updateWhatsAppLinks();
  }

  function updateSelectionUI(card, product) {
    const selection = getSelection(product);

    $$('[data-opt]', card).forEach((button) => {
      const group = button.dataset.opt;
      const isSelected = selection[group] === button.dataset.value;
      button.classList.toggle('is-selected', isSelected);
      button.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    const colorLabel = $('[data-color-label]', card);
    const sizeLabel = $('[data-size-label]', card);
    const labels = selectedLabels(product);
    if (colorLabel) colorLabel.textContent = labels.color ? labels.color.label : '';
    if (sizeLabel) sizeLabel.textContent = labels.size ? compactSize(labels.size.label) : '';

    const qtyValue = $('[data-qty-value]', card);
    if (qtyValue) qtyValue.textContent = selection.qty;

    updateCardLink(card, product);
  }

  function cardMessage(product) {
    const selection = getSelection(product);
    const labels = selectedLabels(product);
    const location = orderLocation();
    const line = `• ${selection.qty}x ${product.name} (${labels.material ? labels.material.label : ''}, ${labels.color ? labels.color.label.toLowerCase() : ''}, ${labels.size ? labels.size.short : ''})`;

    const parts = ['Olá, CGF 3D! Tudo bem? Vim pelo site e quero este item:', '', line, ''];
    if (location) parts.push(location, '');
    parts.push('Podem me informar o valor, o prazo de produção e o frete?');
    return parts.join('\n');
  }

  function updateCardLink(card, product) {
    const link = $('[data-card-wa]', card);
    if (link) link.href = waUrl(cardMessage(product));
  }

  /* ---------- Pedido ---------- */

  const cart = new Map();

  const cartSignature = (productId, selection) => [productId, selection.material, selection.size, selection.color].join('|');

  const cartTotal = () => Array.from(cart.values()).reduce((total, item) => total + item.qty, 0);

  function cartLines() {
    const lines = [];
    cart.forEach((item) => {
      const product = productById.get(item.productId);
      if (!product) return;
      const material = findOption(product, 'material', item.material);
      const size = findOption(product, 'size', item.size);
      const color = findOption(product, 'color', item.color);
      lines.push(`${item.qty}x ${product.name} (${material ? material.label : ''}, ${color ? color.label.toLowerCase() : ''}, ${size ? size.short : ''})`);
    });
    return lines;
  }

  function onlyDigits(value) {
    return String(value).replace(/\D/g, '');
  }

  function formatCep(value) {
    const digits = onlyDigits(value).slice(0, 8);
    return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  }

  function parseCep(value) {
    const raw = String(value).trim();
    if (!raw) return { ok: true, empty: true, value: '' };
    if (/[^\d\s-]/.test(raw)) return { ok: false, empty: false, value: '' };
    const digits = onlyDigits(raw);
    if (digits.length !== 8) return { ok: false, empty: false, value: '' };
    return { ok: true, empty: false, value: formatCep(digits) };
  }

  function parseCity(value) {
    const raw = String(value).trim();
    if (!raw) return { ok: true, empty: true, value: '' };
    if (raw.length < 2) return { ok: false, empty: false, value: '' };
    return { ok: true, empty: false, value: raw };
  }

  function orderLocation() {
    const cepInput = $('#order-cep');
    const cityInput = $('#order-city');
    const cep = parseCep(cepInput ? cepInput.value : '');
    const city = parseCity(cityInput ? cityInput.value : '');
    const lines = [];
    if (cep.ok && !cep.empty) lines.push(`CEP: ${cep.value}`);
    if (city.ok && !city.empty) lines.push(`Cidade/UF: ${city.value}`);
    return lines.join('\n');
  }

  function orderNotes() {
    const notes = $('#order-notes');
    return notes ? notes.value.trim() : '';
  }

  function buildOrderMessage() {
    const lines = cartLines();
    const location = orderLocation();
    const notes = orderNotes();
    let message = 'Olá, CGF 3D! Tudo bem? Vim pelo site e gostaria de um orçamento.';

    if (lines.length) {
      message = 'Olá, CGF 3D! Tudo bem? Vim pelo site e quero fazer um pedido.\n\n'
        + lines.map((line) => `• ${line}`).join('\n');
    }

    if (location) message += `\n\n${location}`;
    if (notes) message += `\n\nObservações: ${notes}`;

    if (lines.length) {
      message += '\n\nPodem me confirmar os valores, o prazo de produção e o frete?';
    } else {
      message += '\n\nPodem me ajudar a escolher as peças e me informar o prazo de produção e o frete?';
    }

    return message;
  }

  function addToCart(product) {
    const selection = getSelection(product);
    const signature = cartSignature(product.id, selection);

    if (cart.has(signature)) {
      cart.get(signature).qty = Math.min(99, cart.get(signature).qty + selection.qty);
    } else {
      cart.set(signature, {
        productId: product.id,
        material: selection.material,
        size: selection.size,
        color: selection.color,
        qty: selection.qty
      });
    }

    renderOrder();
    showToast(`${selection.qty}x ${product.name} adicionado ao pedido`);
  }

  function renderOrder() {
    const count = $('#order-count');
    const items = $('#order-items');
    const empty = $('#order-empty');
    const clear = $('#order-clear');
    const total = cartTotal();

    if (count) {
      count.textContent = total
        ? `${total} ${total === 1 ? 'item' : 'itens'} no pedido`
        : 'Seu pedido está vazio';
    }

    if (items) {
      items.innerHTML = Array.from(cart.entries()).map(([signature, item]) => {
        const product = productById.get(item.productId);
        if (!product) return '';
        const material = findOption(product, 'material', item.material);
        const size = findOption(product, 'size', item.size);
        const color = findOption(product, 'color', item.color);
        const meta = [material ? material.label : '', color ? color.label : '', size ? size.short : '']
          .filter(Boolean).join(' · ');

        return `<li class="order-item">
          <div>
            <p class="order-item-name">${esc(item.qty)}x ${esc(product.name)}</p>
            <p class="order-item-meta">${esc(meta)}</p>
          </div>
          <button class="remove-item" type="button" data-remove="${esc(signature)}" aria-label="Remover ${esc(product.name)} do pedido">${icon('trash')}</button>
        </li>`;
      }).join('');
    }

    if (empty) empty.hidden = cart.size > 0;
    if (clear) clear.hidden = cart.size === 0;

    updateWhatsAppLinks();
  }

  function updateWhatsAppLinks() {
    const orderUrl = waUrl(buildOrderMessage());
    $$('[data-wa="page"]').forEach((link) => { link.href = orderUrl; });

    $$('.product-card').forEach((card) => {
      const product = productById.get(card.dataset.productId);
      if (product) updateCardLink(card, product);
    });
  }

  /* ---------- Formulários e feedback ---------- */

  function setFieldError(input, error, message) {
    if (!input) return;
    const hasError = Boolean(message);
    input.classList.toggle('input-error', hasError);
    input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    if (error) {
      error.textContent = message || '';
      error.hidden = !hasError;
    }
  }

  function validateOrderLocation(showErrors) {
    const cepInput = $('#order-cep');
    const cityInput = $('#order-city');
    if (!cepInput || !cityInput) return true;

    const cep = parseCep(cepInput.value);
    const city = parseCity(cityInput.value);

    if (showErrors) {
      setFieldError(cepInput, $('#order-cep-error'), cep.ok ? '' : 'Informe um CEP com 8 dígitos (ex.: 13200-000) ou deixe em branco.');
      setFieldError(cityInput, $('#order-city-error'), city.ok ? '' : 'Informe cidade e UF (ex.: Jundiaí-SP) ou deixe em branco.');
    }

    if (cep.ok && !cep.empty) cepInput.value = cep.value;
    if (city.ok && !city.empty) cityInput.value = city.value;

    return cep.ok && city.ok;
  }

  function customMessage() {
    const value = (selector) => {
      const field = $(selector);
      return field ? field.value.trim() : '';
    };

    const cep = parseCep(value('#custom-cep'));
    const city = parseCity(value('#custom-city'));
    const parts = [
      'Olá, CGF 3D! Tudo bem? Vim pelo site e quero uma peça personalizada.',
      '',
      `Nome: ${value('#custom-name')}`,
      `O que preciso: ${value('#custom-need')}`
    ];

    if (value('#custom-size')) parts.push(`Medidas aproximadas: ${value('#custom-size')}`);
    if (value('#custom-deadline')) parts.push(`Prazo desejado: ${value('#custom-deadline')}`);
    if (cep.ok && !cep.empty) parts.push(`CEP: ${cep.value}`);
    if (city.ok && !city.empty) parts.push(`Cidade/UF: ${city.value}`);

    parts.push('', 'Vou enviar foto ou arquivo 3D de referência por aqui. Podem me informar o valor, o prazo de produção e o frete?');
    return parts.join('\n');
  }

  const customRules = [
    { input: '#custom-name', error: '#custom-name-error', test: (value) => value.trim().length >= 2, message: 'Informe seu nome.' },
    { input: '#custom-need', error: '#custom-need-error', test: (value) => value.trim().length >= 10, message: 'Conte um pouco mais sobre o que você precisa (mínimo de 10 caracteres).' },
    { input: '#custom-cep', error: '#custom-cep-error', test: (value) => parseCep(value).ok, message: 'Informe um CEP com 8 dígitos (ex.: 13200-000) ou deixe em branco.' },
    { input: '#custom-city', error: '#custom-city-error', test: (value) => parseCity(value).ok, message: 'Informe cidade e UF (ex.: Jundiaí-SP) ou deixe em branco.' }
  ];

  function validateCustomForm(showErrors) {
    let firstInvalid = null;

    customRules.forEach((rule) => {
      const input = $(rule.input);
      if (!input) return;
      const isValid = rule.test(input.value);

      if (showErrors) {
        setFieldError(input, $(rule.error), isValid ? '' : rule.message);
      }
      if (!isValid && !firstInvalid) firstInvalid = input;
    });

    return firstInvalid;
  }

  /* ---------- Feedback visual ---------- */

  let toastTimer = null;

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ---------- Interações ---------- */

  function setupFilters() {
    const holder = $('#filter-chips');
    if (!holder) return;

    holder.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-filter]');
      if (!chip) return;

      catalogState.filter = chip.dataset.filter;
      $$('[data-filter]', holder).forEach((button) => {
        const isActive = button === chip;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      renderCatalog();
    });
  }

  function setupCatalog() {
    const grid = $('#product-grid');
    if (!grid) return;

    grid.addEventListener('click', (event) => {
      const card = event.target.closest('.product-card');
      if (!card) return;

      const product = productById.get(card.dataset.productId);
      if (!product) return;

      const selection = getSelection(product);
      const option = event.target.closest('[data-opt]');

      if (option) {
        if (option.disabled) return;
        selection[option.dataset.opt] = option.dataset.value;
        updateSelectionUI(card, product);
        return;
      }

      const qtyButton = event.target.closest('[data-qty]');
      if (qtyButton) {
        selection.qty = Math.min(99, Math.max(1, selection.qty + Number(qtyButton.dataset.qty)));
        updateSelectionUI(card, product);
        return;
      }

      const addButton = event.target.closest('[data-add]');
      if (addButton) {
        addToCart(product);
      }
    });
  }

  function setupOrderBar() {
    const bar = $('#order-bar');
    const panel = $('#order-panel');
    const toggle = $('#order-toggle');
    const cta = $('#order-cta');
    const cepInput = $('#order-cep');
    const cityInput = $('#order-city');
    const notesInput = $('#order-notes');
    const items = $('#order-items');
    const clear = $('#order-clear');

    function syncBarSpace() {
      if (!bar) return;
      const space = Math.ceil(bar.getBoundingClientRect().height) + 20;
      document.documentElement.style.setProperty('--order-bar-space', `${space}px`);
    }

    if (bar && 'ResizeObserver' in window) {
      new ResizeObserver(syncBarSpace).observe(bar);
    } else {
      window.addEventListener('resize', syncBarSpace);
    }
    syncBarSpace();

    function setPanel(open) {
      if (!panel || !toggle) return;
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Fechar pedido' : 'Ver pedido';
      if (open) {
        const toast = $('#toast');
        if (toast) toast.classList.remove('is-visible');
      }
    }

    if (toggle) {
      toggle.addEventListener('click', () => setPanel(panel.hidden));
    }

    if (items) {
      items.addEventListener('click', (event) => {
        const remove = event.target.closest('[data-remove]');
        if (!remove) return;
        cart.delete(remove.dataset.remove);
        renderOrder();
        showToast('Item removido do pedido');
      });
    }

    if (clear) {
      clear.addEventListener('click', () => {
        cart.clear();
        renderOrder();
        showToast('Pedido limpo');
      });
    }

    [cepInput, cityInput, notesInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.classList.contains('input-error')) {
          const cepOk = input !== cepInput || parseCep(input.value).ok;
          const cityOk = input !== cityInput || parseCity(input.value).ok;
          if (cepOk && cityOk) setFieldError(input, input === cepInput ? $('#order-cep-error') : $('#order-city-error'), '');
        }
        updateWhatsAppLinks();
      });
    });

    if (cepInput) {
      cepInput.addEventListener('blur', () => {
        validateOrderLocation(true);
        updateWhatsAppLinks();
      });
    }

    if (cityInput) {
      cityInput.addEventListener('blur', () => {
        validateOrderLocation(true);
        updateWhatsAppLinks();
      });
    }

    if (cta) {
      cta.addEventListener('click', (event) => {
        if (!validateOrderLocation(true)) {
          event.preventDefault();
          setPanel(true);
          const invalid = cepInput && !parseCep(cepInput.value).ok ? cepInput : cityInput;
          if (invalid) invalid.focus();
          return;
        }
        cta.href = waUrl(buildOrderMessage());
      });
    }

    $$('[data-wa="page"]').forEach((link) => {
      if (link === cta) return;
      link.addEventListener('click', (event) => {
        if (!validateOrderLocation(true)) {
          event.preventDefault();
          setPanel(true);
          const invalid = cepInput && !parseCep(cepInput.value).ok ? cepInput : cityInput;
          if (invalid) invalid.focus();
          return;
        }
        link.href = waUrl(buildOrderMessage());
      });
    });

    document.addEventListener('click', (event) => {
      if (!panel || panel.hidden || event.defaultPrevented) return;
      if (!event.target.closest('#order-bar')) setPanel(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel && !panel.hidden) {
        setPanel(false);
        if (toggle) toggle.focus();
      }
    });

    updateWhatsAppLinks();
  }

  function setupHeader() {
    const header = $('#site-header');
    const hero = $('.hero');
    const toggle = $('.nav-toggle');
    const nav = $('#primary-nav');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
      const threshold = hero ? Math.max(320, hero.offsetHeight - 140) : 600;
      header.classList.toggle('cta-ready', window.scrollY > threshold);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setNav(open) {
      header.classList.toggle('nav-open', open);
      if (toggle) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      }
    }

    if (toggle) {
      toggle.addEventListener('click', () => setNav(!header.classList.contains('nav-open')));
    }

    if (nav) {
      nav.addEventListener('click', (event) => {
        if (event.target.closest('a') && !event.target.closest('.header-cta')) setNav(false);
      });
    }

    document.addEventListener('click', (event) => {
      if (!header.classList.contains('nav-open')) return;
      if (!event.target.closest('#site-header')) setNav(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setNav(false);
        if (toggle) toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && header.classList.contains('nav-open')) setNav(false);
    });
  }

  function setupForm() {
    const form = $('#custom-form');
    if (!form) return;

    const status = $('#custom-status');

    form.addEventListener('input', (event) => {
      const input = event.target;
      if (!input.matches('.input') || !input.classList.contains('input-error')) return;
      const rule = customRules.find((item) => item.input === `#${input.id}`);
      if (rule && rule.test(input.value)) {
        setFieldError(input, $(rule.error), '');
      }
      if (status) status.hidden = true;
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const firstInvalid = validateCustomForm(true);

      if (firstInvalid) {
        firstInvalid.focus();
        if (status) status.hidden = true;
        return;
      }

      const url = waUrl(customMessage());
      window.open(url, '_blank', 'noopener');
      if (status) {
        status.hidden = false;
        status.innerHTML = `Sua mensagem está pronta. Se o WhatsApp não abrir em outra aba, <a href="${esc(url)}" target="_blank" rel="noopener">abra manualmente</a>.`;
      }
    });
  }

  function setupWeeklySlots() {
    const holder = $('#weekly-slots');
    const slots = data.settings.weeklySlots;
    if (!holder || !Number.isFinite(slots) || slots <= 0) return;
    holder.innerHTML = `<span class="dot" aria-hidden="true"></span> Vagas de produção desta semana: <strong>${esc(slots)}</strong>`;
  }

  function fillSettings() {
    $$('[data-setting]').forEach((element) => {
      const value = data.settings[element.dataset.setting];
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        element.textContent = String(value);
      }
    });
  }

  function setupReveal() {
    const elements = $$('.reveal');
    if (!elements.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    elements.forEach((element) => observer.observe(element));
  }

  function init() {
    renderFilters();
    renderCatalog();
    fillSettings();
    setupWeeklySlots();
    renderOrder();
    setupFilters();
    setupCatalog();
    setupOrderBar();
    setupHeader();
    setupForm();
    setupReveal();

    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
