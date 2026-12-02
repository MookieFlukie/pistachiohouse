(function () {
  document.getElementById('y').textContent = new Date().getFullYear();
  document.querySelectorAll('nav a').forEach(function (a) {
    a.onclick = function () { document.body.classList.remove('open'); };
  });

  var PRODUCTS = [
    { id: 'assorted-baklava', name: 'Assorted Baklava with Pistachio', image: 'images/shop-assorted-baklava.webp', imagePos: 'center', alt: 'Assorted baklava in a foil tray, including pistachio nests, baklava squares, finger rolls and other pastries', desc: 'Layers of flaky pastry, filled with chopped nuts, with at least one line of pistachio.', prices: { small: 39, large: 60 } },
    { id: 'pistachio-baklava', name: 'Pistachio Baklava', image: 'images/shop-pistachio-baklava.webp', imagePos: 'center', alt: 'Pistachio baklava squares in a foil tray, topped with crushed pistachios', desc: 'Layers of flaky pastry filled with crushed pistachios and sweet syrup, cut into squares.', prices: { small: 42, large: 59 } },
    { id: 'busma-pistachio', name: 'Busma Pistachio', image: 'images/shop-busma-pistachio.webp', imagePos: 'center', alt: 'Tray of busma pistachio squares with shredded kataifi pastry and crushed pistachios', desc: 'Shredded kataifi pastry layered with crushed pistachios and sweet syrup, cut into squares.', prices: { small: 42, large: 59 } },
    { id: 'birds-nest-pistachio', name: "Bird's Nest Pistachio", image: 'images/shop-birds-nest-pistachio.webp', imagePos: 'center', alt: "Tray of bird's nest baklava, with flaky phyllo folded around pistachios", desc: 'Flaky phyllo folded into nests and filled with pistachios.', prices: { small: 42, large: 59 } },
    { id: 'lady-fingers-cashew', name: 'Lady Fingers Cashew', image: 'images/shop-lady-fingers-cashew.webp', imagePos: 'center', alt: 'Tray of cashew lady finger baklava rolls in a metal pan', desc: 'Rolled baklava fingers filled with cashews and sweet syrup.', prices: { small: 35, large: 55 } },
    { id: 'mini-rose-cashew', name: 'Mini Rose Cashew', image: 'images/shop-mini-rose-cashew.webp', imagePos: 'center', alt: 'Tray of mini rose-shaped cashew baklava in a metal pan', desc: 'Bite-size rose-shaped baklava filled with cashews and sweet syrup.', prices: { small: 35, large: 55 } },
    { id: 'dubai-baklava', name: 'Dubai Chocolate Baklava', image: 'images/shop-birds-nest-baklava.webp', imagePos: 'center', alt: "Close-up of pistachio bird's nest baklava with flaky phyllo folded around pistachios", desc: 'Layers of flaky pastry, nuts, and rich chocolate filling, with chopped pistachios.', prices: { small: 39, large: 60 } }
  ];
  var SIZES = {
    small: { id: 'small', label: 'Medium', packedLb: 2, packedRange: '1–2 lb', L: 10, W: 14, H: 4 },
    large: { id: 'large', label: 'Large', packedLb: 4, packedRange: '3–4 lb', L: 14, W: 18, H: 4 }
  };
  // Packing, dim-weight and rates (see SHIPPING-PLAN.md). Box sizes, packed weights and carton packing were confirmed by Joe on Dec 1, 2026.
  // UPS 2nd Day Air: Pirate Ship's public rate calculator bills dimensional weight at L×W×H / 166
  // (checked Dec 1, 2026: a 10×14×4 in, 2 lb box priced the same as a 4 lb box). UPS's own daily-rate guide uses 139.
  var UPS_DIM_DIVISOR = 166;
  // USPS Priority Mail Express: dimensional weight L×W×H / 139, only over 1 cubic foot (USPS DMM / Pirate Ship).
  var USPS_DIM_DIVISOR = 139;
  var USPS_DIM_MIN_CUIN = 1728;
  var FREE_SHIP = 150;
  var FREE_ZONE_MAX = 5; // UPS zones 2–5 can ship free over $150; zones 6–8 always pay
  // Stock corrugated cartons (Uline model numbers), confirmed by Joe on Dec 1, 2026. Each layer is one 4 in tall box.
  // layout: how one layer is used: 'small' = one Small only; 'single' = one box of either size;
  // 'double' = one Large or two Smalls side by side; 'mixed' = one Large plus one Small, or two Smalls.
  var CARTONS = [
    { id: '14x10x8', model: 'S-4143', L: 14, W: 10, H: 8, layers: 2, layout: 'small' },
    { id: '18x14x8', model: 'S-4397', L: 18, W: 14, H: 8, layers: 2, layout: 'single' },
    { id: '20x14x8', model: 'S-4732', L: 20, W: 14, H: 8, layers: 2, layout: 'double' },
    { id: '18x14x12', model: 'S-4183', L: 18, W: 14, H: 12, layers: 3, layout: 'single' },
    { id: '20x14x12', model: 'S-4206', L: 20, W: 14, H: 12, layers: 3, layout: 'double' },
    { id: '24x18x12', model: 'S-4219', L: 24, W: 18, H: 12, layers: 3, layout: 'mixed' }
  ];
  var BOARD_LB_PER_SQIN = 0.00108; // 200-lb-test regular slotted carton: 24×18×12 ≈ 2.0 lb, 20×16×14 ≈ 1.8 lb (Uline)
  var PACK_FILL_LB = 0.5;          // tape, paper fill and label, per carton (confirmed by Joe, Dec 1, 2026)
  var PME_LONG_FEE_22 = 4.5, PME_LONG_FEE_30 = 21, PME_CUBE_FEE = 35, PME_CUBE_MIN_CUIN = 3456; // USPS nonstandard fees (Pirate Ship support, Jun 2026)
  // UPS 2nd Day Air from ZIP 48322, price per billable lb and zone 2–8, from Pirate Ship's public rate calculator
  // (no login), Dec 1, 2026. Includes fuel, residential and delivery-area surcharges. One sample ZIP per zone
  // (Detroit, Chicago, Chicago and New York, the higher of New York and Atlanta, Dallas, Phoenix, Los Angeles); other ZIPs may differ by a few dollars.
  var UPS_PS = {
    1: [13.98, 15.82, 15.82, 15.82, 13.87, 14.41, 14.53],
    2: [13.98, 15.82, 15.82, 15.82, 14.64, 15.34, 14.75],
    3: [14.36, 16.46, 16.46, 17.09, 19.30, 21.50, 22.61],
    4: [14.67, 17.31, 17.31, 19.56, 21.60, 23.80, 26.40],
    5: [14.98, 18.38, 18.38, 20.47, 22.50, 26.80, 29.94],
    6: [16.39, 20.48, 20.48, 25.96, 36.06, 37.72, 39.34],
    8: [17.75, 22.78, 22.78, 29.45, 41.77, 43.67, 45.59],
    10: [19.10, 25.08, 25.08, 32.91, 47.43, 49.62, 51.83],
    15: [22.47, 30.82, 30.82, 41.12, 61.57, 64.48, 67.42],
    20: [25.86, 36.56, 36.56, 49.02, 75.74, 79.34, 83.03],
    25: [29.25, 41.78, 41.78, 56.91, 89.88, 94.20, 98.62],
    30: [32.63, 47.01, 47.01, 64.81, 104.05, 109.06, 114.23],
    32: [33.98, 49.10, 49.10, 67.97, 109.70, 115.00, 120.46]
  };
  // USPS Priority Mail Express Commercial Pricing, final rates dated 9/14/2026 (usps.com s-pme-com.csv), zones 2–8.
  // Pirate Ship shows this exact table for 48322. PayPal Shipping advertises Commercial or better.
  var PME = {
    1: {2:33.53, 3:35.91, 4:40.45, 5:47.39, 6:51.12, 7:54.36, 8:58.14},
    2: {2:34.61, 3:38.45, 4:45.31, 5:54.41, 6:58.89, 7:62.51, 8:66.29},
    3: {2:35.64, 3:40.99, 4:50.17, 5:61.32, 6:66.67, 7:70.56, 8:74.39},
    4: {2:37.37, 3:44.33, 4:55.73, 5:71.49, 6:77.59, 7:81.91, 8:85.74},
    5: {2:38.50, 3:46.87, 4:60.64, 5:78.35, 6:85.37, 7:90.01, 8:93.90},
    6: {2:41.96, 3:51.35, 4:67.12, 5:85.64, 6:92.87, 7:98.06, 8:102.32},
    7: {2:45.41, 3:55.73, 4:73.60, 5:92.82, 6:100.38, 7:106.21, 8:110.85},
    8: {2:48.81, 3:60.15, 4:80.03, 5:100.11, 6:107.78, 7:114.31, 8:119.28},
    9: {2:52.32, 3:64.58, 4:86.51, 5:107.29, 6:115.34, 7:122.41, 8:127.76},
    10: {2:55.78, 3:69.01, 4:92.99, 5:114.53, 6:122.84, 7:130.51, 8:136.23},
    11: {2:61.87, 3:77.16, 4:101.24, 5:125.09, 6:133.25, 7:141.18, 8:147.23},
    12: {2:65.17, 3:82.45, 4:106.75, 5:130.71, 6:138.54, 7:146.85, 8:153.28},
    13: {2:68.35, 3:87.74, 4:112.26, 5:136.32, 6:143.99, 7:152.58, 8:159.38},
    14: {2:71.70, 3:93.09, 4:117.71, 5:141.94, 6:149.34, 7:158.25, 8:165.43},
    15: {2:74.94, 3:98.38, 4:123.27, 5:147.50, 6:154.79, 7:163.97, 8:171.48},
    16: {2:78.24, 3:103.72, 4:128.78, 5:153.17, 6:160.14, 7:169.64, 8:177.58},
    17: {2:81.53, 3:108.96, 4:134.23, 5:158.79, 6:165.59, 7:175.37, 8:183.68},
    18: {2:84.72, 3:114.31, 4:139.74, 5:164.40, 6:170.99, 7:181.14, 8:189.68},
    19: {2:88.06, 3:119.60, 4:145.25, 5:170.02, 6:176.39, 7:186.81, 8:195.72},
    20: {2:91.30, 3:124.95, 4:150.70, 5:175.64, 6:181.79, 7:192.54, 8:201.83},
    21: {2:95.03, 3:130.83, 4:156.81, 5:182.17, 6:188.33, 7:199.40, 8:209.12},
    22: {2:98.70, 3:136.66, 4:162.91, 5:188.76, 6:195.02, 7:206.31, 8:216.35},
    23: {2:102.43, 3:142.60, 4:168.96, 5:195.35, 6:201.66, 7:213.22, 8:223.64},
    24: {2:106.10, 3:148.49, 4:175.06, 5:201.88, 6:208.31, 7:220.13, 8:230.82},
    25: {2:109.83, 3:154.32, 4:181.16, 5:208.41, 6:214.95, 7:226.99, 8:238.11},
    26: {2:121.15, 3:167.86, 4:194.86, 5:222.70, 6:229.29, 7:241.66, 8:253.05},
    27: {2:124.87, 3:173.74, 4:200.91, 5:229.24, 6:235.93, 7:248.57, 8:260.34},
    28: {2:128.60, 3:179.63, 4:207.01, 5:235.88, 6:242.63, 7:255.43, 8:267.58},
    29: {2:132.33, 3:185.52, 4:213.11, 5:242.41, 6:249.16, 7:262.28, 8:274.87},
    30: {2:135.94, 3:191.46, 4:219.16, 5:248.95, 6:255.86, 7:269.20, 8:282.10},
    31: {2:139.67, 3:197.29, 4:225.21, 5:255.53, 6:262.45, 7:276.11, 8:289.39},
    32: {2:143.40, 3:203.17, 4:231.36, 5:262.07, 6:269.14, 7:283.02, 8:296.63},
    33: {2:147.12, 3:209.11, 4:237.41, 5:268.66, 6:275.78, 7:289.88, 8:303.92},
    34: {2:150.79, 3:214.95, 4:243.46, 5:275.19, 6:282.43, 7:296.79, 8:311.15},
    35: {2:154.47, 3:220.83, 4:249.61, 5:281.78, 6:289.01, 7:303.76, 8:318.44},
    36: {2:158.25, 3:226.34, 4:256.04, 5:288.80, 6:296.52, 7:311.37, 8:326.44},
    37: {2:161.54, 3:231.63, 4:262.20, 5:295.55, 6:303.92, 7:319.04, 8:334.54},
    38: {2:165.16, 3:237.19, 4:268.57, 5:302.62, 6:310.88, 7:326.44, 8:342.37},
    39: {2:168.88, 3:242.65, 4:274.99, 5:309.43, 6:317.69, 7:333.56, 8:350.52},
    40: {2:172.34, 3:247.83, 4:281.42, 5:316.50, 6:325.09, 7:341.12, 8:358.51}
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

  var CART_KEY = 'ph-cart-v2';
  var cart = loadCart();
  var zipInput = document.getElementById('ship-zip');
  var shipStatus = document.getElementById('ship-status');
  var packDetailEl = document.getElementById('pack-detail');
  (function applyDemoParams(){
    var q=new URLSearchParams(location.search);
    var add=q.get('add');
    if(add){
      cart={};
      add.split(',').forEach(function(part){
        var bits=part.split(':');
        var id=bits[0];
        var size='small';
        var qty=1;
        if(bits[1] === 'small' || bits[1] === 'medium' || bits[1] === 'large'){
          size=bits[1] === 'medium' ? 'small' : bits[1];
          qty=Math.max(1, parseInt(bits[2],10)||1);
        } else {
          qty=Math.max(1, parseInt(bits[1],10)||1);
          if(bits[2] === 'small' || bits[2] === 'medium' || bits[2] === 'large') size=bits[2] === 'medium' ? 'small' : bits[2];
        }
        if(product(id) && SIZES[size]) {
          var key=cartKey(id, size);
          cart[key]=(cart[key]||0)+qty;
        }
      });
      saveCart();
    }
    var z=q.get('zip');
    if(z) zipInput.value=z;
  })();

  function money(n) { return '$' + n.toFixed(2); }
  function cartKey(id, size) { return id + ':' + size; }
  function parseKey(key) {
    var i = key.lastIndexOf(':');
    return { id: key.slice(0, i), size: key.slice(i + 1) };
  }
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (e) { return {}; }
  }
  function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  function product(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function sizeOf(sizeId) { return SIZES[sizeId] || null; }
  function priceOf(p, size) {
    if (p && p.prices && p.prices[size.id] != null) return p.prices[size.id];
    return size.id === 'large' ? 60 : 39;
  }
  function track(name, params) {
    try { if (typeof window.phTrack === 'function') window.phTrack(name, params); } catch (e) {}
  }
  function gaItem(l) {
    return {
      item_id: l.p.id,
      item_name: l.p.name,
      item_variant: l.size.label,
      price: l.price,
      quantity: l.q
    };
  }
  function gaItems(list) { return (list || lines()).map(gaItem); }
  function cubeIn(size) { return size.L * size.W * size.H; }
  function lines() {
    return Object.keys(cart).map(function (key) {
      var parts = parseKey(key);
      var p = product(parts.id);
      var size = sizeOf(parts.size);
      var q = cart[key];
      return p && size && q > 0 ? { key: key, p: p, size: size, q: q, price: priceOf(p, size) } : null;
    }).filter(Boolean);
  }
  function subtotal() {
    return lines().reduce(function (s, l) { return s + l.price * l.q; }, 0);
  }
  function round1(n) { return Math.round(n * 10) / 10; }
  function round2(n) { return Math.round(n * 100) / 100; }
  // Layers needed (each 4 in tall) to stack nL Large and nS Small in a carton, or Infinity if they cannot fit.
  function layersNeeded(c, nL, nS) {
    if (c.layout === 'small') return nL > 0 ? Infinity : nS;
    if (c.layout === 'single') return nL + nS;
    if (c.layout === 'double') return nL + Math.ceil(nS / 2);
    return nL + Math.ceil(Math.max(nS - nL, 0) / 2);
  }
  function cartonFits(c, nL, nS) { return layersNeeded(c, nL, nS) <= c.layers; }
  function makePackage(c, nL, nS) {
    var items = nL * SIZES.large.packedLb + nS * SIZES.small.packedLb;
    var surface = 2 * (c.L * c.W + c.L * c.H + c.W * c.H);
    return {
      kind: 'carton', carton: c, nL: nL, nS: nS, L: c.L, W: c.W, H: c.H,
      actualLb: round1(items + surface * BOARD_LB_PER_SQIN + PACK_FILL_LB)
    };
  }
  function ownBox(size) {
    return {
      kind: 'box', carton: null, nL: size.id === 'large' ? 1 : 0, nS: size.id === 'small' ? 1 : 0,
      L: size.L, W: size.W, H: size.H, actualLb: size.packedLb
    };
  }
  // Pack the cart: a lone item ships in its own box; two or more go in the smallest stock carton that holds them all;
  // anything past the biggest carton is split into more cartons.
  function packCart() {
    var nL = 0, nS = 0;
    lines().forEach(function (l) {
      if (l.size.id === 'large') nL += l.q; else nS += l.q;
    });
    var out = [];
    var guard = 0;
    while (nL + nS > 0 && guard++ < 200) {
      if (nL + nS === 1) { out.push(ownBox(nL ? SIZES.large : SIZES.small)); break; }
      var fit = null;
      for (var i = 0; i < CARTONS.length; i++) {
        if (cartonFits(CARTONS[i], nL, nS)) { fit = CARTONS[i]; break; }
      }
      if (fit) { out.push(makePackage(fit, nL, nS)); break; }
      // Nothing holds the whole remainder: fill the carton that carries the most items per UPS billable lb,
      // then repeat with what is left.
      var best = null;
      for (var ci = 0; ci < CARTONS.length; ci++) {
        for (var a = 0; a <= nL; a++) {
          for (var b = 0; b <= nS; b++) {
            if (a + b < 2 || !cartonFits(CARTONS[ci], a, b)) continue;
            var cand = makePackage(CARTONS[ci], a, b);
            var score = (a + b) / upsBillableLb(cand);
            if (!best || score > best.score + 1e-9 ||
                (Math.abs(score - best.score) <= 1e-9 && (a + b > best.a + best.b || (a + b === best.a + best.b && a > best.a)))) {
              best = { score: score, a: a, b: b, pkg: cand };
            }
          }
        }
      }
      out.push(best.pkg);
      nL -= best.a; nS -= best.b;
    }
    return out;
  }
  function volume(p) { return p.L * p.W * p.H; }
  function upsDimLb(p) { return Math.ceil(volume(p) / UPS_DIM_DIVISOR); }
  function upsBillableLb(p) { return Math.max(Math.ceil(p.actualLb), upsDimLb(p)); }
  function uspsDimLb(p) { return volume(p) > USPS_DIM_MIN_CUIN ? Math.ceil(volume(p) / USPS_DIM_DIVISOR) : 0; }
  function uspsBillableLb(p) { return Math.max(Math.ceil(p.actualLb), uspsDimLb(p)); }
  function pkgLabel(p) {
    if (p.kind === 'box') return p.nL ? 'Large' : 'Medium';
    var parts = [];
    if (p.nL) parts.push(p.nL + ' Large');
    if (p.nS) parts.push(p.nS + ' Medium');
    return parts.join(' + ');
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
  function upsAmount(weight, zone) {
    var keys = Object.keys(UPS_PS).map(Number).sort(function (x, y) { return x - y; });
    var zi = zone - 2;
    var lo = keys[0], hi = keys[keys.length - 1];
    var v;
    if (weight <= lo) v = UPS_PS[lo][zi];
    else if (weight >= hi) {
      var prev = keys[keys.length - 2];
      var slope = (UPS_PS[hi][zi] - UPS_PS[prev][zi]) / (hi - prev);
      v = UPS_PS[hi][zi] + slope * (weight - hi);
    } else {
      for (var i = 0; i < keys.length - 1; i++) {
        var a = keys[i], b = keys[i + 1];
        if (weight >= a && weight <= b) { v = UPS_PS[a][zi] + ((weight - a) / (b - a)) * (UPS_PS[b][zi] - UPS_PS[a][zi]); break; }
      }
    }
    return round2(v);
  }
  function pmeFees(p) {
    var longest = Math.max(p.L, p.W, p.H);
    var fee = 0;
    if (longest > 30) fee += PME_LONG_FEE_30; else if (longest > 22) fee += PME_LONG_FEE_22;
    if (volume(p) > PME_CUBE_MIN_CUIN) fee += PME_CUBE_FEE;
    return fee;
  }
  function uspsAmount(weight, zone, p) {
    var w = Math.max(1, Math.ceil(weight));
    var keys = Object.keys(PME).map(Number).sort(function (x, y) { return x - y; });
    var row = PME[w] || PME[keys[keys.length - 1]];
    var rate = row[zone];
    if (rate == null) return null;
    return round2(rate + (p ? pmeFees(p) : 0));
  }
  function cheaperQuote(upsWeight, uspsWeight, zone, p) {
    var ups = upsAmount(upsWeight, zone);
    var usps = uspsAmount(uspsWeight, zone, p);
    if (usps == null || ups <= usps) {
      return { service: 'UPS 2nd Day Air', amount: ups, ups: ups, usps: usps, upsWeight: upsWeight, uspsWeight: uspsWeight };
    }
    return { service: 'USPS Priority Mail Express', amount: usps, ups: ups, usps: usps, upsWeight: upsWeight, uspsWeight: uspsWeight };
  }
  function quotePackage(p, zone) {
    return cheaperQuote(upsBillableLb(p), uspsBillableLb(p), zone, p);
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
    var pack = packCart();
    if (sub <= 0 || !pack.length) return { error: 'Add an item to your cart to see a shipping estimate.', state: state, zip: digits, zone: zone };
    var boxQuotes = pack.map(function (p) { return quotePackage(p, zone); });
    var amount = round2(boxQuotes.reduce(function (s, q) { return s + q.amount; }, 0));
    var upsTotal = round2(boxQuotes.reduce(function (s, q) { return s + q.ups; }, 0));
    var uspsTotal = round2(boxQuotes.reduce(function (s, q) { return s + q.usps; }, 0));
    var services = {};
    boxQuotes.forEach(function (q) { services[q.service] = (services[q.service] || 0) + 1; });
    var serviceNames = Object.keys(services);
    var service = serviceNames.length === 1 ? serviceNames[0] : serviceNames.map(function (n) { return services[n] + '× ' + n; }).join(', ');
    var free = sub >= FREE_SHIP && zone <= FREE_ZONE_MAX;
    return {
      zip: digits, state: state, zone: zone, sub: sub, boxes: pack, boxQuotes: boxQuotes,
      free: free, service: service, amount: free ? 0 : amount,
      ups: upsTotal, usps: uspsTotal, quoted: amount
    };
  }

  function sizeButtons(p) {
    return '<div class="size-picker" role="radiogroup" aria-label="Box size">' +
      Object.keys(SIZES).map(function (sid) {
        var s = SIZES[sid];
        var checked = sid === 'small' ? ' checked' : '';
        return '<label class="size-opt">' +
          '<input type="radio" name="size-' + p.id + '" value="' + sid + '" data-size="' + p.id + '"' + checked + '>' +
          '<span class="size-card"><strong>' + s.label + '</strong>' +
          '<span class="size-price">' + money(priceOf(p, s)) + '</span></span></label>';
      }).join('') +
      '</div>';
  }

  function renderProducts() {
    var grid = document.getElementById('product-grid');
    grid.innerHTML = PRODUCTS.map(function (p) {
      return '<article class="product">' +
        '<img src="' + p.image + '" alt="' + p.alt + '" width="900" height="600" style="object-position:' + (p.imagePos || 'center') + '">' +
        '<div class="product-body"><h3>' + p.name + '</h3>' +
        '<p class="md">' + p.desc + '</p>' +
        sizeButtons(p) +
        '<p class="weight-note" data-weight-note="' + p.id + '">Packed weight: about 1–2 lb (shipping quotes use 2 lb).</p>' +
        '<div class="qty-row"><label>Qty <input type="number" min="1" max="20" value="1" data-qty="' + p.id + '"></label>' +
        '<button class="btn" type="button" data-add="' + p.id + '">Add to cart</button></div>' +
        '</div></article>';
    }).join('');
    function updateWeightNote(id, sizeId) {
      var note = grid.querySelector('[data-weight-note="' + id + '"]');
      var s = sizeOf(sizeId);
      if (!note || !s) return;
      note.textContent = 'Packed weight: about ' + s.packedRange + ' (shipping quotes use ' + s.packedLb + ' lb).';
    }
    grid.addEventListener('change', function (e) {
      var input = e.target.closest('[data-size]');
      if (!input) return;
      var id = input.getAttribute('data-size');
      updateWeightNote(id, input.value);
      var p = product(id);
      var size = sizeOf(input.value);
      if (!p || !size) return;
      var item = { item_id: p.id, item_name: p.name, item_variant: size.label, price: priceOf(p, size), quantity: 1 };
      track('select_item', { item_list_id: 'shop', item_list_name: 'Shop', items: [item] });
      track('view_item', { currency: 'USD', value: priceOf(p, size), items: [item] });
    });
    grid.onclick = function (e) {
      var btn = e.target.closest('[data-add]');
      if (!btn) return;
      var id = btn.getAttribute('data-add');
      var qtyInput = grid.querySelector('[data-qty="' + id + '"]');
      var sizeInput = grid.querySelector('[data-size="' + id + '"]:checked');
      var q = Math.max(1, parseInt(qtyInput && qtyInput.value, 10) || 1);
      var size = (sizeInput && sizeInput.value) || 'small';
      var key = cartKey(id, size);
      cart[key] = (cart[key] || 0) + q;
      saveCart();
      renderCart();
      var p = product(id);
      var sz = sizeOf(size);
      if (p && sz) {
        var added = { p: p, size: sz, q: q, price: priceOf(p, sz) };
        track('add_to_cart', { currency: 'USD', value: Math.round(added.price * added.q * 100) / 100, items: [gaItem(added)] });
      }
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
          '<div class="meta">' + l.size.label + '<br>' +
          l.q + ' × ' + money(l.price) + ' · ' + l.size.packedLb + ' lb packed each</div></div>' +
          '<div>' + money(l.price * l.q) + '<br><button type="button" data-remove="' + l.key + '">Remove</button></div></div>';
      }).join('');
    }
    box.onclick = function (e) {
      var btn = e.target.closest('[data-remove]');
      if (!btn) return;
      var key = btn.getAttribute('data-remove');
      var removed = lines().filter(function (l) { return l.key === key; })[0];
      delete cart[key];
      saveCart();
      renderCart();
      if (removed) track('remove_from_cart', { currency: 'USD', value: Math.round(removed.price * removed.q * 100) / 100, items: [gaItem(removed)] });
    };
    renderShip();
  }

  function packSummary(result) {
    var counts = {};
    result.boxes.forEach(function (p) {
      var k = pkgLabel(p);
      counts[k] = (counts[k] || 0) + 1;
    });
    return Object.keys(counts).map(function (k) {
      return (counts[k] === 1 && /^\d/.test(k)) ? k : (counts[k] + ' × ' + k);
    }).join(' + ');
  }
  function packDetail(result) {
    return result.boxes.map(function (p, i) {
      var q = result.boxQuotes[i];
      return '<li>' + pkgLabel(p) + ' — about ' + p.actualLb + ' lb packed; UPS bills ' + q.upsWeight + ' lb, USPS ' + q.uspsWeight + ' lb → ' +
        money(q.amount) + ' via ' + q.service + '</li>';
    }).join('');
  }
  function quoteSentence(result) {
    var cmp = ' (UPS 2nd Day Air ' + money(result.ups) + ' vs USPS Priority Mail Express ' + money(result.usps) + ')';
    return money(result.quoted) + ' via ' + result.service + cmp;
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
    packDetailEl.innerHTML = '';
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
    var pack = packSummary(result) + '. A lone item ships in its own box and two or more ship together in one carton. No cold packs. Ships Mon–Wed only.';
    packDetailEl.innerHTML = packDetail(result);
    if (result.free) {
      shipStatus.textContent = 'Free 2-day shipping via ' + result.service + ' (order is over $150 and the destination is UPS zone ' + result.zone + ', within the free-shipping area of zones 2–5). Zones 6–8, including the West Coast, still pay shipping. Estimated zone ' + result.zone + ' from 48322 to ' + result.zip + ' (' + result.state + '). ' + pack;
      document.getElementById('tot-ship').textContent = 'Free';
    } else {
      var far = result.sub >= FREE_SHIP && result.zone > FREE_ZONE_MAX
        ? 'Shipping is not free to zone ' + result.zone + ' (' + result.state + '). Free shipping over $150 applies only to UPS zones 2–5. '
        : '';
      shipStatus.textContent = far + 'Estimated 2-day shipping to ' + result.zip + ' (' + result.state + ', zone ' + result.zone + '): ' + quoteSentence(result) + ' for ' + pack;
      document.getElementById('tot-ship').textContent = money(result.amount);
    }
    document.getElementById('tot-all').textContent = money(sub + result.amount);
    var shipSig = result.zip + '|' + result.amount + '|' + result.service + '|' + lines().map(function (l) { return l.key + ':' + l.q; }).join(',');
    if (shipSig !== lastShipSig) {
      lastShipSig = shipSig;
      track('add_shipping_info', {
        currency: 'USD',
        value: Math.round((result.sub + result.amount) * 100) / 100,
        shipping_tier: result.service,
        items: gaItems()
      });
    }
  }

  // ---- PayPal / Venmo checkout ---------------------------------------------------------------------
  // Client-side only: the page uses the public client ID in paypal-config.js. The PayPal secret is never used here.
  // Payments went live Dec 2, 2026 with Joe's OK. Set to false to turn the buttons back into a "checkout is paused" note.
  var PAYMENTS_ENABLED = true;
  var PAUSED_NOTE = 'Online checkout is paused right now. Please call (248) 313-9914 to order.';
  var lastOrderZip = null;
  var lastShipSig = null;
  function orderTotals() {
    var r = estimate(zipInput.value);
    if (r.error || r.pending || !r.boxes) return null;
    var sub = subtotal();
    var ship = r.amount;
    return { sub: sub, ship: ship, total: round2(sub + ship), est: r };
  }
  function money2(n) { return round2(n).toFixed(2); }
  function clip(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function setPayNote(msg, isErr) {
    var el = document.getElementById('pay-note');
    el.textContent = msg || '';
    el.className = 'pay-note' + (isErr ? ' err' : '');
  }
  function showPayFallback(why) {
    document.getElementById('paypal-placeholder').hidden = false;
    document.getElementById('paypal-buttons').hidden = true;
    setPayNote(PAUSED_NOTE + (why ? ' (' + why + ')' : ''), true);
  }
  // Items as PayPal shows them to the buyer and to Joe: name + size, quantity, unit price.
  function paypalItems() {
    return lines().map(function (l) {
      return {
        name: clip(l.p.name + ' – ' + l.size.label, 127),
        description: clip(l.size.label, 127),
        sku: l.p.id + ':' + l.size.id,
        category: 'PHYSICAL_GOODS',
        quantity: String(l.q),
        unit_amount: { currency_code: 'USD', value: money2(l.price) }
      };
    });
  }
  function orderDescription(t) {
    var items = lines().map(function (l) { return l.q + '× ' + l.p.name + ' ' + l.size.label; }).join(', ');
    return clip('Pistachio House shop order: ' + items + '. Ship to ZIP ' + t.est.zip + ' via ' + t.est.service + '.', 127);
  }
  function orderCustomId(t) {
    var items = lines().map(function (l) { return l.q + 'x' + l.p.id + ':' + l.size.id; }).join(',');
    return clip(items + ';zip=' + t.est.zip + ';z' + t.est.zone + ';' + (t.est.service.indexOf('UPS') === 0 ? 'UPS2DA' : 'PMEXP'), 127);
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function showConfirmation(info) {
    var box = document.getElementById('order-done');
    box.innerHTML = '';
    box.appendChild(el('h2', null, 'Thank you! Your order is confirmed.'));
    box.appendChild(el('p', null, 'Order number: ' + info.id));
    if (info.capture) box.appendChild(el('p', null, 'Payment ID: ' + info.capture));
    var ul = el('ul', 'done-items');
    info.items.forEach(function (it) { ul.appendChild(el('li', null, it)); });
    box.appendChild(ul);
    box.appendChild(el('p', null, 'Subtotal ' + info.sub + ' · Shipping ' + info.ship + ' · Total paid ' + info.total));
    if (info.address) box.appendChild(el('p', null, 'Shipping to: ' + info.address));
    box.appendChild(el('h3', null, 'What happens next'));
    var next = el('ul', 'done-next');
    [
      'PayPal emails your receipt' + (info.email ? ' to ' + info.email : '') + '.',
      'We pack your order and ship it by ' + info.service + ' (2-day). We ship Monday through Wednesday only, so your package leaves on the next of those days.',
      'We email you tracking once it ships. Questions? Call (248) 313-9914 or email pistachiohouse1@gmail.com and mention order ' + info.id + '.'
    ].forEach(function (t) { next.appendChild(el('li', null, t)); });
    box.appendChild(next);
    box.hidden = false;
    document.getElementById('cart').classList.add('is-done');
    box.setAttribute('tabindex', '-1');
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    box.focus({ preventScroll: true });
  }
  function addressText(ship) {
    if (!ship || !ship.address) return '';
    var a = ship.address;
    return [ship.name && ship.name.full_name, a.address_line_1, a.address_line_2, a.admin_area_2, a.admin_area_1, a.postal_code].filter(Boolean).join(', ');
  }
  function zip5(z) { return String(z || '').replace(/\D/g, '').slice(0, 5); }

  function initPayPal() {
    if (!PAYMENTS_ENABLED) { showPayFallback(''); return; }
    var clientId = window.PH_PAYPAL_CLIENT_ID;
    if (!clientId) { showPayFallback('PayPal client ID not loaded'); return; }
    var s = document.createElement('script');
    s.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(clientId) +
      '&components=buttons&enable-funding=venmo&currency=USD&intent=capture';
    s.onerror = function () { showPayFallback('PayPal could not load'); };
    s.onload = function () {
      if (!window.paypal || !window.paypal.Buttons) { showPayFallback('PayPal is unavailable'); return; }
      try {
        var btns = window.paypal.Buttons({
          style: { layout: 'vertical', shape: 'rect', label: 'pay' },
          onClick: function (data, actions) {
            setPayNote('');
            if (!PAYMENTS_ENABLED) { setPayNote(PAUSED_NOTE, true); return actions.reject(); }
            if (!lines().length) { setPayNote('Add an item to your cart first.', true); return actions.reject(); }
            if (!orderTotals()) {
              var r = estimate(zipInput.value);
              setPayNote(r.error || 'Enter your 5-digit shipping ZIP code above so we can quote shipping, then pay.', true);
              return actions.reject();
            }
            return actions.resolve();
          },
          createOrder: function (data, actions) {
            var t = orderTotals();
            if (!PAYMENTS_ENABLED || !t) return Promise.reject(new Error('Cart or ZIP is not ready'));
            lastOrderZip = t.est.zip;
            track('begin_checkout', { currency: 'USD', value: t.total, items: gaItems() });
            return actions.order.create({
              intent: 'CAPTURE',
              purchase_units: [{
                description: orderDescription(t),
                custom_id: orderCustomId(t),
                invoice_id: 'PH-' + Date.now().toString(36).toUpperCase(),
                items: paypalItems(),
                amount: {
                  currency_code: 'USD', value: money2(t.total),
                  breakdown: {
                    item_total: { currency_code: 'USD', value: money2(t.sub) },
                    shipping: { currency_code: 'USD', value: money2(t.ship) }
                  }
                }
              }],
              application_context: {
                brand_name: 'Pistachio House',
                shipping_preference: 'GET_FROM_FILE',
                user_action: 'PAY_NOW'
              }
            });
          },
          onApprove: function (data, actions) {
            setPayNote('Checking your order…');
            // Make sure the shipping address PayPal has matches the ZIP we quoted, before any money moves.
            return actions.order.get().then(function (order) {
              var pu = (order.purchase_units || [])[0] || {};
              var addr = pu.shipping && pu.shipping.address;
              if (!addr || addr.country_code !== 'US') {
                setPayNote('We only ship to addresses in the lower 48 U.S. states. You have not been charged. Choose a U.S. shipping address in PayPal and try again.', true);
                return;
              }
              var q = estimate(addr.postal_code);
              if (q.error) {
                setPayNote('We cannot ship to that address (' + q.error + ') You have not been charged.', true);
                return;
              }
              if (zip5(addr.postal_code) !== zip5(lastOrderZip || zipInput.value)) {
                setPayNote('The shipping ZIP on your PayPal address (' + zip5(addr.postal_code) + ') is different from the ZIP we quoted shipping for (' + zip5(lastOrderZip || zipInput.value) + '). You have not been charged. Enter the ZIP you want to ship to in the cart, then pay again and choose that address.', true);
                return;
              }
              setPayNote('Completing your payment…');
              return actions.order.capture().then(function (cap) {
                var cpu = (cap.purchase_units || [])[0] || {};
                var pay = cpu.payments && cpu.payments.captures && cpu.payments.captures[0];
                if (!pay || pay.status === 'DECLINED' || cap.status !== 'COMPLETED') {
                  setPayNote('Your payment is not complete yet (status: ' + (pay ? pay.status : cap.status) + '). Please check your PayPal account or call (248) 313-9914 before trying again.', true);
                  return;
                }
                var estNow = estimate(addr.postal_code);
                var shipAmt = pu.amount && pu.amount.breakdown && pu.amount.breakdown.shipping ? Number(pu.amount.breakdown.shipping.value) : 0;
                var subAmt = pu.amount && pu.amount.breakdown && pu.amount.breakdown.item_total ? Number(pu.amount.breakdown.item_total.value) : 0;
                var items = (pu.items || []).map(function (it) { return it.quantity + ' × ' + it.name; });
                showConfirmation({
                  id: cap.id,
                  capture: pay.id,
                  items: items,
                  sub: money(subAmt),
                  ship: shipAmt ? money(shipAmt) : 'Free',
                  total: pay.amount ? '$' + pay.amount.value : money(subAmt + shipAmt),
                  address: addressText(cpu.shipping || pu.shipping),
                  email: cap.payer && cap.payer.email_address,
                  service: estNow.service || 'UPS 2nd Day Air'
                });
                track('purchase', {
                  transaction_id: String(pay.id || cap.id),
                  currency: 'USD',
                  value: pay.amount ? Number(pay.amount.value) : Math.round((subAmt + shipAmt) * 100) / 100,
                  shipping: shipAmt,
                  tax: 0,
                  items: gaItems()
                });
                cart = {};
                saveCart();
                renderCart();
                setPayNote('');
              });
            }).catch(function (err) {
              // A declined funding source can be retried inside PayPal; anything else is shown plainly.
              var issue = err && err.details && err.details[0] && err.details[0].issue;
              if (issue === 'INSTRUMENT_DECLINED' && actions.restart) { return actions.restart(); }
              setPayNote('We could not finish your payment. If you were charged, PayPal will email you; otherwise nothing was taken. Please try again or call (248) 313-9914.', true);
            });
          },
          onCancel: function () { setPayNote('Checkout cancelled. You have not been charged. Your cart is still here.'); },
          onError: function () { setPayNote('Something went wrong with PayPal. You have not been charged unless PayPal emails you a receipt. Please try again or call (248) 313-9914.', true); }
        });
        if (btns.isEligible && !btns.isEligible()) { showPayFallback('PayPal is not available in this browser'); return; }
        btns.render('#paypal-buttons').then(function () {
          document.getElementById('paypal-placeholder').hidden = true;
        }).catch(function () { showPayFallback('PayPal could not load'); });
      } catch (e) { showPayFallback('PayPal could not load'); }
    };
    document.head.appendChild(s);
  }

  zipInput.addEventListener('input', renderShip);
  renderProducts();
  track('view_item_list', {
    item_list_id: 'shop',
    item_list_name: 'Shop',
    items: PRODUCTS.map(function (p, i) {
      return {
        item_id: p.id,
        item_name: p.name,
        index: i,
        item_list_id: 'shop',
        item_list_name: 'Shop',
        price: priceOf(p, SIZES.small)
      };
    })
  });
  renderCart();
  initPayPal();
})();
