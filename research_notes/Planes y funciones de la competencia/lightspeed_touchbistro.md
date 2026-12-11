# Lightspeed Restaurant and TouchBistro: plans, pricing, feature distribution, add-ons, AI and Mexico/LatAm presence (as of 11 Dec 2026)

Conventions used in these notes:
- **[OFFICIAL]** = read directly on the vendor's own page. **[3RD-PARTY]** = review site, competitor or reseller figure; treat as an estimate.
- **FX rate used: 1 USD = 19.87 MXN** (Banxico FIX of 10 Dec 2026 = 19.8703, via [MercadosMexico citing Banxico SIE series SF43718](https://mercadosmexico.com/tipo-de-cambio)). The December 2026 FIX average to date is 19.7563, and November 2026 averaged 18.9643. The peso lost about 6.4% in a month, so MXN equivalents are volatile. For EUR figures: 1 EUR = 21.5831 MXN (Banxico, 10 Dec 2026, same source). All MXN figures are conversions, not vendor prices, and exclude IVA.
- "Checked 2026-12-11" means the official page was scraped live on that date.
- ⚠️ = source is older than 2025, or its date is doubtful: possibly outdated.
- Benchmark used in the Inferences: the new ERP charges MXN 500 / 1,000 / 1,700 per location per month, which is about USD 25 / 50 / 86 at 19.87.

## 1. Plan names, monthly prices per location, per extra device, annual vs monthly, payment-processing requirements

### Takeaway
Lightspeed publishes four US restaurant tiers: Starter USD 69 (≈MXN 1,371), Essential USD 189 (≈MXN 3,755), Premium USD 399 (≈MXN 7,928) and Enterprise by quote. Integrated payments are the default on Starter, and processing is a custom rate from Essential up. TouchBistro publishes only two "starting at" prices, POS software USD 69 (≈MXN 1,371) and an Essentials Bundle USD 119 (≈MXN 2,365) that includes hardware and payments, plus a quoted Custom Setup. Everything else at TouchBistro is quoted.

### Cited Findings
**Lightspeed Restaurant (K-Series, US) [OFFICIAL, checked 2026-12-11]**
- Plans: **Starter USD 69 (≈MXN 1,371)**, "Simplify your daily operations"; **Essential USD 189 (≈MXN 3,755)**, "Exceed guest expectations"; **Premium USD 399 (≈MXN 7,928)**, "Connect all of your departments"; **Enterprise** "Get a quote". The page footnote says "Prices may vary depending on the nature of the business and the industry." — [Lightspeed Restaurant pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- The page shows no "/month" and no billing term next to the prices. In the page HTML, each price is stored under the key `noPaymentsYearly` ("69", "189", "399"). The `paymentsMonthly`, `paymentsYearly` and `noPaymentsMonthly` keys are empty. — [Lightspeed pricing page source](https://www.lightspeedhq.com/pos/restaurant/pricing/) (read from raw HTML, 2026-12-11)
- Integrated payments are marked "Default" on Starter and "Custom" on Essential and Premium. — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [3RD-PARTY] Starter default processing rate is **2.6% + USD 0.10 in person (≈MXN 1.99 fixed)** and **2.9% + USD 0.30 online (≈MXN 5.96 fixed)**. NerdWallet lists the monthly fee as $69/$189/$399 (review dated 2026-10-15). — [NerdWallet Lightspeed Restaurant review](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos). POSUSA gives the same 2.6% + 10¢ for Starter and "custom rates from Essential up" (2026-01-08). — [POSUSA](https://www.posusa.com/lightspeed-restaurant-pos-review/)
- [3RD-PARTY] Lightspeed technically allows a third-party processor, but charges an extra fee for it that "var[ies] by monthly transaction volume, ranging from $200 to more than $1,000" (≈MXN 3,974 to 19,870+ per month). — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos). Maple summarizes the Lightspeed Service Agreement (updated 2026-02-26): the fee applies in each month you process elsewhere, and on annual subscriptions it is assessed on renewal. — [Maple](https://maple.inc/blog/lightspeed-pos-pricing)
- [3RD-PARTY] Billing term is disputed. NerdWallet says "software subscriptions are month-to-month" except when hardware promotions apply. — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos). Benvo cites a June 2026 Katalyst roundup calling the contract "typically annual". — [Benvo](https://benvo.io/compare/lightspeed). Maple says the order form decides whether fees are paid upfront or monthly. — [Maple](https://maple.inc/blog/lightspeed-pos-pricing)
- Lightspeed Restaurant Europe (FR/DE) uses different tier names and prices [3RD-PARTY reading of the official EU pages]: **Basic €89 (≈MXN 1,921), 1 licence**; **Core €159 (≈MXN 3,432), 2 licences**; **Pro €249 (≈MXN 5,374), 3 licences**; **€49 (≈MXN 1,058) per extra licence on all plans** (checked Oct–Nov 2026). — [La Caisse Idéale](https://www.lacaisseideale.fr/articles/lightspeed-avis); [KI-Syndikat](https://www.ki-syndikat.de/tools/lightspeed-restaurant/); [Benvo](https://benvo.io/compare/lightspeed)

**TouchBistro (US) [OFFICIAL, pricing page modified 2026-08-25, checked 2026-12-11]**
- **Point of Sale: "starting at $69/month" (≈MXN 1,371).** Includes Menu Management, Reporting & Analytics, Floor Plan & Table Management, Staff Management, 24/7 support and "Seamless POS integrations". The page says "Hardware required", and the footnote says "*Hardware, payment processing, and additional fees apply." — [TouchBistro pricing](https://www.touchbistro.com/pricing/)
- **Essentials Bundle: "starting at $119/month" (≈MXN 2,365).** Labelled "Best Value – Hardware Included". It adds Integrated payments and Restaurant-grade hardware. The footnote says "**Payment processing and additional fees apply." — [TouchBistro pricing](https://www.touchbistro.com/pricing/)
- **Custom Setup: "Get a Quote".** Adds "Additional FOH, BOH, and guest engagement solutions". — [TouchBistro pricing](https://www.touchbistro.com/pricing/)
- Price conflict between official pages: TouchBistro's home page (modified 2026-12-04) says Essentials "starts at $99 per month, with $0 upfront hardware" (≈MXN 1,967). The pricing page says $119. — [Orderitto, rechecked 2026-12-08](https://orderitto.com/compare/touchbistro-pricing). TouchBistro's own comparison blog also says "Essentials: starting at $119 USD / month (includes $0 upfront hardware)". — [TouchBistro vs Lightspeed blog](https://www.touchbistro.com/blog/touchbistro-vs-lightspeed) ⚠️ (post first published 2020, retitled 2026)
- Billing is per POS licence. The official promotion terms speak of "TouchBistro POS licenses" and "TouchBistro One licenses", and require "at least 3 TouchBistro POS licenses". — [TouchBistro offer T&Cs](https://www.touchbistro.com/all-in-one-pos-us). [3RD-PARTY] Plattr describes the price as "from US$69 a month per terminal". — [Plattr](https://onplattr.com/blog/touchbistro-pricing)
- Payments: TouchBistro Payments uses "custom-built payment processing rates" and "is currently available for our U.S customers only". — [TouchBistro Payments](https://www.touchbistro.com/touchbistro-payments/). Rates are quoted as cost-plus or a single fixed rate, and none is published. — [Best4SMB, 2026-11-14](https://bestforsmallbusiness.reviews/merchant-services/touchbistro/); [Maple](https://maple.inc/blog/touchbistro-pos-pricing)
- Third-party processors are allowed: "TouchBistro is compatible with a wide range of payment processing solutions". — [TouchBistro pricing FAQ](https://www.touchbistro.com/pricing/). NerdWallet calls it an "OK" choice for restaurants that want to shop for their own processor. — [NerdWallet TouchBistro review, 2026-10-15](https://www.nerdwallet.com/reviews/small-business/touchbistro)
- [OFFICIAL] The promotions are tied to payments. A non-processing or low-processing fee applies, and software is billed at full list price in any month without TouchBistro Payments processing or below the minimum gross payment volume (GPV). — [TouchBistro offer T&Cs](https://www.touchbistro.com/all-in-one-pos-us)

### Inferences
- Both vendors anchor at USD 69 (≈MXN 1,371), which is already about 0.8× the ERP's *top* tier (MXN 1,700). The ERP's MXN 1,700 tier sits between their entry price and TouchBistro's hardware bundle, and is about 21% of Lightspeed Premium.
- Lightspeed's ladder multiplies the price 2.7× from Starter to Essential and 2.1× from Essential to Premium, 5.8× overall. The ERP ladder is 2× and 1.7×, 3.4× overall. The ERP's top tier is relatively cheap compared to its base, so there is room to load more value or more price into it.
- Both vendors' real lever is **payments**. List software prices are partly subsidized by processing margin: default rates on the low tier, negotiated rates on the higher tiers, penalty fees for outside processors, and promotions conditional on GPV.
- The `noPaymentsYearly` key suggests the displayed Lightspeed prices are annual-term prices without a payments bundle. This is an inference from page code, not a stated term.

### Gaps
- No official Lightspeed US price per additional POS register or iPad was found for 2025–2026. The only US figure is ⚠️ POSQuote (2019): "$34/month with Lightspeed processing and $64/month without" per extra terminal — [POSQuote](https://posquote.com/review/lightspeed-restaurant). It almost certainly reflects the older L-Series model and should not be used.
- No official TouchBistro price for the second or later POS licence was published. The number of licences included in the $69 figure is unclear.
- No published monthly-vs-annual price difference was found for either vendor's restaurant plans.

## 2. Feature-by-tier

### Takeaway
Lightspeed gates by tier. Starter is the in-house POS plus reporting and AI. Essential unlocks the guest channels (online, QR, pay-at-table) plus multi-location, advanced inventory, Pulse and Tasks. Premium adds only raw API access, hotel revenue centers and Tempo Alerts. Enterprise adds people: a dedicated team and a customer success manager (CSM). TouchBistro barely tiers its software. All POS features are in the $69 base ("no features are locked"), and almost every other module (KDS, inventory, labor, online ordering, reservations, loyalty, gift cards, marketing, profit management) is a quoted add-on.

### Cited Findings
**Lightspeed Restaurant US: official comparison table, read from the page's HTML check icons on 2026-12-11** — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)

| Feature | Starter $69 | Essential $189 | Premium $399 | Enterprise (quote) |
|---|---|---|---|---|
| Customizable POS, menu manager, floor plans | ✓ | ✓ | ✓ | per quote |
| Advanced Insights (reporting) | ✓ | ✓ | ✓ | |
| **Lightspeed AI** | ✓ | ✓ | ✓ | |
| Take out & delivery order mgmt (3rd-party delivery integration requires add-on) | ✓ | ✓ | ✓ | |
| Single-view reconciliation, pre-auth bar mode | ✓ | ✓ | ✓ | |
| Integrated payments | Default | Custom | Custom | |
| Lightspeed Tempo (service pacing) | — | ✓ | ✓ | |
| Tempo Alerts | — | Add-on | ✓ | |
| Online ordering | — | ✓ | ✓ | |
| Contactless ordering (tooltip: "also available on all plans as an add-on") | — | ✓ | ✓ | |
| Order & pay at table incl. QR (tooltip: add-on on all plans) | — | ✓ | ✓ | |
| Lightspeed Pulse mobile app | — | ✓ | ✓ | |
| Lightspeed Tasks (checklists) | Add-on | ✓ | ✓ | |
| Multi-location management | — | ✓ | ✓ | |
| Advanced inventory management (tooltip: add-on on all plans) | — | ✓ | ✓ | |
| Multiple revenue centers (hotels) | — | — | ✓ | |
| Raw API access | — | — | ✓ | |
| Lightspeed Reservations / reservation integrations | Add-on | Add-on | Add-on | |
| KDS | $30/screen/mo | $30/screen/mo | $30/screen/mo | |
| Pro Services (strategic planning, ongoing consultation, raw API) | — | available | available | |
| Personalized SW+HW package; unlimited launch & consultation; dedicated support team & CSM | — | — | — | ✓ |

- The headline bullets on all plans read: "Customizable experience, Best-in-class insights, Offline mode, 24/7 support". — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- Advanced inventory includes recipe costing. NerdWallet: "Lightspeed's $189-per-month Essential plan and up includes advanced inventory management"; the system lets you "track food waste, cost out recipes and compare margins". — [NerdWallet Lightspeed](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos); [NerdWallet TouchBistro](https://www.nerdwallet.com/reviews/small-business/touchbistro). The tooltip describes it as "Track, order, receive, prep and understand your inventory", which covers supplier ordering. — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- Staff scheduling and payroll come "only via third parties" at Lightspeed. — [NerdWallet Lightspeed](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
- Accounting is a paid add-on: "Lightspeed Accounting is a paid add-on to your Lightspeed Restaurant subscription and only available in select regions" (syncs to e.g. QuickBooks). The fallback is the Omniboost accounting integration. — [Lightspeed K-Series Help Center](https://k-series-support.lightspeedhq.com/hc/en-us/articles/1260806519370-Setting-up-Lightspeed-Accounting-2-0). NerdWallet criticizes this: "Accounting integrations are must-haves and shouldn't be considered 'add-ons.'" — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
- Third-party sources contradict the official table. POSUSA (2026-01-08) lists Tempo, online ordering and Pulse "on every plan". — [POSUSA](https://www.posusa.com/lightspeed-restaurant-pos-review/). SaaS Critique (2026-11-21) says all plans list raw API and multi-location. — [SaaS Critique](https://saascritique.com/reviews/lightspeed). Ginger (Sept 2026) says online ordering is an add-on on all plans. — [Ginger](https://www.gingerserve.com/guides/lightspeed-restaurant-pricing). The official HTML (above), Maple, Benvo and Chowbus agree that these features start at Essential, and API at Premium. — [Maple](https://maple.inc/blog/lightspeed-pos-pricing); [Benvo](https://benvo.io/compare/lightspeed); [Chowbus, Nov 2026](https://www.chowbus.com/blog/lightspeed-pos-reviews-pricing-asian-restaurants)
- EU tiers bundle differently [3RD-PARTY]. Basic €89 includes Lightspeed AI, Advanced Insights, Tempo, Benchmarks & Trends and Pulse. Core €159 adds QR order & pay, Tasks, inventory, gift cards & loyalty, and a customizable payment rate. Pro €249 adds click & collect, delivery and third-party online-order integration. Tableside, KDS, kiosk, reservations, staff/payroll, accounting, marketing automation, PMS and API are add-ons. — [KI-Syndikat, rechecked Nov 2026](https://www.ki-syndikat.de/tools/lightspeed-restaurant/); [La Caisse Idéale](https://www.lacaisseideale.fr/articles/lightspeed-avis)

**TouchBistro [OFFICIAL, checked 2026-12-11]**
- The FAQ says: "Point of Sale bundle starts at $69 per month and includes our full suite of POS software… including Tableside Ordering, Floor Plan & Table Management, Menu Management, Staff Management, and Reporting & Analytics – no features are locked or off-limits. For an additional cost, you can add on solutions such as a Kitchen Display System, Inventory Management, Online Ordering, Loyalty, Reservations, and more." — [TouchBistro pricing](https://www.touchbistro.com/pricing/)
- Reporting: "50+ cloud-based reports that update in real time". — [TouchBistro home](https://www.touchbistro.com/)
- The 13 add-ons listed, all "Get a Quote", are: Point of Sale, TouchBistro One, Payments, Customer Facing Display, Inventory Management, Labor Management ("Manage and schedule your team"), Kitchen Display System, Profit Management ("advanced back office solution"), Online Ordering, Reservations, Loyalty, Marketing ("on autopilot") and Gift Cards (digital/physical). — [TouchBistro pricing](https://www.touchbistro.com/pricing/)
- Online ordering charges no commission: "TouchBistro does not charge any commission fees on online orders". — [TouchBistro pricing FAQ](https://www.touchbistro.com/pricing/)
- Bundles by tier: Essentials = POS + payments + hardware. Custom = + "Additional FOH, BOH, and guest engagement solutions". — [TouchBistro pricing](https://www.touchbistro.com/pricing/)
- [3RD-PARTY] Labor Management covers "scheduling and forecasting; no native payroll listed". This comes from a competitor (Toast) comparison dated 2026-11-19. — [Toast blog](https://pos.toasttab.com/blog/on-the-line/toast-vs-touchbistro)
- [3RD-PARTY] Delivery: DoorDash Drive charges a flat fee per order. The DoorDash online-ordering integration charges 2.9% + $0.30 per order. — [Maple TouchBistro](https://maple.inc/blog/touchbistro-pos-pricing). Deliverect offers a two-way TouchBistro integration that needs its own subscription. — [Deliverect MX](https://www.deliverect.com/en-mx/integrations/touchbistro)
- [3RD-PARTY] Inventory is an add-on on every TouchBistro plan, whereas Lightspeed includes it from Essential. — [NerdWallet TouchBistro](https://www.nerdwallet.com/reviews/small-business/touchbistro)

### Inferences
- Lightspeed puts **revenue-generating guest channels** (online ordering, QR/pay-at-table) and **multi-unit control** (multi-location, inventory, Pulse) in the middle tier. Its top self-serve tier adds almost no operator features, only API and hotel revenue centers. That suggests Premium is aimed at hotels and integrators and is priced to push large accounts toward Enterprise and Pro Services.
- TouchBistro's "everything in POS, everything else is an add-on" model makes the base look complete. Back-of-house value (inventory, labor, profit management) is monetized separately, at prices that exceed the base.
- For an ERP whose differentiator is back-office depth (inventory, recipe costing, purchasing, staff), both references treat exactly those modules as premium or add-on. Including them in the top tier is a credible way to make it look rich against these competitors.

### Gaps
- No official Lightspeed or TouchBistro statement was found on multi-location management for TouchBistro by tier, on TouchBistro's native accounting integrations (which ones, and whether free), or on supplier ordering inside TouchBistro Inventory.
- "Priority support" is not marketed by either vendor as a tier feature beyond Lightspeed Enterprise (dedicated team + CSM) and Pro Services. Both claim 24/7 support on all plans.

## 3. Add-ons and their prices

### Takeaway
Lightspeed publishes only one add-on price, KDS at USD 30 per screen per month (≈MXN 596). All its other add-ons (Reservations, delivery, accounting, gift cards, PMS, Tasks/Tempo Alerts on lower tiers, Pro Services) are by quote. TouchBistro removed all add-on prices from its page. The last published figures (2024 page, repeated by Business News Daily in July 2026) were Online Ordering $50, Reservations $229, KDS $19, Gift Cards $25, Loyalty $99, Marketing $99 and Profit Management $330 per month.

### Cited Findings
**Lightspeed**
- [OFFICIAL] KDS costs "$30/screen per month" on every plan (≈MXN 596). — [Lightspeed pricing, 2026-12-11](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [OFFICIAL] Add-ons listed without prices: Delivery (sync menus with third-party apps, promotions), PMS Integration, Accounting, Gift Cards ("Talk to an expert"), Lightspeed Reservations and reservation integrations (all plans), Tasks (Starter), Tempo Alerts (Essential), and contactless ordering, pay-at-table and advanced inventory (add-on on all plans). Hardware add-ons: Customer Facing Display, Order Pickup Screen. — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [OFFICIAL] Pro Services: "dedicated, one-on-one support. Available on the Essential and Premium plans", covering strategic planning, ongoing consultation and raw API access. No price is shown. — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [3RD-PARTY] NerdWallet on undisclosed add-on pricing: "I just can't imagine there's that much variation in add-on pricing for them to not list a starting cost." — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
- [3RD-PARTY] ⚠️ Historical L-Series à-la-carte model (2019): "Basic add-ons $12/month" (CFD, KDS, Advanced Reporting, Self-Order Table Menu, eCommerce) and "Premium add-ons $39/month" (Accounting, Loyalty, Loyalty App, Self-Order Kiosk, Delivery Integration). — [POSQuote 2019](https://posquote.com/review/lightspeed-restaurant). Useful only as a precedent for a two-band add-on price list.
- [3RD-PARTY] Reference points for comparable competitor add-ons: Toast xtraCHEF (recipe costing) costs at least $179/month, and Square's recipe costing via a third party costs $99/month. — [NerdWallet Lightspeed](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)

**TouchBistro**
- [OFFICIAL] All 13 add-ons show "Get a Quote". — [TouchBistro pricing, 2026-12-11](https://www.touchbistro.com/pricing/)
- [3RD-PARTY] The last list prices TouchBistro printed (2024 page), per month: Online Ordering **$50 (≈MXN 994)**, Reservations **$229 (≈MXN 4,550)**, KDS **$19 (≈MXN 378)**, Loyalty **$99 (≈MXN 1,967)**, Marketing **$99 (≈MXN 1,967)**, Profit Management **$330 (≈MXN 6,557)**. — [Best4SMB, citing the 2024 TouchBistro page](https://bestforsmallbusiness.reviews/merchant-services/touchbistro/). Business News Daily (updated 2026-07-20) repeats these and adds **Gift Cards $25 (≈MXN 497)**. — [cited via Orderitto](https://orderitto.com/compare/touchbistro-pricing). ⚠️ These figures originate from 2024, so treat them as possibly outdated estimates.
- [3RD-PARTY] Reservations are "a flat monthly software fee", with no per-booking or per-cover charge. The KDS add-on carries installation fees, and its MicroTouch screens must be bought through TouchBistro. The Customer Facing Display price "varies with your POS license". — [Maple TouchBistro](https://maple.inc/blog/touchbistro-pos-pricing)

### Inferences
- If you add the ⚠️ 2024 TouchBistro add-on prices, a "full" single-site TouchBistro stack (POS $69 + online $50 + reservations $229 + KDS $19 + loyalty $99 + marketing $99 + gift cards $25 + profit mgmt $330) is about **USD 920/month (≈MXN 18,280)** before inventory, labor, hardware and processing. Profit Management alone (≈MXN 6,557) costs about 4× the ERP's top tier.
- The add-ons both vendors charge the most for are reservations, back-office profit or cost management, loyalty and marketing. KDS is cheap and per-screen. These are the modules whose inclusion in a top tier gives the most "perceived value per peso" against these references.

### Gaps
- No 2025–2026 official price was found for Lightspeed Reservations, Delivery, Accounting, Gift Cards, Loyalty, Tasks, Tempo Alerts or Pro Services. "Lightspeed Order Anywhere" and "Lightspeed Scheduling" do not appear as named add-ons on the current US restaurant pricing page. Scheduling is third-party per NerdWallet.
- No current (2025–2026) official TouchBistro add-on price was found, nor any price for Inventory Management, Labor Management or TouchBistro One licences.

## 4. Device/register limits per tier and pricing for extras

### Takeaway
In the US, Lightspeed prices plans per location and publishes no device allowance, apart from KDS at USD 30 per screen. In Europe it ties tiers to licence counts (1/2/3 licences) and charges €49 (≈MXN 1,058) per extra licence. TouchBistro bills per POS licence and per TouchBistro One licence, but publishes no per-licence price.

### Cited Findings
- [OFFICIAL] The US Lightspeed pricing table has no register or device count per plan. The only per-device line is "Kitchen Display System (KDS) $30/screen per month". — [Lightspeed pricing, 2026-12-11](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [3RD-PARTY] SaaS Critique calls Lightspeed's main limits "per-register pricing and feature tiers" (retail and restaurant combined). — [SaaS Critique](https://saascritique.com/reviews/lightspeed)
- [3RD-PARTY, reading official EU grid of 30 Oct 2026] Basic includes 1 licence (fixed or tablet POS; Tableside iPhone and KDS are paid options). Core includes 2 licences and Pro 3, each chosen among POS, Tableside or KDS. Extra devices cost "49 €/mois par caisse supplémentaire, quel que soit le plan". — [La Caisse Idéale](https://www.lacaisseideale.fr/articles/lightspeed-avis); [KI-Syndikat](https://www.ki-syndikat.de/tools/lightspeed-restaurant/)
- [OFFICIAL] TouchBistro's promotion requires "at least 3 TouchBistro POS licenses" and covers "TouchBistro POS licenses and TouchBistro One licenses". — [TouchBistro offer T&Cs](https://www.touchbistro.com/all-in-one-pos-us)
- [OFFICIAL] "TouchBistro offers hardware financing for venues with two or more terminals." — [TouchBistro pricing FAQ](https://www.touchbistro.com/pricing/)
- [3RD-PARTY] "The software pricing is tiered by number of licences." — [Business Expert UK](https://www.businessexpert.co.uk/payment-processing/touchbistro-review) ⚠️ (dated 2024-11-25 in metadata, content mentions 2026)
- [OFFICIAL] TouchBistro One is a handheld that combines ordering, payment and receipt printing, launched 11 Aug 2026 as a complement to the POS. — [TouchBistro press release](https://www.touchbistro.com/press-releases/touchbistro-launches-touchbistro-one-all-in-one-handheld-device-built-to-streamline-restaurants)

### Inferences
- The EU Lightspeed model (higher tier = more device licences included, flat per-device price beyond that) is a clean, transparent structure an ERP could copy. For example, the top tier could include N POS/KDS/handheld devices, with a flat MXN price per extra device. Lightspeed US monetizes KDS per screen, so including KDS screens in a top tier is a visible differentiator.

### Gaps
- No official US per-register price was found for either vendor in 2025–2026, nor how many POS devices the $69 TouchBistro base covers.

## 5. AI features 2025–2026 and tier placement

### Takeaway
Lightspeed launched "Lightspeed AI" (a conversational, "agentic" assistant) in January 2026 and puts it on **every** US restaurant tier, Starter included. Through 2026 it shipped saved AI charts and dashboards, menu-file import, AI in the Pulse mobile app, checklist (Tasks) insights, cross-location queries and remembered preferences. TouchBistro had no built-in AI assistant as of November 2026, per a competitor source. No TouchBistro AI product launch was found.

### Cited Findings
**Lightspeed**
- [OFFICIAL] Lightspeed AI launched on 2026-01-09 as "new conversational assistants within Lightspeed Retail and Lightspeed Restaurant", described as "bringing agentic artificial intelligence directly into the workflows". Example question: "which menu items are driving margin?". It complements "existing AI-powered tools like Benchmarks & Trends and AI-generated menu insights". The roadmap mentions "deeper automation across operations, service pacing, menu optimization". — [Lightspeed press release, 2026-01-09](http://lightspeedhq.com/news/lightspeed-commerce-launches-lightspeed-ai-a-new-ai-powered-intelligence-layer-for-retail-and-hospitality)
- [OFFICIAL] Tier placement: the "Lightspeed AI" row is checked on Starter, Essential and Premium. — [Lightspeed pricing, 2026-12-11](https://www.lightspeedhq.com/pos/restaurant/pricing/). The EU Basic €89 also includes Lightspeed AI and Benchmarks & Trends [3RD-PARTY]. — [KI-Syndikat](https://www.ki-syndikat.de/tools/lightspeed-restaurant/)
- [OFFICIAL] Capabilities on the AU product page (2026-10-23):
  - Ask about sales, staff, service pacing, shifts, locations and online-order performance.
  - "Optimise menu performance" by pinpointing items that aren't selling.
  - Save answers as Custom Charts/Dashboards.
  - "Upload an existing menu file and let Lightspeed AI structure your menu, from dishes to pricing."
  - Online-ordering insights covering upsell, delivery configuration and promotion setup.
  - Technical and setup help.
  - "Stay in control and review answers, recommendations or proposed changes before you act."
  — [Lightspeed AI hospitality page](https://www.lightspeedhq.com/au/pos/restaurant/ai)
- [OFFICIAL] Releases during 2026:
  - Jul 2026: AI surfaces operational issues from Tasks checklists across locations. — [Lightspeed press release, 2026-07-17](https://www.lightspeedhq.com/news/lightspeed-commerce-advances-unified-commerce-vision-with-new-ai-payments-fulfillment-and-operations-innovations)
  - Aug 2026: save AI charts to the dashboard. — [K-Series What's New Aug 2026](https://k-series-support.lightspeedhq.com/hc/en-us/articles/54972171065755-What-s-New-August-2026-Faster-payments-orders-and-insights)
  - Nov 2026: Lightspeed AI chat inside the Pulse app. — [K-Series What's New Nov 2026](https://k-series-support.lightspeedhq.com/hc/en-us/articles/57470575339931-What-s-New-November-2026-Lightspeed-AI-POS-KDS-and-more)
  - Dec 2026: cross-location queries ("rank top sellers, roll up metrics, and compare sales across venues"), available to "anyone with multi-location permissions", plus remembered user preferences. — [K-Series What's New Dec 2026](https://k-series-support.lightspeedhq.com/hc/en-us/articles/59534404254107-What-s-new-December-2026-Faster-table-payments-enhanced-floor-visibility-and-more)
- [OFFICIAL] The agent pulls Back Office report data into charts, answers support questions from the Help Center, and explains add-ons such as Pulse and Tasks. — [K-Series Help Center](https://k-series-support.lightspeedhq.com/hc/en-us/articles/42676619412251-Understanding-the-Back-Office-Lightspeed-AI-agent)
- [OFFICIAL] The general Lightspeed AI page was marked "In beta" in its January 2026 snapshot. — [Lightspeed AI page](https://www.lightspeedhq.com/pos/ai)
- [3RD-PARTY] Benchmarks & Trends compares your KPIs and menu prices with similar venues in your region. — [KI-Syndikat](https://www.ki-syndikat.de/tools/lightspeed-restaurant/)

**TouchBistro**
- [3RD-PARTY, competitor source, potentially biased] "TouchBistro has no comparable built-in AI assistant as of November 2026". The same source lists TouchBistro's AI Marketing as "None listed". — [Toast blog, 2026-11-19](https://pos.toasttab.com/blog/on-the-line/toast-vs-touchbistro)
- [OFFICIAL] TouchBistro's 2026 State of Restaurants report found that "87 per cent of operators now use AI, primarily for menu optimization (31 per cent), reservations/booking (30 per cent), and inventory management (30 per cent)", that 85% feel positive about AI, and that 29% use AI-powered voice ordering. — [TouchBistro press release, 2026-01-27](https://www.touchbistro.com/press-releases/s-restaurants-overcome-financial-strain-touchbistros-2026-state-of-restaurants-report-reveals-double-digit-profit-margins-and-tech-driven-resilience)
- [3RD-PARTY] Third-party AI phone-ordering vendors sell TouchBistro integrations, for example from $99/month. — [MasalaVoice (vendor page)](https://www.masalavoice.com/compare/touchbistro-review)

### Inferences
- At Lightspeed, a basic conversational AI is **table stakes, not a top-tier differentiator**: it is included at USD 69. AI becomes tier-dependent indirectly, through the data it can reach. Cross-location AI needs multi-location (Essential+), and Tasks insights need Tasks (Essential+ or a Starter add-on). An ERP could mirror this: basic AI Q&A in every tier, with multi-location AI, forecasting, purchasing suggestions and action-taking AI in the top tier.
- TouchBistro's lack of AI is a visible gap. Its own survey shows operators want AI for menu optimization and inventory, which are exactly the ERP back-office areas.

### Gaps
- No 2025–2026 official TouchBistro AI product announcement was found. TouchBistro's absence of AI is sourced only from a competitor (Toast).
- No evidence was found of AI forecasting (sales or labor demand) inside Lightspeed Restaurant. Forecasting appears only in Lightspeed Retail Plus. — [SaaS Critique](https://saascritique.com/reviews/lightspeed)

## 6. Contract terms, onboarding fees, hardware, free trials

### Takeaway
Both vendors use quote-defined fixed terms that renew automatically, with no early exit. Lightspeed requires 90 days' written notice to cancel and ties hardware discounts to 24 months of Lightspeed Payments. TouchBistro requires 30 days' notice, its reported terms run 12/24/36 months, and its promotions require 24 months, at least 3 licences and minimum payment volume. Lightspeed charges setup and installation fees. Neither offers a self-serve free trial in the US. Free months are a promotion lever instead.

### Cited Findings
**Lightspeed**
- [3RD-PARTY summarizing the official Service Agreement, updated 2026-02-26] — [Maple](https://maple.inc/blog/lightspeed-pos-pricing)
  - The order form sets the initial term.
  - The agreement auto-renews for the same length.
  - Cancelling needs written notice 90 days before the end of terms longer than 90 days.
  - Early exit costs the remaining recurring fees, unpaid one-time fees, and the gap between list price and any discount received.
  - Fees can change on 30 days' notice.
  - On-site installation is quoted as an estimate. Cancelling an installation with less than 48 hours' notice incurs a fee.
  - Discounted or free hardware requires Lightspeed POS + Lightspeed Payments for ≥24 months, starting payments within 30 days, and a minimum daily average of 100 in local currency processed. Otherwise you owe the hardware value plus shipping.
- [3RD-PARTY] NerdWallet on terms and fees:
  - "POS hardware promotions require a two-year contract at minimum. Otherwise, software subscriptions are month-to-month."
  - Lightspeed "Charges setup fees".
  - The 90-day notice is "longer than competitors like Toast and Touch Bistro".
  - Users report price increases after the initial term.
  — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
- [3RD-PARTY] Hardware prices (NerdWallet, 2026-10-15):
  - Mobile Tap reader **$69 (≈MXN 1,371)**
  - iPad stand **$169 (≈MXN 3,358)**
  - Smart Terminal with printer **$399 (≈MXN 7,928)**
  - Lightspeed Lite Server for backup/offline **$549 (≈MXN 10,909)**
  — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
  - Conflict: the official page advertises "Offline mode" as a headline feature on all plans. — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
  - The official hardware page prints no prices. Its iPad kit excludes the iPad and the payment terminal. — [Maple](https://maple.inc/blog/lightspeed-pos-pricing); [Chowbus](https://www.chowbus.com/blog/lightspeed-pos-reviews-pricing-asian-restaurants)
- [3RD-PARTY] "Lightspeed has no free plan. Its pricing pages invite a demo rather than show a self-serve free trial." — [SaaS Critique](https://saascritique.com/reviews/lightspeed)
- [OFFICIAL] There is a time-limited "setup account" during onboarding, extendable once. Onboarding sessions run with a Launch Coordinator or product specialists. — [K-Series Getting started FAQ](http://k-series-support.lightspeedhq.com/hc/en-us/articles/1260805896290-Getting-started-FAQ)
- [3RD-PARTY] Users praise "24/7 support, one-on-one onboarding and dedicated account managers". — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)

**TouchBistro**
- [3RD-PARTY] "The contract length is specified in the quote and is automatically renewed unless 30 days' prior notice of cancellation is given. In most cases, you can't terminate the contract early." — [NerdWallet TouchBistro](https://www.nerdwallet.com/reviews/small-business/touchbistro)
- [3RD-PARTY citing TouchBistro's published terms] — [Best4SMB, re-checked 2026-12-07](https://bestforsmallbusiness.reviews/merchant-services/touchbistro/)
  - Terms of 12, 24 or 36 months are reported. A 3-year term renews for another 3 years.
  - There is no right to leave early. The "Default Amount" equals the remaining software and hardware fees, plus, since March 2026, the processing fees TouchBistro expected to earn, plus clawback of incentives.
  - Late interest is up to 2% per month. Prepaid fees are non-refundable.
  - Fees can rise on 30 days' notice.
  - Disputes go to arbitration in Toronto.
  - Financed or discounted iPads can be disabled remotely on default.
  - A $400 rebate offer requires a 2-year commitment.
- [OFFICIAL] Current promotion (eligible 27 Oct – 31 Dec 2026): "3 months free TouchBistro POS licenses and TouchBistro One licenses, plus up to 40% off your TouchBistro POS licenses for the rest of your contract term". It requires TouchBistro Payments, a minimum monthly GPV, at least 3 POS licences and a minimum 24-month contract. — [TouchBistro offer T&Cs](https://www.touchbistro.com/all-in-one-pos-us). The pricing-page banner seen in search snapshots read "Black Friday offer Get 4 months FREE", and other snapshots read "Get 3 months FREE". — [TouchBistro pricing](https://www.touchbistro.com/pricing/). The two official messages conflict on 3 vs 4 months.
- [OFFICIAL] 24/7 phone and email support, including holidays, at no additional cost. Software updates are free. Hardware financing is available for 2+ terminals. — [TouchBistro pricing FAQ](https://www.touchbistro.com/pricing/)
- [3RD-PARTY] TouchBistro hardware is quote-based. — [NerdWallet TouchBistro](https://www.nerdwallet.com/reviews/small-business/touchbistro). The card reader must be bought from TouchBistro. — [Best4SMB](https://bestforsmallbusiness.reviews/merchant-services/touchbistro/). Advanced installation and training carry unpublished fees. — [Business Expert UK](https://www.businessexpert.co.uk/payment-processing/touchbistro-review) ⚠️
- [3RD-PARTY] A "30-day free" TouchBistro trial is claimed by a July 2025 Mexican roundup. — [PreHeated](https://thepreheated.com/empresas-de-software-de-punto-de-venta-para-restaurantes). ⚠️ This was not confirmed on current official pages and is likely outdated.

### Inferences
- Lock-in (multi-year auto-renewing terms, clawback of discounts, payment-volume minimums) is a core part of both vendors' economics. That is the main complaint in reviews, for TouchBistro especially. A Mexican ERP could position month-to-month or annual terms with no penalty, plus transparent onboarding pricing, as a differentiator.

### Gaps
- Exact onboarding or setup fee amounts were not found for either vendor.
- No current official confirmation was found of whether Lightspeed K-Series still needs the $549 Lite Server for offline mode. NerdWallet's mention may be legacy.

## 7. What differentiates the top tier and which upsell levers they use

### Takeaway
Lightspeed's top tiers sell **openness, scale and people** rather than more POS features: raw API access, hotel revenue centers and Tempo Alerts on Premium; Pro Services (strategy, consultation, API) on Essential and Premium; and, on Enterprise, a personalized hardware+software package, unlimited launch and consultation, and a dedicated support team with a CSM. Both vendors' strongest upsell levers are payments (rates, penalties, GPV-conditioned discounts), per-device fees and quote-only add-ons. TouchBistro adds bundling (hardware+payments) and time-limited free months.

### Cited Findings
- [OFFICIAL] Premium is the only self-serve tier with "Raw API access", "Multiple revenue center support for hotels" and "Tempo Alerts" included (Tempo Alerts is an add-on on Essential). — [Lightspeed pricing, 2026-12-11](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [OFFICIAL] Enterprise: "Personalized software and hardware package; Unlimited launch and consultation services; Dedicated support team and customer success manager". — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [OFFICIAL] Pro Services, "Available on the Essential and Premium plans": strategic planning, ongoing consultation, raw API. — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/)
- [OFFICIAL] Payment-rate tiering: Starter "Default", Essential/Premium "Custom". — [Lightspeed pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/). [3RD-PARTY] The outside-processor fee is $200 to $1,000+ per month. — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
- [3RD-PARTY] NerdWallet on the tier jump: "If you want access to basics like online ordering, though, you'll need to upgrade to Lightspeed's $189-per-month Essential plan." — [NerdWallet](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)
- [OFFICIAL] Lightspeed positions itself at the high end: "Over 200 Michelin-starred restaurants rely on Lightspeed", about 146K locations worldwide (all verticals) and "over 100 countries". — [Lightspeed Restaurant](https://www.lightspeedhq.com/restaurant)
- [OFFICIAL] TouchBistro levers:
  - "Best Value – Hardware Included" Essentials bundle.
  - Custom Setup bundling of FOH/BOH/guest tools.
  - 13 quote-only add-ons.
  - Free months and up to 40% off licences, conditional on TouchBistro Payments, GPV, 3+ licences and 24+ months.
  — [TouchBistro pricing](https://www.touchbistro.com/pricing/); [TouchBistro offer T&Cs](https://www.touchbistro.com/all-in-one-pos-us)
- [3RD-PARTY] TouchBistro scale: about 16,000 restaurant locations, against Toast's 189,000. — [Toast blog (competitor)](https://pos.toasttab.com/blog/on-the-line/toast-vs-touchbistro)
- [3RD-PARTY] Reviewers repeatedly criticize opacity. TouchBistro: "Quote-based pricing makes it hard to compare". — [NerdWallet TouchBistro](https://www.nerdwallet.com/reviews/small-business/touchbistro). Lightspeed: "Expect to Pay for Add-Ons". — [NerdWallet Lightspeed](https://www.nerdwallet.com/business/software/reviews/lightspeed-restaurant-pos)

### Inferences
Possible ways to strengthen the ERP's MXN 1,700 top tier, drawn from the patterns above:
1. **Include what references sell as add-ons or upper tiers:** advanced inventory with recipe costing and supplier ordering (Lightspeed Essential+, TouchBistro add-on), multi-location console, online ordering/QR without commission, KDS screens (Lightspeed $30 per screen), accounting/CFDI integration (a paid add-on at Lightspeed, criticized by NerdWallet), and staff scheduling (third-party at Lightspeed, add-on at TouchBistro).
2. **Copy Lightspeed's "openness + people" top-tier pattern** at a Mexican price point: API access or webhooks, a named onboarding specialist or account manager, priority (WhatsApp/phone) support, and quarterly business reviews (a light version of "Pro Services").
3. **AI:** basic AI Q&A in all tiers is now market standard (Lightspeed Starter). Reserve multi-location AI, menu-engineering recommendations, purchase or forecast suggestions and actions with confirmation for the top tier.
4. **Device allowances per tier**, as in Lightspeed EU (1/2/3 licences, flat price per extra device), to give the top tier a concrete, countable advantage.
5. **Transparent pricing and no long lock-in**, a counter-position to the main complaints against both references.
6. Price headroom: even after improvements, MXN 1,700 (≈USD 86) stays below Lightspeed Essential (≈MXN 3,755) and close to TouchBistro's base plus one add-on. A later top-tier price increase, or a fourth "Enterprise/Corporativo" quote tier with a CSM, has room against these references.

### Gaps
- No public data was found on what share of Lightspeed or TouchBistro customers buy each tier, or on add-on attach rates.

## 8. Presence in Mexico / Latin America (brief note)

### Takeaway
Lightspeed has a Spanish-language Mexico site and historically sold restaurant POS in Mexico and Latin America through partners (Ambit in Mexico, plus partners in Colombia, Costa Rica, El Salvador and elsewhere), with CFDI e-invoicing via Ambit. The MX pages are old and the MX pricing page is empty, so active local selling is uncertain ⚠️. TouchBistro says it "primarily serves Canada, U.S., and Mexico" and once partnered with EVO Payments México, but its own payments product is US-only and no current Mexican pricing was found ⚠️.

### Cited Findings
- [OFFICIAL] ⚠️ Lightspeed MX home page (metadata published 2015): "¡Estamos creciendo en Latinoamérica! Ahora podrás utilizar nuestros servicios a través de diferentes socios Lightspeed en México, Colombia, Costa Rica, El Salvador, Panamá, Ecuador, República Dominicana, Perú y Chile". The listed partners are Ambit (México), Colombeia, AGTech, EJJE and WebPOS Online. — [Lightspeed MX](https://www.lightspeedhq.com/mx)
- [OFFICIAL] ⚠️ Lightspeed MX restaurant page: "Lightspeed Resto incorpora facturación 3.3 con Ambit", covering CFDI catalogs, a self-invoicing portal and automatic global invoices and credit notes. — [Lightspeed MX restaurant](https://www.lightspeedhq.mx/pos/restaurant)
- [OFFICIAL] The Lightspeed MX restaurant pricing page (metadata modified 2016-11-15) rendered only navigation (including a "Prueba Gratis" link) and showed no plans or prices on 2026-12-11. — [Lightspeed MX pricing](https://www.lightspeedhq.mx/pos/restaurant/pricing/)
- [3RD-PARTY] Deliverect lists Mexico among the supported countries for its Lightspeed integration. — [Deliverect MX – Lightspeed](https://www.deliverect.com/en-mx/integrations/lightspeed). It also offers a TouchBistro integration on its Mexico site. — [Deliverect MX – TouchBistro](https://www.deliverect.com/en-mx/integrations/touchbistro)
- [3RD-PARTY] A July 2025 Mexican roundup says Lightspeed "está disponible en México con soporte en español" and quotes USD 189 to 399 per location. It also says TouchBistro "se ha asociado con EVO Payments México" and starts at $69/month. — [PreHeated, 2025-07-22](https://thepreheated.com/empresas-de-software-de-punto-de-venta-para-restaurantes) (partnership date not given ⚠️)
- [OFFICIAL] ⚠️ TouchBistro: "TouchBistro primarily serves the Canada, U.S., and Mexico markets, but its POS system is available globally and used in more than 100 countries… some add-on features are unavailable outside of North America." The same post lists Lightspeed regional availability as "CAD, U.S, MX, Europe, Australia, New Zealand, and South Africa". — [TouchBistro blog](https://www.touchbistro.com/blog/touchbistro-vs-lightspeed) (first published 2020-08-25, retitled 2026)
- [OFFICIAL] "TouchBistro Payments is currently available for our U.S customers only." — [TouchBistro Payments](https://www.touchbistro.com/touchbistro-payments/)

### Inferences
- The Ambit page references CFDI 3.3, which was superseded by CFDI 4.0 (mandatory since 2023, as far as I know). That supports the view that Lightspeed's Mexican localization content is stale.
- Neither vendor shows evidence in 2025–2026 of investing in Mexico-specific pricing, MXN billing, local payments or SAT compliance. A Mexican ERP with native CFDI 4.0, MXN pricing and local payment and delivery integrations faces these brands mainly as aspirational references, not as active local price competitors.

### Gaps
- No 2025–2026 confirmation was found of active Lightspeed partners in Mexico (Ambit's current status), Lightspeed MXN pricing, current TouchBistro sales or support operations in Mexico, or the status of the EVO México partnership.
- Lightspeed L-Series (legacy) still shows an operational status page as of 6 Dec 2026. — [Statusfield](https://statusfield.com/services/lightspeed/lightspeed-restaurant-l-series). No official end-of-sale or migration notice was found. The current US pricing page sells only the K-Series product line.
