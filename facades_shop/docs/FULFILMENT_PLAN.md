# FAÇADES fulfilment plan (researched 10 December 2026)

## Recommendation

**Launch with Printful's Shopify app and its Enhanced Matte Paper Poster at 11 × 17 in.** It costs $11.01 per print plus $4.99 US shipping (+$0.40 for each extra item in the order). That is **$27.39 profit (61%) on a $45 print** and **$130.56 (62%) on the $210 set** after Shopify Payments fees. You buy no printer, paper or tubes. Shopify sends orders to Printful automatically, and Printful sends tracking back to Shopify. 11 × 17 is a stock size, so the artwork needs no re-cropping. Printful lists it as giclée on 189 gsm archival matte paper with pigment inks, shipped rolled in a tube. Its 2–5 business days of production plus 3–4 days of shipping fits the promise already on the site.

Self-printing no longer earns more on a single print, because 2026 USPS Ground Advantage rates rose. It now makes about $26.56 before your time and the cost of a printer. **At scale (25+ orders a month), stay on Printful** for single prints and add **framed prints at $95** (Printful 12 × 18, black, red oak or white). If you buy a pigment printer, consider moving the six-print set to a signed, self-printed edition.

**Blocker:** the 300 dpi masters (`facades_print_masters/`) **do not exist** anywhere under `ARGD 4190 /`, and neither does the p5.js source for the six posters. The largest files are 2000 × 3091 px, about 182 ppi at 11 × 17. That clears Printful's 150 dpi floor but not the 300 dpi it recommends. Re-export 3300 × 5100 px masters before the first sale (see section 4).

---

## 1. Partner comparison

Prices were checked on 10 Dec 2026 unless noted. "n/v" means the figure is not public or I couldn't verify it without an account.

