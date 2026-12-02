# Shipping & checkout plan (preview)

Pistachio House can stay on the existing free GitHub Pages site and add a Shop page for baklava and boxed sweets / gift boxes only. This is a plan for that, not a live change.

**Joe’s rules:** only baklava and boxed sweets or gift boxes ship; two box sizes (Small 10×14×4 in at $39, Large 14×18×4 in at $60, same price for every kind); rates by packed weight, box size, and distance; free shipping over $150 for closer zones only (see below); ship Mon–Wed only, by 2-day; lower 48 states only (no AK/HI); no cold packs. Payment choice: Venmo through PayPal Business (account not created yet).

## Recommendation

**Use the static GitHub Pages site + the PayPal JavaScript SDK (PayPal Checkout with Venmo).** Build a cart and a **zone-and-weight rate table from origin ZIP 48322** in the page itself. Do not sign up for a paid store platform unless you later want live carrier quotes.

Why this fits:

- No monthly platform fee. The site stays where it is.
- Venmo is a built-in PayPal Checkout option for U.S. merchants and U.S. buyers once a PayPal Business account is live. ([PayPal: Accept Venmo](https://www.paypal.com/us/business/accept-payments/accept-venmo), [PayPal developer: Pay with Venmo](https://developer.paypal.com/platforms/checkout/pay-with-venmo/))
- Weight + distance can be estimated with a zone table (same idea as UPS/USPS zones) without a paid app.
- Live carrier APIs need a server or a paid store plan. A published rate table is the honest approach on a static site. Recheck the table when carriers change prices.

The Shop preview on this branch is a working model of that approach. Payments are placeholders until a PayPal client ID exists.

## Comparison

### 1. PayPal / Venmo JS SDK + zone tables (recommended)

- **Monthly fee:** $0 (no setup fee).
- **Transaction fee:** PayPal Checkout and Pay with Venmo are **3.49% + $0.49** per domestic U.S. transaction (fixed fee is $0.49 USD). ([PayPal merchant fees, updated Nov 4, 2026](https://www.paypal.com/us/business/paypal-business-fees); [Venmo for Business](https://www.paypal.com/us/business/accept-payments/accept-venmo))
- **Shipping:** you publish a table by billable weight and zone from 48322. The preview quotes the cheaper of UPS 2nd Day Air (daily rate plus fuel and residential surcharges) and USPS Priority Mail Express (retail). Not a live carrier quote. Free-over-$150 (zones 2–5 only) and lower-48 rules are easy to encode.
- **Venmo:** yes, for U.S. merchants / U.S. buyers, after PayPal Business is set up. Buyers need the Venmo app.
- **Tradeoff:** you (or we) maintain the rate table and pack-and-ship yourself. No inventory or label dashboard unless you add one later (Pirate Ship, a UPS account, etc. — optional, not required to launch).

### 2. Shopify Starter or Buy Button

- **Starter is not available to new stores.** ([Shopify Help: Starter plan](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-starter-plan))
- **Cost for a new store:** Shopify’s pricing page, checked Dec 1, 2026, lists **Basic at $29/mo** (card rates from **2.9% + 30¢** with Shopify Payments), **Grow at $79/mo**, and **Advanced at $299/mo**. A late-Nov 2026 write-up listed Basic at $39 month-to-month or $29 billed yearly — confirm at signup. There was also a short $1/month intro offer. ([Shopify pricing](https://www.shopify.com/pricing))
- **Buy Button** can be embedded on pistachiohouse.net and is included with a paid Shopify plan. Checkout still runs on Shopify. ([Shopify Help: Buy Button](https://help.shopify.com/en/manual/online-sales-channels/buy-button))
- **Calculated carrier rates:** “Live 3rd-party shipping rates” are listed on **Advanced ($299/mo)** on the pricing page. Third-party carrier-calculated shipping is not available on Starter; Shopify Help points to higher plans. Basic/Grow can still use weight-based or flat rates (similar to a homemade table).
- **Venmo:** available to U.S. merchants when PayPal Express Checkout is on; it can show automatically to eligible customers. ([Shopify Help: PayPal / Venmo](https://help.shopify.com/en/manual/payments/paypal/supported-providers))
- **Tradeoff:** a real checkout, labels, and tax tools, but a monthly fee. Live UPS/USPS quotes at checkout likely mean Advanced.

### 3. Square Online

- **Square Free:** $0/mo, online cards **3.3% + 30¢**. Pickup, local delivery, and shipping are included, plus shipping-label printing/discounts.
- **Square Plus:** $49/mo per location, online **2.9% + 30¢**.
- **Square Premium:** $149/mo per location, online **2.9% + 30¢**, and **real-time shipping rates**. ([Square Online plans](https://squareup.com/us/en/online-store/plans); [Square fees](https://squareup.com/help/us/en/article/5068-what-are-square-s-fees))
- **Venmo:** not offered on Square Online. Joe already wanted Venmo, so this does not match the payment choice. (Square could still be used later for in-store or pickup only.)
- **Tradeoff:** good if you want Square to run the whole store, but you would need Premium for live carrier rates and a different payment method than Venmo.

### 4. Stripe

- **Monthly fee:** $0.
- **U.S. online cards:** **2.9% + 30¢** per successful domestic card payment. ([Stripe pricing](https://stripe.com/pricing))
- **Venmo:** not supported. ([Stripe payment methods; commonly documented as no Venmo](https://stripe.com/pricing))
- **Shipping:** Stripe does not calculate carrier rates. You would still build a table or use another app.
- **Tradeoff:** slightly lower card fees than PayPal, but it fails the Venmo requirement.

## Approximate 2-day shipping rates (from 48322)

The Shop preview, **per order**, compares two 2-day services and quotes the **cheaper** one, naming the service that was picked:

1. **UPS 2nd Day Air, 2026 daily rates** (zones 2–8, before fuel and surcharges), compiled from the UPS 2026 Rate and Service Guide (Daily Rates, updated Sep 7, 2026), as tabulated by [D’Arrigo Consulting, Nov 17, 2026](https://www.darrigoconsulting.com/blog/ups-2nd-day-air-cost). Official charts: [UPS Daily Rates](https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates/daily-rates). The estimate adds the weekly **domestic air fuel surcharge 34.25%** (as of Nov 2, 2026; check [UPS fuel surcharges](https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates/fuel-surcharges) before you ship) and a **$7 residential** surcharge.
2. **USPS Priority Mail Express retail** (overnight to 2-day), Notice 123 effective Oct 4, 2026. No fuel or residential surcharge is added to the published retail rate. ([USPS Notice 123](https://pe.usps.com/TEXT/DMM300/Notice123.htm); [retail CSV](https://www.usps.com/business/prices/2026/s-pme-retail.csv))

**USPS Priority Mail (ordinary) is 1–3 days and is not used**, because it is not a 2-day guarantee.

The preview uses the existing state-to-UPS-zone table for both carriers. Official UPS and USPS zone charts from 48322 can differ slightly on some ZIP codes; this is a preview, not a live carrier quote, and does not include account discounts.

| Billable weight | Nearby (zone 2) UPS base / UPS with fees / USPS | Mid (zone 5) UPS base / UPS with fees / USPS | West Coast (zone 8) UPS base / UPS with fees / USPS |
|---|---|---|---|
| 1 lb | $27.13 / $43.42 / **$37.75 USPS** | $35.76 / $55.01 / **$53.85 USPS** | $46.67 / $69.65 / **$65.15 USPS** |
| 2 lb | $27.97 / $44.55 / **$38.95 USPS** | $38.53 / $58.73 / $62.20 UPS | $56.32 / $82.61 / **$74.80 USPS** |
| 5 lb | $30.16 / $47.49 / **$43.50 USPS** | $54.97 / $80.80 / $91.30 UPS | $83.33 / $118.87 / **$107.80 USPS** |
| 10 lb | $35.54 / $54.71 / $64.00 UPS | $80.67 / $115.30 / $132.95 UPS | $128.87 / $180.01 / **$155.55 USPS** |

(Cheaper service in **bold** in the examples above. Nearby light packages often favor USPS once UPS fuel and residential fees are included; some mid-zone boxes still favor UPS; West Coast packages often favor USPS.)

### Box sizes, prices, and dimensional weight

Joe provided two sizes, used for every shippable item (baklava and the dessert gift box):

| Size | Dimensions | Price | Packed weight (Joe) | Weight used in quotes |
|---|---|---|---|---|
| Small | 10×14×4 in (560 cu in) | $39 | about 1–2 lb | **2 lb** |
| Large | 14×18×4 in (1008 cu in) | $60 | about 3–4 lb | **4 lb** |

Billable weight is **max(actual packed weight, dimensional weight)** where the carrier applies dim weight:

- **UPS 2nd Day Air (daily rates):** dim weight = L×W×H / 139, rounded up. Small = 560/139 = 4.03 → **5 lb**. Large = 1008/139 = 7.25 → **8 lb**. So UPS bills **5 lb for Small** and **8 lb for Large** (dim is higher than packed weight).
- **USPS Priority Mail Express retail:** dim weight (L×W×H / 166) applies only to packages **over 1 cubic foot** (1,728 cu in). Both boxes are under that (560 and 1,008), so USPS bills **actual packed weight only** (2 lb Small, 4 lb Large).

### Packing assumption (Joe should confirm)

The preview ships **one box per item**. A quantity of 3 means three separate boxes, each quoted on its own, and the cheaper of UPS and USPS is chosen **per box**. Shipping on the order is the sum of those box quotes. Boxes are not combined into a larger carton. This is a reasonable default until Joe confirms how a multi-item cart should be packed (for example, two Smalls in one Large, or one carrier for the whole order instead of the cheaper service per box).

**Free shipping over $150 applies only to closer zones.** The preview cutoff is **UPS zones 2–5 free**, and **zones 6–8 paid**, including the West Coast (CA, OR, WA), Texas, Florida, and the mountain states in those zones. A single Small ($39) or Large ($60) never reaches the threshold. Three Larges ($180) or four Smalls ($156) ship free to Detroit or Chicago, but still pay to Dallas or Los Angeles — and far-zone 2-day on several dim-weight boxes is expensive (three Larges to Los Angeles is about $294 via USPS in this preview).

**No cold packs.** Packages ship at room temperature. Baklava is treated as shelf-stable in this preview. The 2 lb / 4 lb quote weights are packed weights and do not add a separate packing or ice allowance.

### Example quotes (one box, preview rates)

| Destination | Small (USPS 2 lb vs UPS 5 lb) | Large (USPS 4 lb vs UPS 8 lb) | Free shipping? |
|---|---|---|---|
| Detroit / Ann Arbor (zone 2) | **USPS $38.95** (UPS $47.49) | **USPS $42.30** (UPS $51.82) | Not on a single item. A $150+ cart (e.g. 3 Large or 4 Small) ships free. |
| Chicago (zone 3) | **USPS $42.80** (UPS $50.77) | **USPS $50.00** (UPS $60.13) | Same: free only if the cart is over $150. |
| Dallas (zone 6) | **USPS $67.45** (UPS $102.92) | **USPS $90.30** (UPS $136.11) | Never free (zone 6). 3 Large ≈ $270.90. |
| Los Angeles (zone 8) | **USPS $74.80** (UPS $118.87) | **USPS $98.10** (UPS $155.55) | Never free (zone 8). 3 Large ≈ $294.30. |

## Michigan sales tax (6%)

Michigan’s rate is **6%**, with no local sales tax. The preview adds a sales-tax line and applies the current rules below. These shop items currently show **$0.00 tax**. Joe should confirm with his accountant before going live.

**Out-of-state shipments:** Michigan tax is not due when the customer receives the goods outside Michigan. Sales are sourced to the place where the purchaser (or the purchaser’s designee) receives the product, not to the shop just because the carrier picks up in West Bloomfield. ([MCL 205.69](http://www.legislature.mi.gov/mileg.aspx?page=getObject&objectName=mcl-205-69)) Shipments the business delivers to an out-of-state purchaser are deducted as interstate commerce; keep the shipping records. (Michigan Treasury [Form 5099 instructions](https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/MTO/TY2026/5099_inst.pdf), interstate commerce line.) The destination state may impose its own use tax; this preview does not collect other states’ tax (that would depend on nexus there).

**Food taxability:** “Food and food ingredients” are generally exempt. “Prepared food” is taxable, but **bakery items sold without eating utensils** are excluded from prepared food. The statute’s bakery examples include pastries, cakes, bars, and cookies. ([MCL 205.54g](http://www.legislature.mi.gov/mileg.aspx?page=getObject&objectName=mcl-205-54g); [Revenue Administrative Bulletin 2026-2](https://www.michigan.gov/taxes/rep-legal/rab/2026-revenue-administrative-bulletins/revenue-administrative-bulletin-2026-2), approved Jan 29, 2026, replacing RAB 2024-13.) Candy is also generally treated as food in Michigan, and preparations that contain flour are not “candy.” Baklava and similar boxed sweets shipped without utensils are treated as exempt bakery items in this preview, including for Michigan ZIP codes. The 6% rate would apply only to taxable goods received in Michigan (for example, if a future item is prepared food, or if utensils are provided with the sale).

## Placeholders Joe still needs to provide

1. **Dessert Gift Box contents** — the exact assortment is still a placeholder. The gift box uses the same Small ($39) and Large ($60) sizes as the baklava items.
2. **Confirm the packing assumption** above (one box per item, cheaper service chosen per box).
3. Packed weights are quoted at the top of the ranges Joe gave (2 lb Small, 4 lb Large). If typical packed weight is often at the low end, quotes could be revisited — dim weight would still set the UPS billable weight at 5 lb / 8 lb.

## What Joe needs to sign up for

**Sign up (no paid platform required for the recommended path):**

1. Finish the **PayPal Business** account (name, phone, debit card — already started). That is what unlocks Venmo at online checkout.
2. In the PayPal Developer dashboard, create an app and copy the **live client ID** (and a sandbox ID for testing).
3. Optional later, not required to launch the site: a **UPS or USPS account** (or a free label tool such as Pirate Ship) to buy 2-day labels at the counter or online.

See the Shop preview (`shop.html` on this branch) for a working cart and ZIP estimator. It is not on the live site.
