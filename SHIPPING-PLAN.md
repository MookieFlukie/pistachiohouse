# Shipping & checkout plan (preview)

Pistachio House can stay on the existing free GitHub Pages site and add a Shop page for baklava and boxed sweets / gift boxes only. This is a plan for that, not a live change.

**Joe’s rules:** only baklava and boxed sweets or gift boxes ship; rates by weight and distance; free shipping over $150; ship Mon–Wed only, by 2-day; lower 48 states only (no AK/HI). Payment choice: Venmo through PayPal Business (account not created yet).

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
- **Shipping:** you publish a table by billable weight and zone from 48322 (for example UPS 2nd Day Air). Not a live carrier quote. Free-over-$150 and lower-48 rules are easy to encode.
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

“2-day” usually means **UPS 2nd Day Air** (or FedEx 2Day). **USPS Priority Mail is 1–3 days, not a 2-day guarantee.** USPS Priority Mail Express is overnight to 2-day and is priced higher.

**UPS 2nd Day Air, 2026 daily rates** (zones 2–8, before fuel and surcharges), compiled from the UPS 2026 Rate and Service Guide (Daily Rates, updated Sep 7, 2026), as tabulated by [D’Arrigo Consulting, Nov 17, 2026](https://www.darrigoconsulting.com/blog/ups-2nd-day-air-cost). Official charts: [UPS Daily Rates](https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates/daily-rates).

| Billable weight | Nearby (zone 2) | Mid (zone 5) | West Coast (zone 8) |
|---|---|---|---|
| 1 lb | $27.13 | $35.76 | $46.67 |
| 2 lb | $27.97 | $38.53 | $56.32 |
| 5 lb | $30.16 | $54.97 | $83.33 |
| 10 lb | $35.54 | $80.67 | $128.87 |

Add-ons that often apply: weekly **domestic air fuel surcharge 34.25%** (as of Nov 2, 2026, per the same write-up; check [UPS fuel surcharges](https://www.ups.com/us/en/support/shipping-support/shipping-costs-rates/fuel-surcharges) before you ship), and a **$7 residential** surcharge. Example: a 2 lb box to California is about $56.32 × 1.3425 + $7 ≈ **$83**. The Shop preview includes those add-ons in the estimate.

**USPS Priority Mail Express retail** (true 1–2 day), Notice 123 effective Oct 4, 2026: 1 lb is $37.30 (zone 1) to $65.15 (zone 8); 5 lb is $40.25 to $107.80. ([USPS Notice 123](https://pe.usps.com/TEXT/DMM300/Notice123.htm); [retail CSV](https://www.usps.com/business/prices/2026/s-pme-retail.csv))

**Free shipping over $150:** on a 5 lb West Coast order, 2-day can run about $80–$120 after fuel and residential fees. That is worth deciding on before you advertise it.

## What Joe needs to sign up for and decide

**Sign up (no paid platform required for the recommended path):**

1. Finish the **PayPal Business** account (name, phone, debit card — already started). That is what unlocks Venmo at online checkout.
2. In the PayPal Developer dashboard, create an app and copy the **live client ID** (and a sandbox ID for testing).
3. Optional later, not required to launch the site: a **UPS or USPS account** (or a free label tool such as Pirate Ship) to buy 2-day labels at the counter or online.

**Decide before going live:**

1. The exact **shippable item list**, **selling prices**, and **packed weight** of each box (the preview uses placeholder prices from the earlier menu CSV and placeholder weights of 1.5–2 lb plus 0.5 lb packing).
2. **Box dimensions** (length, width, height) — carriers bill dimensional weight if the box is large and light.
3. Whether **cold packs** (or other insulation) are needed in warm months. Baklava is usually shelf-stable; confirm. Cold packs add weight and may change the box size.
4. Which **2-day service** to sell: UPS 2nd Day Air (typical) vs USPS Priority Mail Express (usually more expensive).
5. Whether **free shipping over $150** still uses 2-day to the West Coast, or a cap / upgraded threshold.
6. **Sales tax** (Michigan origin; possibly other states if sales grow).
7. What is actually in the **Dessert Gift Box**, and its price (no official price on file).

See the Shop preview (`shop.html` on this branch) for a working cart and ZIP estimator. It is not on the live site.