| | **Printful** | **Prodigi** | **Gelato** | **Printify** | **theprintspace / creativehub** | **FinerWorks** | **Lumaprints** | **Self-print (Epson pigment)** |
|---|---|---|---|---|---|---|---|---|
| 11 × 17 in offered? | **Yes**, stock size (variant 48494) | n/v. Product page lists 11×14, 12×16, 16×24 etc.; 11×17 not shown | n/v. Inch sizes include 12×18 | Probably (Sensaria lists 47 sizes); n/v | **Yes**, "any size" custom; A3 and 12×18 are stock | Custom sizes; 11×17 not listed | Custom sizes (order page) | Yes, on 13×19 sheet, trimmed |
| Paper | Enhanced Matte, 189 gsm, 10.3 mil, Japanese stock; giclée, pigment inks | Enhanced Matte Art 200 gsm; Hahnemühle papers too | Museum 250 gsm matte, Premium 200 gsm, Classic 170 gsm | 175 gsm (Sensaria, US) / 189 gsm (Printify Choice) | Giclée (Hahnemühle range), C-type | Hahnemühle Photo Rag etc. | Smooth matte, hot/cold press, Somerset Velvet | Epson Velvet Fine Art 260 gsm cotton |
| Base cost, unframed | **$11.01** (11×17); $11.62 (12×18); $11.25 (A3) | ~ $14 A3 (secondary source, Sep 2025); login for exact | n/v (login); 12×18 170 gsm cited at $6.49 | from $5.15 (all sizes); 12×18 ~$7.46 (undated secondary) | $23.19 A3, $26.77 12×18 giclée (excl. VAT, US invoices carry no VAT) | n/v; 11×14 Photo Rag listed at $25 | n/v | ~ $8.42 materials (see §2) |
| US shipping | $4.99 first, +$0.40 each extra; +$0.40 holiday surcharge 15 Oct 2026–17 Jan 2027 | $9.29 first, +$0.39 each extra (12×18 poster, via Printify's Prodigi table) | n/v | n/v per provider | DHL Express; rate at checkout (help page shows $16.75 US) | Economy tube from $7.95; Ground $16.95 + 10% | n/v | $7.33–8.95 (< 1 lb, commercial) |
| Production + transit | 2–5 days + 3–4 days | 24–72 h production + ~6–9 days (secondary) | Local network, n/v | Varies by provider | 1–3 days dispatch + DHL | 1–3 days + 3–7 economy | n/v | Your schedule + 2–5 days USPS |
| Rolled or flat | Rolled, triangular tube | Rolled above A4 (US) | n/v | Varies | n/v | Tube or box | n/v | Rolled, 3 × 18 in tube |
| Frames | Black, red oak, white; 12×18 **$32.77**, with mat $38.44; no 11×17 frame | Yes; A3 framed ~ $25 (secondary, Sep 2025) | Wood/metal frames, n/v | Framed vertical poster (Roma Imaging), n/v | $130 (A3) – $177 (12×18) traditional | 200+ mouldings | Yes | Buy and pack yourself |
| Framed shipping | $10.89 (≤16×16) or $14.49 (16×20–18×24) first, +$4.50/4.95 | n/v | n/v | n/v | n/v | $29.95+ 2-day | n/v | n/a |
| Shopify app auto-routes orders? | **Yes**: auto-import, optional manual confirm, tracking synced back | Yes (official app) | Yes | Yes | Yes ("automatically fulfilled") | App transmits orders | n/v | No, all manual |
| Set of six in one package? | Yes. Flat-rate "additional item" pricing; same-size posters normally ship together | Yes ($0.39 add-on implies one parcel) | n/v | Only if same provider | Shipping charged once per order | Yes | n/v | Yes, one 3 in tube |

**Why Printful:** it is the only partner with a published, exact **11 × 17** price on archival matte, and it has the lowest landed cost ($16.00). Its app is the most hands-off. Prodigi's paper is a little heavier, but shipping costs about $4.30 more and prices need a login. theprintspace is the true giclée option, but costs about 2× more before DHL shipping. Gelato and Printify hide exact prices behind a login, and their paper varies by provider.

**Correction to `docs/PRICING.md`:** Printful *does* now offer 11 × 17 ($11.01). That doc also put self-print postage at $5–7.50. The real 2026 commercial Ground Advantage rate for a tube under 1 lb is $7.33–8.95, before the holiday surcharge.

---

## 2. Self-printing, checked

| Item (per single print) | Cost | Source / note |
|---|---|---|
| Epson Velvet Fine Art 13×19, 260 gsm | $3.43–3.90 | $68.50–78 per 20 sheets at retailers (Dec 2026) |
| Pigment ink, 13×19 (matte black) | ~$1.94–2.40 | Red River test: $1.94 at $41.99/cartridge (Feb 2021). Allow for higher current cartridge prices |
| Tube 3 × 18 in white, with caps (Uline S-910) | $1.92 (25-pack) | Uline, cached Aug 2026 |
| Glassine/tissue, label, tape | ~$0.40 | estimate |
| USPS Ground Advantage, commercial, < 1 lb, from Athens GA (zones 1–9) | **$7.33–8.95** (use $8.41, zone 6) | USPS Notice 123, effective 4 Oct 2026, incl. temporary holiday prices. Base rates are about $0.40–0.55 lower after 17 Jan 2027 |
| **Total delivered** | **~ $16.83** | + $1.61 card fee = $18.44 → **$26.56 profit at $45** |

- **Weight:** an 11 × 17 sheet at 260 gsm weighs about 31 g. A 3 × 18 in, 0.070 in tube weighs about 270 g (0.6 lb). A single print is about 11–12 oz, under 1 lb. Six sheets in the same tube come to about 16–17 oz, which lands in the 2 lb tier ($8.39–13.42; use $12.13). Weigh the set: a lighter 0.060 in tube may bring it under 1 lb.
- The 17 in sheet fits an 18 in tube. Parcels over 22 in pay a $4.50 surcharge, so don't use a longer tube.
- **Time per order:** about 15–25 minutes hands-on: printing (6–8 min unattended), at least 30 min drying, trimming, sleeving, rolling, buying the label in Shopify, and a USPS pickup or drop-off. Add printer upkeep and misprints (budget 1 spoiled sheet in 10).
- **Prerequisite:** a 13 in or wider **pigment** printer (e.g. Epson SureColor P700/P900). On a dye-ink printer, "archival" on the site is not accurate. The printer is a four-figure purchase, not included above.

---

## 3. Margins

The Shopify Payments fee on Basic is 2.9% + 30¢: $1.61 on $45, $6.39 on $210, $3.06 on $95. Sales tax is collected on top and passed through, so it's excluded. The Shopify plan ($39/mo monthly, $29/mo yearly) is a fixed cost, not per unit: at 10 orders a month it adds about $3–4 per order.

| Setup | Sale | Product cost | Shipping | Fee | **Profit** | **Margin** |
|---|---|---|---|---|---|---|
| **Printful, 1 print (launch)** | $45 | $11.01 | $4.99 | $1.61 | **$27.39** | **60.9%** |
| Printful, 1 print, holiday (+$0.40) | $45 | $11.01 | $5.39 | $1.61 | $26.99 | 60.0% |
| **Printful, set of 6 (launch)** | $210 | $66.06 | $6.99 ($4.99 + 5 × $0.40) | $6.39 | **$130.56** | **62.2%** |
| Self-print, 1 print | $45 | $8.42 | $8.41 | $1.61 | $26.56 | 59.0%, before your time and the printer |
| Self-print, set of 6 | $210 | $38.92 (6 × $6.10 + $2.32 tube) | $12.13 | $6.39 | $152.56 | 72.6%, before about 45 min of your time |
| Prodigi, 1 print (est., A3 ~ $14) | $45 | ~$14.00 | $9.29 | $1.61 | ~$20.10 | ~45%, verify in dashboard |
| theprintspace, A3 giclée | $45 | $23.19 | ~$16.75 | $1.61 | ~$3.45 | ~8%, not viable at $45 |

**Scale setup:** stay on Printful for all single prints and framed prints. If set orders reach about 10 a month and you own a pigment printer, a **signed, numbered, self-printed set** earns about $22 more per set and gives you a real point of difference. Otherwise keep the set on Printful too.

---

## 4. Framed option (proposal)

Printful has no 11 × 17 frame, so the framed product is **Printful's Enhanced Matte Paper Framed Poster, 12 × 18 in**, in black, red oak or white ayous wood. The frame is 0.75 in thick, with an acrylic front and hanging hardware.

| | Cost | Ship (US, first item) | Holiday | Total cost | Price for 45% margin | **Recommended price** | Profit | Margin |
|---|---|---|---|---|---|---|---|---|
| Framed 12×18 | $32.77 | $14.49 (conservative: medium framed tier; may be $10.89) | $0.40 | $47.66 | $92.05 | **$95** | $44.28 | **46.6%** (50.6% if the $10.89 tier applies) |
| Framed with mat 12×18 | $38.44 | $14.49 | $0.40 | $53.33 | $102.93 | **$110** | $53.18 | 48.3% |
| Optional: framed set of 6 | $196.62 | $14.49 + 5 × $4.95 = $39.24 | $0.40 | $236.26 | $454.05 | **$495** | $244.08 | 49.3% |

- Add these as a second variant option, **Format: Unframed 11 × 17 / Framed 12 × 18 (black, oak, white)**. The unframed variant stays at $45.
- Free shipping still applies, because the framed shipping cost is built into the $95.
- Update the FAQ line "any 11 × 17 frame" to add "or buy it framed".
- Order one framed sample first. Framed 12 × 18 shipping uses Printful's framed table, so confirm the tier on the sample invoice.

---

## 5. File work needed

| Need | Status |
|---|---|
| 300 dpi masters 3300 × 5100 px | **Missing.** `facades_print_masters/` is not anywhere under `/Users/dylanriegert/Desktop/ARGD 4190 /`, and no p5.js source for the posters was found there (the poster footer gives seed 1670 for Charleston). Re-render from the sketch at 3300 × 5100 (e.g. `pixelDensity()` or a scaled canvas), or rebuild in your layout app. As a stopgap only, the 2000 × 3091 files print at about 182 ppi: acceptable for the flat-colour street, soft on the small type. |
| Colour profile | Current files are sRGB IEC61966-2.1. Keep sRGB for every partner (Printful's stated recommendation). Do not convert to CMYK. |
| Bleed | Not needed for Printful posters. Upload at exact trim size; the cream background runs to the edge and text sits about 0.5 in in, which is inside safe areas. Don't export with "Save for Web" (it drops to 72 dpi). |
| Re-crop for 11 × 17 (Printful unframed) | **None.** The artwork is already 11 × 17 (ratio 1.5455). |
| 12 × 18 (framed, Prodigi, Gelato) | Don't crop: place the 11 × 17 art **centred, unscaled, on a 12 × 18 cream canvas** (0.5 in cream margin all round). Sample the background colour from each poster's edge. |
| A3 (theprintspace, Prodigi) | Ratio 1.414 ≠ 1.545: scale to 16.54 in tall (10.70 in wide) and pad the width with cream. |
| Text on the poster | The footer reads "Designed & **printed** by Dylan Riegert". With print-on-demand that's not literally true. Consider "Designed by Dylan Riegert" on POD masters, and keep "printed by" for a self-printed signed edition. |

**Exact pixel dimensions (300 ppi, sRGB, JPEG max quality or PNG):**

| Partner / product | Size | Pixels (W × H) |
|---|---|---|
| Printful poster (launch) | 11 × 17 in | **3300 × 5100** |
| Printful framed poster | 12 × 18 in | **3600 × 5400** (art 3300 × 5100 centred) |
| Prodigi / Gelato / Printify | 12 × 18 in | 3600 × 5400 |
| Gelato (metric) | 30 × 45 cm | 3543 × 5315 |
| theprintspace / Prodigi | A3 297 × 420 mm | 3508 × 4961 |
| theprintspace custom | 11 × 17 in | 3300 × 5100 |
| Self-print (Epson driver native 360 ppi, optional) | 11 × 17 in | 3960 × 6120 |

---

## 6. Shopify shipping settings (free US shipping)

**Settings → Markets:** keep only **United States** active. Deactivate International.

**Settings → Shipping and delivery:**

1. **Shipping origin:** your Athens, GA address. This is used for tax and for self-shipped labels. Printful ships from its own US facilities and is unaffected.
2. **General shipping rates → Manage:**
   - Delete every zone except one: **Domestic, United States** (all 50 states + DC).
   - Delete the default "Standard" / "Express" rates in that zone.
   - **Add rate → Use flat rate:** type **Custom**. Rate name: `Free US shipping, tracked (prints in 2–5 business days, arrives 3–6 days later)`. Price: **$0.00**. No conditions.
   - Leave **only this one rate**. No international zone, and no "Rest of world".
3. **Custom shipping rates / profiles:** none. Framed variants use the same free rate.
4. **Packages → Add package** (used for weights and any labels you buy yourself):
   - Type **Box**, name `Poster tube 3×3×18`, **18 × 3 × 3 in**, weight **0.6 lb**. Set as **default**.
   - Second package for framed (only if you ever self-ship): Box 20 × 14 × 3 in, 3 lb.
5. **Local delivery / Pickup:** off.
6. **Product weights** (Products → variant → Shipping: "This is a physical product" ✔):
   - Single print, unframed: **0.1 lb** (the shipped weight with tube comes from the package)
   - The complete series (6): **0.45 lb**
   - Framed 12 × 18: **2.5 lb** (replace with the weight on Printful's product page once synced)
7. **Settings → Notifications → Shipping confirmation:** leave it on. Shopify emails the tracking link when Printful marks the order fulfilled.
8. **Printful app → Settings → Shipping:** don't enable Printful live rates at checkout. The $0 Shopify rate is the only one the customer sees. You pay Printful's $4.99 behind the scenes.

---

## 7. First-order runbook (Printful launch)

**Once, before launch**
1. In the Printful dashboard, add a billing card. **Settings → Orders → turn on "Manual order confirmation"** for the first ~10 orders, so nothing prints until you check it.
2. Create the seven products from Printful's app (**Product templates → Enhanced Matte Paper Poster 11×17**). Upload the 3300 × 5100 masters and push them to Shopify. Keep titles and prices matching `data/site.json`. For the set, make one Shopify product with six Printful line items (one per city) on a single variant.
3. Branding: add the shop name and logo to the Printful packing slip and set the return address to Printful's default. Optionally add a pack-in card ($0.70-ish per order; check the current price).
4. Order one sample print (and one framed sample if offering frames). Check the colour and photograph it.

**Per order**
1. **Shopify email "[FAÇADES] Order #1001 placed"** → open the order in Shopify admin. Check the **Fraud analysis** box, the shipping address (US only, apartment number present), and that payment is **Paid**.
2. **Printful dashboard → Orders.** The order has been imported as **On hold / Draft** (manual confirmation). Open it and check:
   - each line maps to the right city file (thumbnail), size **11×17**, quantity;
   - the set shows six different posters;
   - shipping method **Flat rate**, and the cost (≈ $16.00 single / $73.05 set; +$0.40 until 17 Jan 2027).
3. Click **Confirm order**. Printful charges your card. Status changes to **Pending → In production**, then to **Fulfilled** in 2–5 business days.
4. **Nothing to do while it prints.** If the customer emails to change the address, edit it in Printful *before* it's in production, or cancel and re-place.
5. When Printful ships, it sends tracking to Shopify, which marks the order **Fulfilled** and emails the customer the **shipping confirmation with the tracking link**. Check that the order in Shopify shows the tracking number.
6. **After delivery (3–6 days):** if the customer reports damage or a misprint within 30 days, as your FAQ promises, ask for a photo. File it in **Printful → Orders → Report a problem** (check Printful's current claim window). Printful reprints free for its own faults. Otherwise send a replacement as a new $0 Printful order.
7. **Bookkeeping:** note the Printful invoice total against the Shopify order (a spreadsheet column is enough) for margin tracking and taxes.
8. After about 10 clean orders, turn **Manual order confirmation off**, so orders go to print automatically.

---

## Sources (accessed 10 Dec 2026 unless noted)

- Printful catalog API, poster sizes and prices (variants 48494 11×17 $11.01, 3876 12×18 $11.62, 48504 A3 $11.25): https://api.printful.com/products/1
- Printful framed poster prices (12×18 $32.77; with mat $38.44): https://api.printful.com/products/2, https://api.printful.com/products/795
- Printful product page: https://www.printful.com/custom/wall-art/posters/enhanced-matte-paper-poster-in
- Printful shipping rates, production time, holiday surcharge: https://www.printful.com/shipping
- Printful giclée (enhanced matte, pigment inks): https://www.printful.com/giclee-printing
- Printful print-file guidance (sRGB, 150–300 dpi): https://help.printful.com/hc/en-us/articles/28491464259740-How-should-I-prepare-my-print-file-for-the-best-results, https://www.printful.com/blog/how-to-create-perfect-printfile
- Prodigi Enhanced Matte Art (200 gsm, rolled above A4, 24–72 h): https://www.prodigi.com/products/prints-and-posters/art-prints/enhanced-matte-art/
- Prodigi US shipping via Printify: https://printify.com/shipping-rates/prodigi/
- Prodigi prices (secondary, updated 12 Sep 2025): https://ecommerce-platforms.com/articles/prodigi-review
- Gelato papers: https://www.gelato.com/au/blog/museum-quality-fine-art-posters; price comparison: https://merchtitans.com/blog/gelato-vs-printful
- Printify matte posters: https://printify.com/app/products/282/generic-brand/premium-matte-vertical-posters
- theprintspace prices (A3 / 12×18 giclée, frames, DHL to US): https://www.theprintspace.com/photo-art-printing-prices/; creativehub app: https://apps.shopify.com/creativehub
- FinerWorks: https://finerworks.com/, https://finerworks.com/shipping.aspx
- Lumaprints fine art paper: https://www.lumaprints.com/?p=5744
- USPS Notice 123 (Ground Advantage, effective 4 Oct 2026): https://pe.usps.com/text/dmm300/Notice123.htm
- USPS 2026 holiday price change (4 Oct 2026 – 17 Jan 2027): https://about.usps.com/newsroom/national-releases/2026/0825-usps-announces-temporary-price-change-for-2026-holiday-shipping-season.htm
- Epson Velvet Fine Art 13×19 prices: https://www.pictureline.com/products/epson-velvet-fine-art-paper-13x19-20, https://www.adorama.com/IESS041637.html
- P900 ink cost per print (Feb 2021): https://redrivercatalog.com/rr/epson-surecolor-p900-cost-per-print.html
- Uline 3×18 tube S-910 (cached Aug 2026): https://www.uline.com/Product/Detail/S-910/White-Mailing-Tubes/White-Tubes-with-End-Caps-3-x-18-070-thick
