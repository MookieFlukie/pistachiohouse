(function () {
  document.getElementById('y').textContent = new Date().getFullYear();
  document.querySelectorAll('nav a').forEach(function (a) {
    a.onclick = function () { document.body.classList.remove('open'); };
  });

  var PRODUCTS = [
    { id: 'assorted-baklava', name: 'Assorted Baklava with Pistachio', image: 'images/shop-assorted-baklava.webp', imagePos: '50% 8%', alt: 'Assorted baklava and pastries in a foil tray, including pistachio nests, baklava squares, and finger rolls', desc: 'Layers of flaky pastry, filled with chopped nuts, with at least one line of pistachio.' },
    { id: 'pistachio-baklava', name: 'Pistachio Baklava', image: 'images/shop-pistachio-baklava.webp', imagePos: '50% 30%', alt: 'Pistachio baklava squares in a foil pan, topped with crushed pistachios', desc: 'Layers of flaky pastry filled with crushed pistachios and sweet syrup, cut into squares.' },
    { id: 'dubai-baklava', name: 'Dubai Chocolate Baklava', image: 'images/shop-birds-nest-baklava.webp', imagePos: 'center', alt: "Close-up of pistachio bird's nest baklava with flaky phyllo folded around pistachios", desc: 'Layers of flaky pastry, nuts, and rich chocolate filling, with chopped pistachios.' },
    { id: 'gift-box', name: 'Dessert Gift Box', image: 'images/shop-gift-box.webp', imagePos: '50% 12%', alt: 'Pistachio House boxed baklava assortment in a labeled foil tray', desc: 'A boxed assortment of sweets, packed for gifting. Contents may vary — the exact assortment is a placeholder Joe still needs to provide.' }
  ];
  var SIZES = {
    small: { id: 'small', label: 'Small', price: 39, packedLb: 2, packedRange: '1–2 lb', L: 10, W: 14, H: 4 },
    large: { id: 'large', label: 'Large', price: 60, packedLb: 4, packedRange: '3–4 lb', L: 14, W: 18, H: 4 }
  };
  // Packing, dim-weight and rate assumptions (all for Joe to confirm; see SHIPPING-PLAN.md).
  // UPS 2nd Day Air: Pirate Ship's public rate calculator bills dimensional weight at L×W×H / 166
  // (checked Dec 1, 2026: a 10×14×4 in, 2 lb box priced the same as a 4 lb box). UPS's own daily-rate guide uses 139.
  var UPS_DIM_DIVISOR = 166;
  // USPS Priority Mail Express: dimensional weight L×W×H / 139, only over 1 cubic foot (USPS DMM / Pirate Ship).
  var USPS_DIM_DIVISOR = 139;
  var USPS_DIM_MIN_CUIN = 1728;
  var FREE_SHIP = 150;
  var FREE_ZONE_MAX = 5; // UPS zones 2–5 can ship free over $150; zones 6–8 always pay
  var MI_TAX_RATE = 0.06;
  // Bakery items sold without eating utensils are generally exempt from Michigan sales tax (RAB 2026-2).
  var BAKERY_ITEMS_TAXABLE_IN_MI = false;
  // Carton packing assumptions. Stock corrugated cartons (Uline model numbers), each layer is one 4 in tall box.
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
  var PACK_FILL_LB = 0.5;          // tape, paper fill and label, per carton (assumption)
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
        if(bits[1] === 'small' || bits[1] === 'large'){
          size=bits[1];
          qty=Math.max(1, parseInt(bits[2],10)||1);
        } else {
          qty=Math.max(1, parseInt(bits[1],10)||1);
          if(bits[2] === 'small' || bits[2] === 'large') size=bits[2];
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
  function cubeIn(size) { return size.L * size.W * size.H; }
  function dimsLabel(size) { return size.L + '×' + size.W + '×' + size.H + ' in'; }
  function lines() {
    return Object.keys(cart).map(function (key) {
      var parts = parseKey(key);
      var p = product(parts.id);
      var size = sizeOf(parts.size);
      var q = cart[key];
      return p && size && q > 0 ? { key: key, p: p, size: size, q: q } : null;
    }).filter(Boolean);
  }
  function subtotal() {
    return lines().reduce(function (s, l) { return s + l.size.price * l.q; }, 0);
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
    var parts = [];
    if (p.nL) parts.push(p.nL + ' Large');
    if (p.nS) parts.push(p.nS + ' Small');
    var box = p.kind === 'carton' ? (p.L + '×' + p.W + '×' + p.H + ' in carton') : ((p.nL ? 'Large' : 'Small') + ' box ' + p.L + '×' + p.W + '×' + p.H + ' in');
    return box + ' (' + parts.join(' + ') + ')';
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
    var pack = packCart();
    if (sub <= 0 || !pack.length) return { error: 'Add an item to your cart to see a shipping estimate.', state: state, zip: digits, zone: zone, tax: tax };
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
      free: free, tax: tax, service: service, amount: free ? 0 : amount,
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
          '<span class="size-dims">' + dimsLabel(s) + '</span>' +
          '<span class="size-price">' + money(s.price) + '</span></span></label>';
      }).join('') +
      '</div>';
  }

  function renderProducts() {
    var grid = document.getElementById('product-grid');
    grid.innerHTML = PRODUCTS.map(function (p) {
      var giftNote = p.id === 'gift-box' ? '<p class="box-note">Gift box contents are a placeholder — Joe still needs to provide the exact assortment.</p>' : '';
      return '<article class="product">' +
        '<img src="' + p.image + '" alt="' + p.alt + '" width="900" height="600" style="object-position:' + (p.imagePos || 'center') + '">' +
        '<div class="product-body"><h3>' + p.name + '</h3>' +
        '<p class="md">' + p.desc + '</p>' +
        sizeButtons(p) +
        '<p class="weight-note" data-weight-note="' + p.id + '">Packed weight: about 1–2 lb (shipping quotes use 2 lb).</p>' +
        giftNote +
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
      updateWeightNote(input.getAttribute('data-size'), input.value);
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
          '<div class="meta">' + l.size.label + ' (' + dimsLabel(l.size) + ')<br>' +
          l.q + ' × ' + money(l.size.price) + ' · ' + l.size.packedLb + ' lb packed each</div></div>' +
          '<div>' + money(l.size.price * l.q) + '<br><button type="button" data-remove="' + l.key + '">Remove</button></div></div>';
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

  function packSummary(result) {
    var counts = {};
    result.boxes.forEach(function (p) {
      var k = pkgLabel(p);
      counts[k] = (counts[k] || 0) + 1;
    });
    return Object.keys(counts).map(function (k) {
      return counts[k] + ' × ' + k;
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
    var taxNote = document.getElementById('tax-note');
    if (sub > 0) {
      totals.hidden = false;
      document.getElementById('tot-sub').textContent = money(sub);
    } else {
      totals.hidden = true;
    }
    shipStatus.className = 'ship-status';
    shipStatus.textContent = '';
    packDetailEl.innerHTML = '';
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
    var pack = packSummary(result) + '. A lone item ships in its own box and two or more ship together in one carton (carton sizes and weights are assumptions Joe still needs to confirm). No cold packs. Ships Mon–Wed only.';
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
    document.getElementById('tot-all').textContent = money(sub + result.amount + taxAmt);
  }

  // ---- PayPal / Venmo buttons (PREVIEW: payments are impossible) ----------------------------------
  // Flip this only after Joe approves real charges. While it is false, onClick always rejects, so no order is created.
  // Order capture is deliberately not implemented here: it would be added together with Joe's approval.
  var PAYMENTS_ENABLED = false;
  var PREVIEW_PAY_NOTE = 'Checkout is in preview: payments are turned off. No order is created and no card or Venmo account is charged.';
  function orderTotals() {
    var r = estimate(zipInput.value);
    if (r.error || r.pending || !r.boxes) return null;
    var sub = subtotal();
    var ship = r.amount;
    var tax = r.tax ? r.tax.amount : 0;
    return { sub: sub, ship: ship, tax: tax, total: round2(sub + ship + tax) };
  }
  function money2(n) { return round2(n).toFixed(2); }
  function setPayNote(msg, isErr) {
    var el = document.getElementById('pay-note');
    el.textContent = msg;
    el.className = 'pay-note' + (isErr ? ' err' : '');
  }
  function showPayFallback(why) {
    document.getElementById('paypal-placeholder').hidden = false;
    document.getElementById('paypal-buttons').hidden = true;
    setPayNote(PREVIEW_PAY_NOTE + (why ? ' (' + why + ')' : ''));
  }
  function initPayPal() {
    var clientId = window.PH_PAYPAL_CLIENT_ID;
    if (!clientId) { showPayFallback('PayPal client ID not loaded'); return; }
    var s = document.createElement('script');
    s.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(clientId) +
      '&components=buttons&enable-funding=venmo&currency=USD&intent=capture';
    s.onerror = function () { showPayFallback('PayPal SDK did not load'); };
    s.onload = function () {
      if (!window.paypal || !window.paypal.Buttons) { showPayFallback('PayPal SDK unavailable'); return; }
      try {
        var btns = window.paypal.Buttons({
          style: { layout: 'vertical', shape: 'rect', label: 'pay' },
          onClick: function (data, actions) {
            if (!PAYMENTS_ENABLED) { setPayNote(PREVIEW_PAY_NOTE); return actions.reject(); }
            if (!orderTotals()) { setPayNote('Add an item and a valid ZIP first.', true); return actions.reject(); }
            return actions.resolve();
          },
          createOrder: function (data, actions) {
            var t = orderTotals();
            if (!PAYMENTS_ENABLED || !t) return Promise.reject(new Error('payments disabled'));
            return actions.order.create({
              purchase_units: [{
                amount: {
                  currency_code: 'USD', value: money2(t.total),
                  breakdown: {
                    item_total: { currency_code: 'USD', value: money2(t.sub) },
                    shipping: { currency_code: 'USD', value: money2(t.ship) },
                    tax_total: { currency_code: 'USD', value: money2(t.tax) }
                  }
                }
              }]
            });
          },
          onApprove: function () { setPayNote(PREVIEW_PAY_NOTE); },
          onCancel: function () { setPayNote(PREVIEW_PAY_NOTE); },
          onError: function () { setPayNote(PREVIEW_PAY_NOTE); }
        });
        if (btns.isEligible && !btns.isEligible()) { showPayFallback('PayPal buttons are not eligible in this browser'); return; }
        btns.render('#paypal-buttons').then(function () {
          document.getElementById('paypal-placeholder').hidden = true;
          setPayNote(PREVIEW_PAY_NOTE);
        }).catch(function () { showPayFallback('PayPal buttons did not render'); });
      } catch (e) { showPayFallback('PayPal buttons did not render'); }
    };
    document.head.appendChild(s);
  }

  zipInput.addEventListener('input', renderShip);
  renderProducts();
  renderCart();
  initPayPal();
})();
