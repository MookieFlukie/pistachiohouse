(function () {
  document.getElementById('y').textContent = new Date().getFullYear();
  document.querySelectorAll('nav a').forEach(function (a) {
    a.onclick = function () { document.body.classList.remove('open'); };
  });

  var PRODUCTS = [
    { id: 'assorted-baklava', name: 'Assorted Baklava with Pistachio', price: 40, weightLb: 2, boxSize: 'Placeholder — Joe still needs to provide dimensions', image: 'images/shop-assorted-baklava.webp', imagePos: '50% 8%', alt: 'Assorted baklava and pastries in a foil tray, including pistachio nests, baklava squares, and finger rolls', desc: 'Layers of flaky pastry, filled with chopped nuts, with at least one line of pistachio.' },
    { id: 'pistachio-baklava', name: 'Pistachio Baklava', price: 42, weightLb: 2, boxSize: 'Placeholder — Joe still needs to provide dimensions', image: 'images/shop-pistachio-baklava.webp', imagePos: '50% 30%', alt: 'Pistachio baklava squares in a foil pan, topped with crushed pistachios', desc: 'Layers of flaky pastry filled with crushed pistachios and sweet syrup, cut into squares.' },
    { id: 'dubai-baklava', name: 'Dubai Chocolate Baklava', price: 50, weightLb: 2, boxSize: 'Placeholder — Joe still needs to provide dimensions', image: 'images/shop-birds-nest-baklava.webp', alt: "Close-up of pistachio bird's nest baklava with flaky phyllo folded around pistachios", desc: 'Layers of flaky pastry, nuts, and rich chocolate filling, with chopped pistachios.' },
    { id: 'gift-box', name: 'Dessert Gift Box', price: 40, weightLb: 1.5, boxSize: 'Placeholder — Joe still needs to provide dimensions', image: 'images/shop-gift-box.webp', imagePos: '50% 12%', alt: 'Pistachio House boxed baklava assortment in a labeled foil tray', desc: 'A boxed assortment of sweets, packed for gifting. Contents and price are placeholders — Joe still needs to provide both.' }
  ];
  var PACKING_LB = 0.5; // placeholder packing allowance; no cold packs
  var FREE_SHIP = 150;
  var FREE_ZONE_MAX = 5; // UPS zones 2–5 can ship free over $150; zones 6–8 always pay
  var FUEL = 0.3425;
  var RESIDENTIAL = 7;
  var MI_TAX_RATE = 0.06;
  // Bakery items sold without eating utensils are generally exempt from Michigan sales tax (RAB 2026-2).
  var BAKERY_ITEMS_TAXABLE_IN_MI = false;
  // 2026 UPS 2nd Day Air daily rates (zones 2–8), USD, before surcharges.
  var BASE = {
    1: [27.13, 28.38, 29.42, 35.76, 42.88, 45.75, 46.67],
    2: [27.97, 29.61, 30.56, 38.53, 48.27, 53.54, 56.32],
    5: [30.16, 32.60, 38.08, 54.97, 71.45, 78.63, 83.33],
    10: [35.54, 44.22, 55.06, 80.67, 112.65, 124.80, 128.87],
    20: [56.20, 66.11, 84.70, 130.63, 192.92, 210.76, 217.37]
  };
  // USPS Priority Mail Express retail, Notice 123 effective Oct 4, 2026 (zones 2–8, 1–30 lb).
  var PME = {
    1: {2:37.75, 3:39.70, 4:44.85, 5:53.85, 6:58.10, 7:61.60, 8:65.15},
    2: {2:38.95, 3:42.80, 4:50.50, 5:62.20, 6:67.45, 7:71.30, 8:74.80},
    3: {2:40.10, 3:45.85, 4:56.05, 5:70.65, 6:77.00, 7:81.15, 8:84.50},
    4: {2:42.30, 3:50.00, 4:62.70, 5:83.00, 6:90.30, 7:94.80, 8:98.10},
    5: {2:43.50, 3:53.00, 4:68.30, 5:91.30, 6:99.70, 7:104.65, 8:107.80},
    6: {2:47.65, 3:58.00, 4:75.50, 5:99.65, 6:108.30, 7:113.90, 8:117.40},
    7: {2:51.70, 3:63.00, 4:82.75, 5:108.00, 6:116.95, 7:123.20, 8:126.90},
    8: {2:55.85, 3:67.95, 4:90.00, 5:116.25, 6:125.55, 7:132.50, 8:136.50},
    9: {2:59.90, 3:72.85, 4:97.15, 5:124.60, 6:134.10, 7:141.85, 8:146.00},
    10: {2:64.00, 3:77.85, 4:104.40, 5:132.95, 6:142.70, 7:151.15, 8:155.55},
    11: {2:70.05, 3:86.05, 4:112.75, 5:143.95, 6:153.50, 7:162.15, 8:166.90},
    12: {2:73.50, 3:91.65, 4:118.45, 5:149.55, 6:158.85, 7:167.75, 8:172.85},
    13: {2:77.05, 3:97.40, 4:124.10, 5:155.20, 6:164.25, 7:173.40, 8:178.70},
    14: {2:80.45, 3:103.00, 4:129.90, 5:160.80, 6:169.55, 7:179.00, 8:184.70},
    15: {2:83.90, 3:108.60, 4:135.60, 5:166.45, 6:174.95, 7:184.65, 8:190.60},
    16: {2:87.35, 3:114.25, 4:141.35, 5:172.15, 6:180.30, 7:190.35, 8:196.50},
    17: {2:90.80, 3:119.85, 4:147.05, 5:177.75, 6:185.70, 7:195.95, 8:202.50},
    18: {2:94.30, 3:125.50, 4:152.75, 5:183.35, 6:191.05, 7:201.55, 8:208.40},
    19: {2:97.70, 3:131.15, 4:158.50, 5:189.00, 6:196.40, 7:207.25, 8:214.35},
    20: {2:101.15, 3:136.80, 4:164.25, 5:194.55, 6:201.75, 7:212.85, 8:220.25},
    21: {2:105.15, 3:143.05, 4:170.95, 5:201.95, 6:209.20, 7:220.65, 8:228.35},
    22: {2:109.10, 3:149.40, 4:177.60, 5:209.40, 6:216.70, 7:228.35, 8:236.35},
    23: {2:113.10, 3:155.70, 4:184.30, 5:216.80, 6:224.20, 7:236.05, 8:244.45},
    24: {2:117.20, 3:162.05, 4:190.90, 5:224.25, 6:231.70, 7:243.85, 8:252.50},
    25: {2:121.20, 3:168.30, 4:197.55, 5:231.65, 6:239.15, 7:251.55, 8:260.60},
    26: {2:132.80, 3:182.30, 4:211.90, 5:248.20, 6:255.70, 7:268.40, 8:277.70},
    27: {2:136.80, 3:188.60, 4:218.55, 5:255.60, 6:263.15, 7:276.10, 8:285.80},
    28: {2:140.80, 3:194.95, 4:225.30, 5:262.95, 6:270.60, 7:283.90, 8:293.75},
    29: {2:144.85, 3:201.20, 4:231.90, 5:270.35, 6:278.15, 7:291.60, 8:301.90},
    30: {2:148.80, 3:207.60, 4:238.60, 5:277.80, 6:285.60, 7:299.35, 8:309.90}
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
  function upsAmount(weight, zone) {
    var raw = baseRate(weight, zone);
    return Math.round((raw * (1 + FUEL) + RESIDENTIAL) * 100) / 100;
  }
  function uspsAmount(weight, zone) {
    var w = Math.max(1, Math.ceil(weight));
    var keys = Object.keys(PME).map(Number).sort(function (a, b) { return a - b; });
    var row = PME[w] || PME[keys[keys.length - 1]];
    var rate = row[zone];
    if (rate == null) return null;
    return Math.round(rate * 100) / 100;
  }
  function cheaperQuote(weight, zone) {
    var ups = upsAmount(weight, zone);
    var usps = uspsAmount(weight, zone);
    if (usps == null || ups <= usps) {
      return { service: 'UPS 2nd Day Air', amount: ups, ups: ups, usps: usps };
    }
    return { service: 'USPS Priority Mail Express', amount: usps, ups: ups, usps: usps };
  }
  function salesTax(sub, state) {
    if (!state) return { amount: 0, note: 'Sales tax depends on the destination ZIP.' };
    if (state !== 'MI') {
      return { amount: 0, note: 'No Michigan sales tax — this shipment is received outside Michigan. Destination-state use tax is not collected in this preview.' };
    }
    if (!BAKERY_ITEMS_TAXABLE_IN_MI) {
      return { amount: 0, note: 'No Michigan sales tax on these bakery items when sold without eating utensils (RAB 2026-2). The 6% rate would apply only to taxable goods received in Michigan.' };
    }
    var amount = Math.round(sub * MI_TAX_RATE * 100) / 100;
    return { amount: amount, note: 'Michigan 6% sales tax on goods received in Michigan.' };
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
    var tax = salesTax(sub, state);
    if (sub <= 0) return { error: 'Add an item to your cart to see a shipping estimate.', state: state, zip: digits, zone: zone, tax: tax };
    var weight = billableLb();
    var quote = cheaperQuote(weight, zone);
    var free = sub >= FREE_SHIP && zone <= FREE_ZONE_MAX;
    return {
      zip: digits, state: state, zone: zone, weight: weight, sub: sub,
      free: free, tax: tax, service: quote.service, amount: free ? 0 : quote.amount,
      ups: quote.ups, usps: quote.usps, quoted: quote.amount
    };
  }


  function renderProducts() {
    var grid = document.getElementById('product-grid');
    grid.innerHTML = PRODUCTS.map(function (p) {
      return '<article class="product">' +
        '<img src="' + p.image + '" alt="' + p.alt + '" width="900" height="600" style="object-position:' + (p.imagePos || 'center') + '">' +
        '<div class="product-body"><h3>' + p.name + '</h3>' +
        '<p class="md">' + p.desc + '</p>' +
        '<div class="price-row"><span class="price">' + money(p.price) + '</span><span class="placeholder-tag">Placeholder price</span></div>' +
        '<p class="weight-note">Estimated packed weight: ' + p.weightLb.toFixed(1) + ' lb (placeholder — Joe still needs to provide this)</p>' +
        '<p class="box-note">Box size: ' + p.boxSize + '</p>' +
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

  function otherServiceLabel(service) {
    return service === 'UPS 2nd Day Air' ? 'USPS Priority Mail Express' : 'UPS 2nd Day Air';
  }
  function otherServiceAmount(result) {
    return result.service === 'UPS 2nd Day Air' ? result.usps : result.ups;
  }
  function quoteSentence(result) {
    var other = otherServiceLabel(result.service);
    var otherAmt = otherServiceAmount(result);
    var cmp = otherAmt != null ? ' (cheaper than ' + other + ' at ' + money(otherAmt) + ')' : '';
    return money(result.quoted) + ' via ' + result.service + cmp;
  }
  function renderShip() {
    var result = estimate(zipInput.value);
    var totals = document.getElementById('totals');
    var sub = subtotal();
    var taxNote = document.getElementById('tax-note');
    if (sub > 0) {
      totals.hidden = false;
      document.getElementById('tot-sub').textContent = money(sub);
    } else {
      totals.hidden = true;
    }
    shipStatus.className = 'ship-status';
    shipStatus.textContent = '';
    taxNote.textContent = '';
    if (result.pending) {
      document.getElementById('tot-ship').textContent = 'Enter ZIP';
      document.getElementById('tot-tax').textContent = 'Enter ZIP';
      document.getElementById('tot-all').textContent = money(sub) + '+';
      return;
    }
    if (result.error) {
      if (zipInput.value.replace(/\D/g, '').length >= 5 || (sub > 0 && zipInput.value)) {
        shipStatus.classList.add('err');
        shipStatus.textContent = result.error;
      }
      document.getElementById('tot-ship').textContent = '—';
      document.getElementById('tot-tax').textContent = '—';
      document.getElementById('tot-all').textContent = sub > 0 ? money(sub) + '+' : '—';
      return;
    }
    var taxAmt = result.tax ? result.tax.amount : 0;
    document.getElementById('tot-tax').textContent = money(taxAmt);
    taxNote.textContent = result.tax ? result.tax.note : '';
    shipStatus.classList.add('ok');
    var pack = result.weight + ' lb billable (includes 0.5 lb packing; no cold packs). Ships Mon–Wed only.';
    if (result.free) {
      shipStatus.textContent = 'Free 2-day shipping via ' + result.service + ' (order is over $150 and the destination is UPS zone ' + result.zone + ', within the free-shipping area of zones 2–5). Zones 6–8, including the West Coast, still pay shipping. Estimated zone ' + result.zone + ' from 48322 to ' + result.zip + ' (' + result.state + '), ' + pack;
      document.getElementById('tot-ship').textContent = 'Free';
    } else {
      var far = result.sub >= FREE_SHIP && result.zone > FREE_ZONE_MAX
        ? 'Shipping is not free to zone ' + result.zone + ' (' + result.state + '). Free shipping over $150 applies only to UPS zones 2–5. '
        : '';
      shipStatus.textContent = far + 'Estimated 2-day shipping to ' + result.zip + ' (' + result.state + ', zone ' + result.zone + '): ' + quoteSentence(result) + ' for ' + pack;
      document.getElementById('tot-ship').textContent = money(result.amount);
    }
    document.getElementById('tot-all').textContent = money(sub + result.amount + taxAmt);
  }

  zipInput.addEventListener('input', renderShip);
  renderProducts();
  renderCart();
})();
