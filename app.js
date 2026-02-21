
const fmt = new Intl.NumberFormat('en-JM', { style: 'currency', currency: 'JMD', maximumFractionDigits: 0 });
const productsGrid = document.getElementById('productsGrid');
const cartButton = document.getElementById('cartButton');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartCountEl = document.getElementById('cartCount');
const checkoutButton = document.getElementById('checkoutButton');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const cancelCheckout = document.getElementById('cancelCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutStatus = document.getElementById('checkoutStatus');

document.getElementById('year').textContent = new Date().getFullYear();

let CART = [];

function productCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  const title = document.createElement('h3');
  title.textContent = product.name;
  const desc = document.createElement('p');
  desc.textContent = product.description || '';
  card.appendChild(title);
  if (product.description) card.appendChild(desc);

  const actions = document.createElement('div');
  actions.className = 'product-actions';

  let price = product.price || (product.variants?.[0]?.price ?? 0);

  // Variants (single-dimension)
  let variantSelect;
  if (product.variants) {
    variantSelect = document.createElement('select');
    product.variants.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${v.name} — ${fmt.format(v.price)}`;
      variantSelect.appendChild(opt);
    });
    actions.appendChild(variantSelect);
    variantSelect.addEventListener('change', () => {
      const v = product.variants.find(x => x.name === variantSelect.value);
      price = v.price;
      priceEl.textContent = fmt.format(price);
    });
  }

  // Variant sets (two-dimension for shirts)
  let sizeSelect, typeSelect;
  if (product.variantSets) {
    const [sizeSet, typeSet] = product.variantSets;
    const row = document.createElement('div');
    row.className = 'row';
    sizeSelect = document.createElement('select');
    sizeSet.options.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      sizeSelect.appendChild(opt);
    });
    typeSelect = document.createElement('select');
    typeSet.options.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.label;
      opt.textContent = `${o.label} — ${fmt.format(o.price)}`;
      typeSelect.appendChild(opt);
    });
    row.appendChild(sizeSelect);
    row.appendChild(typeSelect);
    actions.appendChild(row);

    typeSelect.addEventListener('change', () => {
      const t = typeSet.options.find(x => x.label === typeSelect.value);
      price = t.price;
      priceEl.textContent = fmt.format(price);
    });
    // initialize
    price = typeSet.options[0].price;
  }

  const qtyRow = document.createElement('div');
  qtyRow.className = 'row';
  const qty = document.createElement('input');
  qty.type = 'number';
  qty.min = '1';
  qty.value = '1';
  const addBtn = document.createElement('button');
  addBtn.className = 'primary';
  addBtn.textContent = 'Add to cart';
  qtyRow.appendChild(qty);
  qtyRow.appendChild(addBtn);

  const priceEl = document.createElement('div');
  priceEl.className = 'price';
  priceEl.textContent = fmt.format(price);

  actions.appendChild(priceEl);
  actions.appendChild(qtyRow);
  card.appendChild(actions);

  addBtn.addEventListener('click', () => {
    const quantity = Math.max(1, parseInt(qty.value || '1', 10));
    const meta = {};
    let unitPrice = price;

    if (variantSelect) {
      const vname = variantSelect.value;
      meta['Variant'] = vname;
      const v = product.variants.find(x => x.name === vname);
      unitPrice = v.price;
    }
    if (sizeSelect && typeSelect) {
      meta['Size'] = sizeSelect.value;
      meta['Shirt Type'] = typeSelect.value;
      const t = product.variantSets[1].options.find(x => x.label === typeSelect.value);
      unitPrice = t.price;
    }

    const item = {
      id: product.id + '|' + JSON.stringify(meta),
      name: product.name,
      meta,
      unitPrice,
      quantity,
      total: unitPrice * quantity
    };

    // merge similar items
    const existing = CART.find(x => x.id === item.id);
    if (existing) {
      existing.quantity += quantity;
      existing.total = existing.unitPrice * existing.quantity;
    } else {
      CART.push(item);
    }
    renderCart();
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  });

  return card;
}

function renderProducts() {
  productsGrid.replaceChildren();
  PRODUCTS.forEach(p => productsGrid.appendChild(productCard(p)));
}

function renderCart() {
  cartItemsEl.replaceChildren();
  let subtotal = 0;
  CART.forEach((item, idx) => {
    subtotal += item.total;
    const el = document.createElement('div');
    el.className = 'cart-item';

    const left = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'cart-item-title';
    title.textContent = item.name;
    const meta = document.createElement('div');
    meta.className = 'cart-item-meta';
    meta.textContent = Object.entries(item.meta).map(([k,v]) => `${k}: ${v}`).join(' · ');
    if (!meta.textContent) meta.textContent = '—';

    left.appendChild(title);
    left.appendChild(meta);

    const right = document.createElement('div');
    right.className = 'cart-item-controls';
    const minus = document.createElement('button');
    minus.className = 'icon-button';
    minus.textContent = '−';
    const qty = document.createElement('span');
    qty.textContent = ' ' + item.quantity + ' ';
    const plus = document.createElement('button');
    plus.className = 'icon-button';
    plus.textContent = '+';
    const price = document.createElement('div');
    price.style.minWidth = '80px';
    price.style.textAlign = 'right';
    price.textContent = fmt.format(item.total);

    minus.addEventListener('click', () => {
      item.quantity = Math.max(1, item.quantity - 1);
      item.total = item.unitPrice * item.quantity;
      renderCart();
    });
    plus.addEventListener('click', () => {
      item.quantity += 1;
      item.total = item.unitPrice * item.quantity;
      renderCart();
    });

    const remove = document.createElement('button');
    remove.className = 'icon-button';
    remove.textContent = '🗑️';
    remove.title = 'Remove';
    remove.addEventListener('click', () => {
      CART = CART.filter((_, i) => i !== idx);
      renderCart();
    });

    right.appendChild(minus);
    right.appendChild(qty);
    right.appendChild(plus);
    right.appendChild(remove);
    right.appendChild(price);

    el.appendChild(left);
    el.appendChild(right);
    cartItemsEl.appendChild(el);
  });
  cartSubtotalEl.textContent = fmt.format(subtotal);
  cartCountEl.textContent = CART.reduce((n, x) => n + x.quantity, 0);
}

// Drawer & modal controls
cartButton.addEventListener('click', () => { cartDrawer.classList.add('open'); cartDrawer.setAttribute('aria-hidden', 'false'); });
closeCart.addEventListener('click', () => { cartDrawer.classList.remove('open'); cartDrawer.setAttribute('aria-hidden', 'true'); });

checkoutButton.addEventListener('click', () => {
  if (!CART.length) { alert('Your cart is empty.'); return; }
  checkoutModal.classList.add('open');
  checkoutModal.setAttribute('aria-hidden', 'false');
});
[closeCheckout, cancelCheckout].forEach(btn => btn.addEventListener('click', () => {
  checkoutModal.classList.remove('open');
  checkoutModal.setAttribute('aria-hidden', 'true');
}));

checkoutForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!CART.length) { alert('Your cart is empty.'); return; }
  const data = Object.fromEntries(new FormData(checkoutForm).entries());
  const payload = {
    items: CART,
    subtotal: CART.reduce((n, x) => n + x.total, 0),
    customer: data,
    submittedAt: new Date().toISOString(),
  };

  checkoutStatus.hidden = false;
  checkoutStatus.textContent = 'Placing your order…';

  try {
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Network error');
    const out = await res.json();
    if (out.ok) {
      checkoutStatus.textContent = 'Order placed! You will receive a confirmation shortly.';
      CART = [];
      renderCart();
      checkoutForm.reset();
    } else {
      throw new Error(out.error || 'Unknown error');
    }
  } catch (err) {
    checkoutStatus.textContent = 'Sorry, there was a problem placing your order. Please try again or contact us.';
    console.error(err);
  }
});

renderProducts();
renderCart();
