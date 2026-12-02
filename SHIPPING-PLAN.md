# Shipping & checkout plan (preview)

Pistachio House can stay on the existing free GitHub Pages site and add a Shop page for baklava and boxed sweets / gift boxes only. This is a plan for that, not a live change.

**Joe’s rules:** only baklava and boxed sweets or gift boxes ship; two box sizes (Small 10×14×4 in at $39, Large 14×18×4 in at $60, same price for every kind); two or more items ship together in one carton; rates by packed weight, box size, and distance; free shipping over $150 for closer zones only (see below); ship Mon–Wed only, by 2-day; lower 48 states only (no AK/HI); no cold packs. Payment choice: Venmo through PayPal Business (account not created yet).

## Recommendation

**Use the static GitHub Pages site + the PayPal JavaScript SDK (PayPal Checkout with Venmo).** Build a cart and a **zone-and-weight rate table from origin ZIP 48322** in the page itself. Do not sign up for a paid store platform unless you later want live carrier quotes.

Why this fits:

- No monthly platform fee. The site stays where it is.
- Venmo is a built-in PayPal Checkout option for U.S. merchants and U.S. buyers once a PayPal Business account is live. ([PayPal: Accept Venmo](https://www.paypal.com/us/business/accept-payments/accept-venmo), [PayPal developer: Pay with Venmo](https://developer.paypal.com/platforms/checkout/pay-with-venmo/))
- Weight + distance can be estimated with a zone table (same idea as UPS/USPS zones) without a paid app.
- Live carrier APIs need a server or a paid store plan. A published rate table is the honest approach on a static site. Recheck the table when carriers change prices.

The Shop preview on this branch is a working model of that approach. The live PayPal client ID is wired in, but payments stay off until Joe approves real charges (`PAYMENTS_ENABLED` is false).

## Comparison

### 1. PayPal / Venmo JS SDK + zone tables (recommended)

- **Monthly fee:** $0 (no setup fee).
- **Transaction fee:** PayPal Checkout and Pay with Venmo are **3.49% + $0.49** per domestic U.S. transaction (fixed fee is $0.49 USD). ([PayPal merchant fees, updated Nov 4, 2026](https://www.paypal.com/us/business/paypal-business-fees); [Venmo for Business](https://www.paypal.com/us/business/accept-payments/accept-venmo))
- **Shipping:** you publish a table by billable weight and zone from 48322. The preview quotes the cheaper of UPS 2nd Day Air and USPS Priority Mail Express using discounted Pirate Ship / USPS Commercial rates (see below). Not a live carrier quote. Free-over-$150 (zones 2–5 only) and lower-48 rules are easy to encode.
- **Venmo:** yes, for U.S. merchants / U.S. buyers, after PayPal Business is set up. Buyers need the Venmo app.
- **Tradeoff:** you (or we) maintain the rate table and pack-and-ship yourself. No inventory or label dashboard unless you add one later. Pirate Ship (free) or PayPal Shipping Center (free) would be the label tools to use.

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

## Discounted 2-day label rates (from 48322)

The preview quotes, **per package**, the cheaper of two 2-day services and shows which was picked: **UPS 2nd Day Air** and **USPS Priority Mail Express**. Joe asked for 2-day service only, so the preview does not switch to anything slower (see the Priority Mail note below).

Rates below come from public information only. No account was created and nothing was bought. Research date: Dec 1, 2026.

### Pirate Ship vs PayPal Shipping (public information only)

| | Pirate Ship | PayPal Shipping Center |
|---|---|---|
| Cost to use | Free: no monthly fee, label fee, markup, or minimum. You pay only for labels. ([Pirate Ship support, Jun 2026](https://support.pirateship.com/en/articles/1067822-how-much-does-pirate-ship-cost)) | Free: no separate fees. Charges come only from carriers, paid through your PayPal account. ([PayPal Help](https://www.paypal.com/us/cshelp/article/what-is-the-paypal-shipping-center--help1066)) |
| Carriers | USPS and UPS | USPS, UPS, DHL Express (no FedEx) |
| UPS 2nd Day Air discount | "Up to 75%" off UPS daily rates. Rates include fuel, residential, and delivery-area surcharges. ([Pirate Ship UPS surcharges, Aug 2026](https://support.pirateship.com/en/articles/5604750-all-the-ups-surcharges); [2nd Day Air page](https://www.pirateship.com/ups/2nd-day-air)) | "Up to 82%" off UPS daily rates for U.S. shipments, a maximum, not a promised rate. ([AfterShip comparison, Oct 2026](https://www.aftership.com/blog/shippo-vs-paypal-shipping)) PayPal does not publish whether fuel and residential fees are included. |
| USPS Priority Mail Express | Rates "below Commercial" for the lower 48. The public calculator showed exactly the USPS Commercial price for 48322. ([Pirate Ship PME page](https://www.pirateship.com/usps/priority-mail-express)) | USPS Commercial rates "plus additional savings" on Priority Mail Express. ([PayPal Shipping Center help](https://help.paypal.shipstation.com/hc/en-us/articles/29802478459035-USPS-Rate-Changes-2025)) |
| Public rate tool | **Yes.** A rate calculator on [pirateship.com/rates](https://www.pirateship.com/rates) works with no login: it takes origin and destination ZIP, box size, and weight, and shows UPS 2nd Day Air and PME prices. | **No.** Rates appear only after you log in and press "Calculate rates." No public table or calculator. |
| UPS dimensional weight | Pirate Ship applies UPS dim weight whenever dim > actual, with no 1 cu ft minimum, and its support article says UPS domestic uses a **166** divisor. The calculator confirmed it: a 10×14×4 in, 2 lb box priced the same as a plain 4 lb box (560/166 = 3.4, rounded up to 4). ([Pirate Ship DIM article, Jul 2026](https://support.pirateship.com/en/articles/4442356-what-is-dimensional-dim-weight-pricing)) | Not documented on PayPal's own pages. PayPal and ShipStation say only that carriers bill dim weight when it is higher and that you must enter dimensions. UPS's own 2026 guide uses **139** for daily rates, so PayPal's UPS rates (discounts off daily rates) probably use 139. That would bill the same Small box at 5 lb, not 4 lb. This is unverified. |
| USPS dimensional weight | Over 1 cu ft only, L×W×H / **139**. | Over 1 cu ft only, with a $1.50 fee for missing or wrong dimensions on packages over 1 cu ft or longer than 22 in. |
| USPS nonstandard fees (Priority Mail / PME) | $4.50 if longest side 22–30 in, $21 if over 30 in, $35 if over 2 cu ft. ([Pirate Ship, Jun 2026](https://support.pirateship.com/en/articles/6020265-usps-nonstandard-fees)) | $4 / $15 / $30 (page dated Jan 2025, likely stale). ([ShipStation help](https://help.paypal.shipstation.com/hc/en-us/articles/29802478459035-USPS-Rate-Changes-2025)) |

**Verdict: use Pirate Ship's numbers.** It is the only one of the two with checkable public prices, it is free, its UPS price includes fuel and residential fees, and its UPS dim divisor (166) is looser than UPS's own 139, so heavy but airy cartons bill fewer pounds. PayPal Shipping Center is also free and may match or beat it, but nothing public lets us prove that. Both give USPS Commercial or better on PME, so the USPS side is the same either way. Whichever Joe uses to buy labels later, the preview rates are a fair planning number. To confirm PayPal, Joe (with his OK) would price the same boxes inside his PayPal account's "Calculate rates" screen.

Because UPS 2nd Day Air through Pirate Ship is far cheaper than PME (a Small to Chicago is $17.31 vs $38.45), **UPS wins nearly every quote.** PME still wins nothing in the tested cases, but the code compares both for every package and will pick PME if it is ever cheaper.

### Where the preview numbers come from

| Piece | Source | Exact or estimate |
|---|---|---|
| UPS 2nd Day Air price by billable lb and zone | Pirate Ship's public rate calculator, run from ZIP 48322 on Dec 1, 2026, with one sample ZIP per zone | **Estimate for other ZIPs.** Exact only for the sampled ZIPs. About 20 validation quotes using real box and carton dimensions matched the interpolated table to within 2¢. |
| USPS PME price by lb and zone | [USPS Commercial price file](https://www.usps.com/business/prices/2026/s-pme-com.csv), final rates dated Sep 14, 2026 | Exact for the zone. Pirate Ship's calculator shows the same figure. Real label prices could be a little lower (Pirate Ship says "below Commercial"). |
| Zones | The existing state-to-zone table (one zone per state) | **Estimate.** Real UPS and USPS zones vary by ZIP. For example, Atlanta and New York price differently in the UPS data. The preview uses the higher of the two for zone 5. |
| Dim-weight divisors | UPS 166 (Pirate Ship, measured), USPS 139 over 1,728 cu in | Divisor 139 for UPS would apply if Joe buys UPS labels at UPS daily rates. |

UPS 2nd Day Air price table used in the preview (all-in, includes fuel and residential; sample ZIPs: zone 2 Detroit 48201, zone 3 Chicago 60614, zone 4 Chicago/New York, zone 5 higher of New York and Atlanta, zone 6 Dallas 75201, zone 7 Phoenix 85001, zone 8 Los Angeles 90210). Between rows, prices are interpolated by billable pound.

| Billable lb | Zone 2 | Zone 3 | Zone 4 | Zone 5 | Zone 6 | Zone 7 | Zone 8 |
|---|---|---|---|---|---|---|---|
| 1 | $13.98 | $15.82 | $15.82 | $15.82 | $13.87 | $14.41 | $14.53 |
| 2 | $13.98 | $15.82 | $15.82 | $15.82 | $14.64 | $15.34 | $14.75 |
| 3 | $14.36 | $16.46 | $16.46 | $17.09 | $19.30 | $21.50 | $22.61 |
| 4 | $14.67 | $17.31 | $17.31 | $19.56 | $21.60 | $23.80 | $26.40 |
| 5 | $14.98 | $18.38 | $18.38 | $20.47 | $22.50 | $26.80 | $29.94 |
| 6 | $16.39 | $20.48 | $20.48 | $25.96 | $36.06 | $37.72 | $39.34 |
| 8 | $17.75 | $22.78 | $22.78 | $29.45 | $41.77 | $43.67 | $45.59 |
| 10 | $19.10 | $25.08 | $25.08 | $32.91 | $47.43 | $49.62 | $51.83 |
| 15 | $22.47 | $30.82 | $30.82 | $41.12 | $61.57 | $64.48 | $67.42 |
| 20 | $25.86 | $36.56 | $36.56 | $49.02 | $75.74 | $79.34 | $83.03 |
| 25 | $29.25 | $41.78 | $41.78 | $56.91 | $89.88 | $94.20 | $98.62 |
| 30 | $32.63 | $47.01 | $47.01 | $64.81 | $104.05 | $109.06 | $114.23 |
| 32 | $33.98 | $49.10 | $49.10 | $67.97 | $109.70 | $115.00 | $120.46 |

USPS PME uses the 1–40 lb Commercial table in `shop.js` (for example 2 lb: zone 2 $34.61, zone 3 $38.45, zone 8 $66.29; 4 lb: $37.37, $44.33, $85.74). PME also adds the nonstandard fees above, which matter for the 24×18×12 in carton (volume 3 cu ft, longest side 24 in).

**What is needed to confirm the estimates:** Joe creates a free Pirate Ship account (with his OK, nothing was signed up for here) and prices real labels, or checks the same boxes in PayPal Shipping. The calculator needs only a ZIP code, so any destination ZIP can be checked now at [pirateship.com/rates](https://www.pirateship.com/rates).

**FYI: USPS Priority Mail (not Express).** Pirate Ship's calculator shows it is much cheaper on single boxes, because Priority Mail Cubic pricing is dimension-based. A 10×14×4 in Small was $8.47 to Detroit, $9.07 to Chicago, $12.91 to Dallas, and $15.31 to Los Angeles, and a Large was $11.75 to Chicago and $25.51 to Los Angeles. It is 1–3 days with no 2-day guarantee, so it is **not used**, per Joe's rule of 2-day only. It is not always cheaper: a 3-Large carton to Los Angeles was $88.58 by Priority Mail vs $79.91 by UPS 2nd Day Air.

### Box sizes, prices, and dimensional weight

Joe provided two sizes, used for every shippable item (baklava and the Dessert Gift Box, which contains zlabia and datli):

| Size | Dimensions | Price | Packed weight (Joe) | Weight used in quotes |
|---|---|---|---|---|
| Small | 10×14×4 in (560 cu in) | $39 | about 1–2 lb | **2 lb** |
| Large | 14×18×4 in (1,008 cu in) | $60 | about 3–4 lb | **4 lb** |

Billable weight is **max(actual weight rounded up, dimensional weight)**:

- **UPS 2nd Day Air (Pirate Ship rates):** dim weight = L×W×H / **166**, rounded up. Small = 560/166 = 3.4 → **4 lb**. Large = 1,008/166 = 6.1 → **7 lb**. (At UPS's own daily-rate divisor of 139 these would be 5 lb and 8 lb.)
- **USPS Priority Mail Express:** dim weight = L×W×H / **139**, only for packages **over 1 cubic foot** (1,728 cu in). A single Small or Large box is under that and bills at actual weight. This replaces an earlier draft that used 166 for USPS. The calculator confirmed it (a 17 lb dim-weight carton priced at the 17 lb Commercial rate). Divisor 166 applies only to UPS here.

### Combined packing (confirmed by Joe, Dec 1, 2026)

Rule: **a lone item ships in its own box. Two or more items ship together in one carton.** The cart picks the smallest stock carton (by volume) that holds everything. If nothing holds it all, it fills the carton that carries the most items per UPS billable pound and repeats with what is left, so large orders split into several cartons. No cold packs.

Each Small or Large box is one 4 in layer. A carton is a stack of layers:

- A **14×10** footprint holds one Small per layer.
- An **18×14** footprint holds one box (either size) per layer.
- A **20×14** footprint holds one Large, or two Smalls side by side, per layer.
- A **24×18** footprint holds one Large plus one Small, or two Smalls, per layer.

| Carton (outer, in) | Uline model | Layers | Max Large | Max Small | UPS dim lb (/166) | USPS dim lb (/139, over 1 cu ft) |
|---|---|---|---|---|---|---|
| 14×10×8 | S-4143 | 2 | 0 | 2 | 7 | not applicable (under 1 cu ft) |
| 18×14×8 | S-4397 | 2 | 2 | 2 | 13 | 15 |
| 20×14×8 | S-4732 | 2 | 2 | 4 | 14 | 17 |
| 18×14×12 | S-4183 | 3 | 3 | 3 | 19 | 22 |
| 20×14×12 | S-4206 | 3 | 3 | 6 | 21 | 25 |
| 24×18×12 | S-4219 | 3 | 3 (with 3 Small) | 6 | 32 | 38 |

(Sizes are Uline stock corrugated cartons; model numbers are from [uline.com](https://www.uline.com/Product/AdvSearchResult?keywords=18x14x12) searches on Dec 1, 2026. Any other supplier's equivalent works. Interior size is assumed to equal the listed size, so boxes fit snugly. If Joe uses a slightly bigger carton, dim weight rises.)

**Carton weight (confirmed by Joe, Dec 1, 2026)** = 2 lb per Small + 4 lb per Large + the corrugated carton (about 0.00108 lb per sq in of surface, from Uline's 24×18×12 at about 2.0 lb and 20×16×14 at about 1.8 lb) + 0.5 lb for tape, paper fill, and the label. A 3-Large carton in 18×14×12 is therefore about 13.9 lb actual and bills **19 lb** on UPS (dim) and 22 lb on USPS.

Examples of what the packer does:

| Order | Packing | Actual lb | UPS billable | Chicago quote (UPS) |
|---|---|---|---|---|
| 1 Small | own box 10×14×4 | 2 | 4 lb | $17.31 |
| 1 Large | own box 14×18×4 | 4 | 7 lb | $21.63 |
| 2 Small | 14×10×8 carton | 5.2 | 7 lb | $21.63 |
| 1 Large + 1 Small | 18×14×8 carton | 7.6 | 13 lb | $28.52 |
| 3 Small | 20×14×8 carton | 7.7 | 14 lb | $29.67 |
| 3 Large | 18×14×12 carton | 13.9 | 19 lb | $35.41 |
| 3 Large + 3 Small | 24×18×12 carton | 20.5 | 32 lb | $49.10 |
| 4 Large | 18×14×12 carton (3) + own Large box | 13.9 + 4 | 19 + 7 lb | $57.04 |
| 10 Small | 20×14×12 carton (6) + 20×14×8 carton (4) | 14 + 9.7 | 21 + 14 lb | $67.27 |

In every case tested, one carton cost less than separate boxes. Three Large boxes shipped separately would be about $64.89 to Chicago vs $35.41 combined.

**Confirmed by Joe on Dec 1, 2026:** the Small and Large box sizes and packed weights (2 lb and 4 lb), the carton sizes and layouts, that boxes stack flat with no extra padding, and the carton and fill weights. The Shop page no longer marks these as assumptions.

**Free shipping over $150 applies only to closer zones.** The preview cutoff is **UPS zones 2–5 free** and **zones 6–8 paid**, including the West Coast (CA, OR, WA), Texas, Florida, and the mountain states. A single Small ($39) or Large ($60) never reaches the threshold. Three Large ($180) ship free to Detroit or Chicago, but still pay about $72.91 to Dallas and $79.91 to Los Angeles.

**No cold packs.** Packages ship at room temperature. Baklava is treated as shelf-stable in this preview.

### Example quotes (preview rates, cheaper service picked per package)

UPS 2nd Day Air won every quote below. The PME price for the same package is in the last column for comparison.

| Order | Destination | Packing | Quote | Winner | Free? | PME price |
|---|---|---|---|---|---|---|
| 1 Small ($39) | Detroit (zone 2) | own box | **$14.67** | UPS | No ($39) | $34.61 |
| | Chicago (zone 3) | own box | **$17.31** | UPS | No | $38.45 |
| | Dallas (zone 6) | own box | **$21.60** | UPS | No | $58.89 |
| | Los Angeles (zone 8) | own box | **$26.40** | UPS | No | $66.29 |
| 1 Large ($60) | Detroit | own box | **$17.07** | UPS | No ($60) | $37.37 |
| | Chicago | own box | **$21.63** | UPS | No | $44.33 |
| | Dallas | own box | **$38.92** | UPS | No | $77.59 |
| | Los Angeles | own box | **$42.47** | UPS | No | $85.74 |
| 3 Small ($117) | Detroit | 20×14×8 carton | **$21.80** | UPS | No (under $150) | $81.53 |
| | Chicago | 20×14×8 carton | **$29.67** | UPS | No | $108.96 |
| | Dallas | 20×14×8 carton | **$58.74** | UPS | No | $165.59 |
| | Los Angeles | 20×14×8 carton | **$64.30** | UPS | No | $183.68 |
| 3 Large ($180) | Detroit | 18×14×12 carton | $25.18 | UPS | **Free** (zone 2) | $98.70 |
| | Chicago | 18×14×12 carton | $35.41 | UPS | **Free** (zone 3) | $136.66 |
| | Dallas | 18×14×12 carton | **$72.91** | UPS | No (zone 6) | $195.02 |
| | Los Angeles | 18×14×12 carton | **$79.91** | UPS | No (zone 8) | $216.35 |
| 3 Small + 3 Large ($297) | Detroit | 24×18×12 carton | $33.98 | UPS | **Free** | $204.66 |
| | Chicago | 24×18×12 carton | $49.10 | UPS | **Free** | $276.69 |
| | Dallas | 24×18×12 carton | **$109.70** | UPS | No | $350.38 |
| | Los Angeles | 24×18×12 carton | **$120.46** | UPS | No | $381.87 |

For comparison, the earlier retail-rate draft quoted a single Small to Chicago at $42.80 and a Large to Los Angeles at $98.10. A free-shipping row shows the quote the shop would have paid, and the customer pays $0.

## Michigan sales tax (6%)

Michigan’s rate is **6%**, with no local sales tax. The preview adds a sales-tax line and applies the current rules below. These shop items currently show **$0.00 tax**. Joe should confirm with his accountant before going live.

**Out-of-state shipments:** Michigan tax is not due when the customer receives the goods outside Michigan. Sales are sourced to the place where the purchaser (or the purchaser’s designee) receives the product, not to the shop just because the carrier picks up in West Bloomfield. ([MCL 205.69](http://www.legislature.mi.gov/mileg.aspx?page=getObject&objectName=mcl-205-69)) Shipments the business delivers to an out-of-state purchaser are deducted as interstate commerce; keep the shipping records. (Michigan Treasury [Form 5099 instructions](https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/MTO/TY2026/5099_inst.pdf), interstate commerce line.) The destination state may impose its own use tax; this preview does not collect other states’ tax (that would depend on nexus there).

**Food taxability:** “Food and food ingredients” are generally exempt. “Prepared food” is taxable, but **bakery items sold without eating utensils** are excluded from prepared food. The statute’s bakery examples include pastries, cakes, bars, and cookies. ([MCL 205.54g](http://www.legislature.mi.gov/mileg.aspx?page=getObject&objectName=mcl-205-54g); [Revenue Administrative Bulletin 2026-2](https://www.michigan.gov/taxes/rep-legal/rab/2026-revenue-administrative-bulletins/revenue-administrative-bulletin-2026-2), approved Jan 29, 2026, replacing RAB 2024-13.) Candy is also generally treated as food in Michigan, and preparations that contain flour are not “candy.” Baklava and similar boxed sweets shipped without utensils are treated as exempt bakery items in this preview, including for Michigan ZIP codes. The 6% rate would apply only to taxable goods received in Michigan (for example, if a future item is prepared food, or if utensils are provided with the sale).

## Confirmed by Joe (Dec 1, 2026)

- **Box sizes and packed weights:** Small 10×14×4 in at 2 lb ($39) and Large 14×18×4 in at 4 lb ($60), for every shippable item.
- **Carton packing:** the stock carton sizes, how Small and Large boxes stack inside them, and carton weights (2 lb per Small + 4 lb per Large + the carton and about 0.5 lb of fill).
- **Dessert Gift Box contents:** zlabia and datli. The gift box uses the same Small ($39) and Large ($60) sizes as the baklava items.

## Still open

1. **Confirm the label tool and rates.** The preview uses Pirate Ship's public calculator numbers (UPS 2nd Day Air) and USPS Commercial rates (PME). Joe should price a few real boxes in a free Pirate Ship account and in PayPal Shipping before launch (neither was opened for this research).
2. **Payments** stay off (`PAYMENTS_ENABLED = false`) until Joe approves real charges. The PayPal Business account's KYB is also unfinished.
3. Sales-tax treatment should be confirmed with Joe's accountant before going live.

## Checkout wiring in the preview (payments are off)

The cart loads the PayPal JavaScript SDK with `components=buttons`, `enable-funding=venmo`, and `currency=USD`, using Joe's **live** client ID. The client ID is public and lives in `paypal-config.js`. **The PayPal secret is not in the repo or the page, and is not needed** for a client-side Checkout button. (A later server step to capture payment would need it, kept on a server and never in this repo.)

Because the ID is live and real charges are not approved, **payments are impossible**:

- One flag in `shop.js`, `PAYMENTS_ENABLED = false`, turns charging on. Only Joe's OK should flip it.
- While it is false, each button's `onClick` returns `actions.reject()`, so PayPal never creates an order, and the page shows "Checkout is in preview: payments are turned off."
- There is no code that captures an order. `createOrder` is written with the right amount (items + shipping + tax, with the breakdown), but it cannot run while the flag is false.

What renders (tested Dec 1, 2026 in headless Chrome against the preview page, both a desktop and an iPhone user agent): the SDK loaded, and the PayPal, **Venmo**, Pay Later, and Debit or Credit Card buttons all rendered and were reported eligible. Clicking one showed the preview note and opened no PayPal window. Venmo eligibility depends on the buyer's location and device, so this test does not prove a real shopper will see Venmo. The account's business verification (KYB) is not finished, which could affect real payments even though the buttons render. The page falls back to disabled "preview" buttons if the SDK fails to load.

## What Joe needs to sign up for

**Sign up (no paid platform required for the recommended path):**

1. Finish the **PayPal Business** account (name, phone, debit card — already started). That is what unlocks Venmo at online checkout.
2. In the PayPal Developer dashboard, create an app and copy the **live client ID** (and a sandbox ID for testing).
3. Optional later, not required to launch the site: a free **Pirate Ship** account (or PayPal Shipping, which comes with the PayPal account) to buy the 2-day labels. Nobody has signed up for either yet.

See the Shop preview (`shop.html` on this branch) for a working cart and ZIP estimator. It is not on the live site.
