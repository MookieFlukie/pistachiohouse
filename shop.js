(function () {
  document.getElementById('y').textContent = new Date().getFullYear();
  document.querySelectorAll('nav a').forEach(function (a) {
    a.onclick = function () { document.body.classList.remove('open'); };
  });

  var PRODUCTS = [
    { id: 'assorted-baklava', name: 'Assorted Baklava with Pistachio', price: 40, weightLb: 2, image: 'images/gallery-baklava-tray.webp', alt: 'Pistachio baklava squares', desc: 'Layers of flaky pastry, filled with chopped nuts, with at least one line of pistachio.' },
    { id: 'pistachio-baklava', name: 'Pistachio Baklava', price: 42, weightLb: 2, image: 'images/gallery-baklava-tray.webp', alt: 'Pistachio baklava', desc: 'Layers of flaky pastry filled with crushed pistachios and sweet syrup, cut into squares.' },
    { id: 'dubai-baklava', name: 'Dubai Chocolate Baklava', price: 50, weightLb: 2, image: 'images/shop-birdnest-baklava.webp', alt: "Bird's nest baklava with nuts in a kataifi nest", desc: 'Layers of flaky pastry, nuts, and rich chocolate filling, with chopped pistachios.' },
    { id: 'gift-box', name: 'Dessert Gift Box', price: 40, weightLb: 1.5, image: 'images/gallery-gift-box.webp', alt: 'Box of assorted sweets', desc: 'A boxed assortment of sweets, packed for gifting. Contents may vary.' }
  ];
  var PACKING_LB = 0.5;
  var FREE_SHIP = 150;
  var FUEL = 0.3425;
  var RESIDENTIAL = 7;
  // 2026 UPS 2nd Day Air daily rates (zones 2–8), USD, before surcharges.
  var BASE = {
    1: [27.13, 28.38, 29.42, 35.76, 42.88, 45.75, 46.67],
    2: [27.97, 29.61, 30.56, 38.53, 48.27, 53.54, 56.32],
    5: [30.16, 32.60, 38.08, 54.97, 71.45, 78.63, 83.33],
    10: [35.54, 44.22, 55.06, 80.67, 112.65, 124.80, 128.87],
    20: [56.20, 66.11, 84.70, 130.63, 192.92, 210.76, 217.37]
  };
  var STATE_ZONE = {
    MI: 2,
    OH: 3, IN: 3, WI: 3, IL: 3, KY: 3,
    PA: 4, WV: 4, IA: 4, MN: 4, MO: 4, TN: 4, VA: 4, MD: 4, DE: 4, NJ: 4, DC: 4,
    NY: 5, NC: 5, SC: 5, GA: 5, AL: 5, MS: 5, AR: 5, KS: 5, NE: 5, SD: 5, ND: 5, OK: 5, CT: 5, MA: 5, RI: 5, VT: 5, NH: 5, ME: 5,
    FL: 6, LA: 6, TX: 6, CO: 6, WY: 6, MT: 6,
    NM: 7, AZ: 7, UT: 7, ID: 7, NV: 7,
    CA: 8, OR: 8, WA: 8
  };
  // First-3 ZIP prefixes → state (contiguous + blocked areas).
  var PREFIX = [
    [6, 9, 'PR'], [8, 8, 'VI'],
    [10, 27, 'MA'], [28, 29, 'RI'], [30, 38, 'NH'], [39, 49, 'ME'],
    [50, 59, 'VT'], [60, 69, 'CT'], [70, 89, 'NJ'],
    [100, 149, 'NY'], [150, 196, 'PA'],
    [197, 199, 'DE'], [200, 205, 'DC'], [206, 219, 'MD'], [220, 246, 'VA'], [247, 268, 'WV'],
    [270, 289, 'NC'], [290, 299, 'SC'],
    [300, 319, 'GA'], [320, 339, 'FL'], [340, 340, 'AA'], [341, 349, 'FL'],
    [350, 369, 'AL'], [370, 385, 'TN'], [386, 397, 'MS'],
    [398, 399, 'GA'], [400, 427, 'KY'], [430, 459, 'OH'],
    [460, 479, 'IN'], [480, 499, 'MI'], [500, 528, 'IA'],
    [530, 549, 'WI'], [550, 567, 'MN'], [570, 577, 'SD'], [580, 588, 'ND'],
    [590, 599, 'MT'], [600, 629, 'IL'], [630, 658, 'MO'],
    [660, 679, 'KS'], [680, 693, 'NE'], [700, 714, 'LA'], [716, 729, 'AR'],
    [730, 749, 'OK'], [750, 799, 'TX'], [800, 816, 'CO'],
    [820, 831, 'WY'], [832, 838, 'ID'], [840, 847, 'UT'],
    [850, 865, 'AZ'], [870, 884, 'NM'], [889, 898, 'NV'],
    [900, 961, 'CA'], [962, 966, 'AP'], [967, 968, 'HI'], [969, 969, 'GU'],
    [970, 979, 'OR'], [980, 994, 'WA'], [995, 999, 'AK']
  ];

  var cart = loadCart();
  var zipInput = document.getElementById('ship-zip');
  var shipStatus = document.getElementById('ship-status');
  (function applyDemoParams(){
    var q=new URLSearchParams(location.search);
    var add=q.get('add');
    if(add){
      cart={};
      add.split(',').forEach(function(part){
        var bits=part.split(':');
        var id=bits[0];
        var qty=Math.max(1, parseInt(bits[1],10)||1);
        if(product(id)) cart[id]=qty;
      });
      saveCart();
    }
    var z=q.get('zip');
    if(z) zipInput.value=z;
  })();

  function money(n) { return '$' + n.toFixed(2); }
  function loadCart() {
    try { return JSON.parse(localStorage.getItem('ph-cart') || '{}'); } catch (e) { return {}; }
  }
  function saveCart() { localStorage.setItem('ph-cart', JSON.stringify(cart)); }
  function product(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function lines() {
    return Object.keys(cart).map(function (id) {
      var p = product(id); var q = cart[id];
      return p && q > 0 ? { p: p, q: q } : null;
    }).filter(Boolean);
  }
  function subtotal() {
    return lines().reduce(function (s, l) { return s + l.p.price * l.q; }, 0);
  }
  function billableLb() {
    var w = lines().reduce(function (s, l) { return s + l.p.weightLb * l.q; }, 0);
    if (w <= 0) return 0;
    return Math.max(1, Math.ceil(w + PACKING_LB));
  }
  function prefixState(zip3) {
    for (var i = 0; i < PREFIX.length; i++) {
      if (zip3 >= PREFIX[i][0] && zip3 <= PREFIX[i][1]) return PREFIX[i][2];
    }
    return null;
  }
  function blockedReason(state) {
    if (state === 'AK') return 'We only ship to the lower 48 states, so we cannot ship to Alaska.';
    if (state === 'HI') return 'We only ship to the lower 48 states, so we cannot ship to Hawaii.';
    if (state === 'PR') return 'We only ship to the lower 48 states, so we cannot ship to Puerto Rico.';
    if (state === 'VI' || state === 'GU' || state === 'AS' || state === 'MP') return 'We only ship to the lower 48 states, so we cannot ship to U.S. territories.';
    if (state === 'AA' || state === 'AE' || state === 'AP') return 'We only ship to the lower 48 states, so we cannot ship to military or embassy ZIP codes.';
    return null;
  }
  function baseRate(weight, zone) {
    var keys = Object.keys(BASE).map(Number).sort(function (a, b) { return a - b; });
    var zi = zone - 2;
    if (weight <= keys[0]) return BASE[keys[0]][zi];
    if (weight >= keys[keys.length - 1]) {
      var last = keys[keys.length - 1];
      return BASE[last][zi] * (weight / last);
    }
    for (var i = 0; i < keys.length - 1; i++) {
      var a = keys[i], b = keys[i + 1];
      if (weight >= a && weight <= b) {
        var t = (weight - a) / (b - a);
        return BASE[a][zi] + t * (BASE[b][zi] - BASE[a][zi]);
      }
    }
    return BASE[keys[0]][zi];
  }
  function estimate(zip) {
    var digits = String(zip || '').replace(/\D/g, '');
    if (digits.length > 0 && digits.length < 5) return { error: 'Enter a 5-digit U.S. ZIP code.' };
    if (digits.length < 5) return { error: null, pending: true };
    if (digits.length > 5) digits = digits.slice(0, 5);
    var zip3 = parseInt(digits.slice(0, 3), 10);
    var state = prefixState(zip3);
    if (!state) return { error: 'We could not recognize that ZIP code. Please check it and try again.' };
    var blocked = blockedReason(state);
    if (blocked) return { error: blocked, state: state, zip: digits };
    var zone = STATE_ZONE[state];
    if (!zone) return { error: 'We could not estimate a zone for that ZIP yet. Please call (248) 313-9914.' };
    var sub = subtotal();
    if (sub <= 0) return { error: 'Add an item to your cart to see a shipping estimate.', state: state, zip: digits, zone: zone };
    var weight = billableLb();
    if (sub >= FREE_SHIP) {
      return { zip: digits, state: state, zone: zone, weight: weight, free: true, amount: 0, sub: sub };
    }
    var raw = baseRate(weight, zone);
    var amount = Math.round((raw * (1 + FUEL) + RESIDENTIAL) * 100) / 100;
    return { zip: digits, state: state, zone: zone, weight: weight, free: false, amount: amount, base: raw, sub: sub };
  }

  function renderProducts() {
    var grid = document.getElementById('product-grid');
    grid.innerHTML = PRODUCTS.map(function (p) {
      return '<article class="product">' +
        '<img src="' + p.image + '" alt="' + p.alt + '" width="900" height="600">' +
        '<div class="product-body"><h3>' + p.name + '</h3>' +
        '<p class="md">' + p.desc + '</p>' +
        '<div class="price-row"><span class="price">' + money(p.price) + '</span><span class="placeholder-tag">Placeholder price</span></div>' +
        '<p class="weight-note">Estimated packed weight: ' + p.weightLb.toFixed(1) + ' lb (placeholder)</p>' +
        '<div class="qty-row"><label>Qty <input type="number" min="1" max="20" value="1" data-qty="' + p.id + '"></label>' +
        '<button class="btn" type="button" data-add="' + p.id + '">Add to cart</button></div>' +
        '</div></article>';
    }).join('');
    grid.onclick = function (e) {
      var btn = e.target.closest('[data-add]');
      if (!btn) return;
      var id = btn.getAttribute('data-add');
      var input = grid.querySelector('[data-qty="' + id + '"]');
      var q = Math.max(1, parseInt(input && input.value, 10) || 1);
      cart[id] = (cart[id] || 0) + q;
      saveCart();
      renderCart();
    };
  }

  function renderCart() {
    var box = document.getElementById('cart-items');
    var items = lines();
    var count = items.reduce(function (s, l) { return s + l.q; }, 0);
    document.getElementById('cart-count').textContent = count;
    if (!items.length) {
      box.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    } else {
      box.innerHTML = items.map(function (l) {
        return '<div class="cart-line"><div><strong>' + l.p.name + '</strong>' +
          '<div class="meta">' + l.q + ' × ' + money(l.p.price) + ' · ' + (l.p.weightLb * l.q).toFixed(1) + ' lb est.</div></div>' +
          '<div>' + money(l.p.price * l.q) + '<br><button type="button" data-remove="' + l.p.id + '">Remove</button></div></div>';
      }).join('');
    }
    box.onclick = function (e) {
      var btn = e.target.closest('[data-remove]');
      if (!btn) return;
      delete cart[btn.getAttribute('data-remove')];
      saveCart();
      renderCart();
    };
    renderShip();
  }

  function renderShip() {
    var result = estimate(zipInput.value);
    var totals = document.getElementById('totals');
    var sub = subtotal();
    if (sub > 0) {
      totals.hidden = false;
      document.getElementById('tot-sub').textContent = money(sub);
    } else {
      totals.hidden = true;
    }
    shipStatus.className = 'ship-status';
    shipStatus.textContent = '';
    if (result.pending) {
      document.getElementById('tot-ship').textContent = 'Enter ZIP';
      document.getElementById('tot-all').textContent = money(sub) + '+';
      return;
    }
    if (result.error) {
      if (zipInput.value.replace(/\D/g, '').length >= 5 || (sub > 0 && zipInput.value)) {
        shipStatus.classList.add('err');
        shipStatus.textContent = result.error;
      }
      document.getElementById('tot-ship').textContent = '—';
      document.getElementById('tot-all').textContent = sub > 0 ? money(sub) + '+' : '—';
      return;
    }
    shipStatus.classList.add('ok');
    if (result.free) {
      shipStatus.textContent = 'Free 2-day shipping (order is over $150). Estimated zone ' + result.zone + ' from 48322 to ' + result.zip + ' (' + result.state + '), ' + result.weight + ' lb billable including packing.';
      document.getElementById('tot-ship').textContent = 'Free';
    } else {
      shipStatus.textContent = 'Estimated 2-day shipping to ' + result.zip + ' (' + result.state + ', zone ' + result.zone + '): ' + money(result.amount) + ' for ' + result.weight + ' lb billable (includes 0.5 lb packing). Ships Mon–Wed only.';
      document.getElementById('tot-ship').textContent = money(result.amount);
    }
    document.getElementById('tot-all').textContent = money(sub + result.amount);
  }

  zipInput.addEventListener('input', renderShip);
  renderProducts();
  renderCart();
})();
