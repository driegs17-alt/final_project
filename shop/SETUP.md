# FAÇADES shop setup: from preview to real sales

The FAÇADES site already has a working cart. Right now it runs in **preview** mode:
people can add prints to the cart, but checkout says “opening soon” and nothing
is charged. These steps connect it to Shopify so orders are paid, printed and
shipped without you touching a tube.

Everything with money, tax or legal weight is yours to do. Budget about 2–3
hours, plus a few days for a sample print to arrive.

**Before the first real order, review the legal pages.** `legal/privacy.html`,
`legal/terms.html`, `legal/cookies.html` and the shipping & returns text in
`shop/info.html` are plain-language templates (edit them in `tools/build.py`,
then rebuild). Check that the returns promise, the cancellation window and the
named partners (Shopify, your print partner) match what you actually set up,
and ideally have someone qualified look them over. Also add the same policies in
Shopify under Settings → Policies so they show at checkout.

**How it fits together**

```
Your site (GitHub Pages)  →  Shopify checkout (payment, tax, shipping)
                                    ↓
                         Print partner app (Prodigi or Printful)
                                    ↓
                     prints, packs and ships to the customer
```

---

## Fastest launch: Stripe Payment Links (no monthly fee)

The site is set to `"checkout_provider": "stripe"` in `data/site.json`. Stripe charges
about 2.9% + 30¢ per sale and nothing per month, so you can sell this week.

1. Sign up at stripe.com, verify your identity and add your bank account.
2. Settings → Tax: turn on Stripe Tax if you want sales tax collected (Georgia
   requires it once you're registered; ask about the threshold).
3. Products → **Add product** for each of the seven items: the six prints ($38)
   and *The complete series* ($190). Upload the poster image from
   `assets/img/posters/`.
4. For each product: **Create payment link** →
   - Turn on **Collect customers' addresses** (shipping, US + any countries you ship to).
   - Add a shipping rate (e.g. $8 US, rolled in a tube).
   - Turn on **Let customers adjust quantity** (1–10).
   - After payment → **Don't show confirmation page** → redirect to
     `https://driegs17-alt.github.io/final_project/shop/thanks.html`
     (the thank-you page; it also empties the cart).
5. Paste each link (`https://buy.stripe.com/...`) into that print's
   `stripe_link` in `data/site.json` (the set goes in `bundle.variants`).
6. Set `"status": "live"`, add your `contact_email`, run `python3 tools/build.py`,
   commit and push.
7. Make one real $38 test purchase with your own card, then refund it in Stripe.

**Fulfilment.** Each Stripe order emails you the address. Either print it
yourself on the Epson (see the printing notes in the README; sleeve and ship in a
2" tube) or place the order by hand in Prodigi/Printful using the 300 dpi files
in `argd4190/poster/print-files/`. Move to Shopify (below) once orders are
regular and you want automatic print-on-demand.

**Mixed carts.** Stripe links sell one product each. A cart with one print goes
straight to checkout; a cart with several shows a Pay button per print.

---

## Shopify route (automatic print-on-demand)

## 1. Decide three things first (10 min)

- **Price.** The site says $38 per 11 × 17 print. Change it in
  `data/site.json` (each print's `variants`) and in Shopify, and keep them the
  same. Then run `python3 tools/build.py`.
- **Policies.** The FAQ on `shop/info.html` promises: printed in 2–5 business
  days, free replacement for damage reported within 30 days, no returns for
  change of mind, international shipping at checkout. Edit the text in
  `tools/build.py` (`faq()` and `shop_info()`) and rebuild if any of that isn’t
  what you want.
- **Print partner.** Prodigi (fine-art giclée papers, ships from US and UK
  labs) or Printful (bigger, simpler app, enhanced matte posters). Before you
  choose, open each one’s poster catalogue and check that **11 × 17 in** is
  offered on the paper you want, and note the base price and US shipping.
  If 11 × 17 isn’t offered, tell me and I’ll make 12 × 18 print files.

## 2. Create the Shopify store (20 min)

1. Sign up at shopify.com with your own email. Use the free trial.
2. Choose the **Basic** plan when the trial ends (about $29/mo billed yearly,
   or $39 month to month). Checkout won’t take real payments until you pick a
   plan.
3. Store name: something like “Dylan Riegert Studio”. Your store address will
   be `something.myshopify.com`. Write it down.

## 3. Get paid: Shopify Payments (15 min)

Settings → **Payments** → activate **Shopify Payments**.

- Business type: **Individual / sole proprietor** is fine to start.
- You’ll need your legal name, address, date of birth, the last 4 (or all) of
  your SSN, and a bank account for payouts.
- Turn on **Shop Pay** and **Apple Pay / Google Pay** (one switch each).
- Card fees on Basic are about 2.9% + 30¢ per online order.

## 4. Taxes (30 min, do this before the first sale)

- **Georgia sales tax.** Posters are taxable goods. Register for a sales tax
  number with the Georgia Department of Revenue through the **Georgia Tax
  Center** (gtc.dor.ga.gov). It’s free.
- In Shopify: Settings → **Taxes and duties** → United States → **Collect
  sales tax** in Georgia, and enter your Georgia registration number. Shopify
  works out the state and Athens-Clarke rates at checkout.
- You only need to collect in other states once you pass that state’s sales
  threshold (usually $100,000 a year). Shopify shows a warning if you get close.
- **Income tax.** Profit from the shop is self-employment income. Keep the
  Shopify and print-partner invoices; Shopify will send a 1099-K if you pass
  the IRS threshold. A short chat with a tax preparer before April is worth it.
- File your Georgia sales tax returns on the schedule GTC gives you (often
  annual for small sellers), even if a period had no taxable sales.

## 5. Connect the print partner (30 min)

1. Shopify admin → **Apps** → install the **Prodigi** or **Printful** app and
   create your account there. Add a card for production costs (you pay them
   per order, after the customer has paid you).
2. Create one product per city: the 11 × 17 poster, using the matching file in
   `argd4190/poster/print-files/` (300 dpi, 3300 × 5100 px, sRGB).
3. Product title: `FAÇADES No. 01 — Charleston` (and so on). Price: $38.
   Use the product images from `assets/img/posters/` on the site.
4. **Shipping rates.** Settings → Shipping and delivery. The simplest honest
   setup: a flat US rate that covers the partner’s shipping cost (about $6–8
   for a tube, check their table), and free US shipping over $75. Add an
   international rate if you keep that FAQ promise.
5. **Order a sample of one poster for yourself** before launching. Check
   colour and paper, and photograph it on a wall: real photos sell better than
   mockups.

**Rough margin per print (check against your partner’s real prices):** $38
sale − about $12–18 print cost − about $1.40 card fee ≈ **$19–25 to you**.
Shipping is paid by the customer.

## 6. Policies (10 min)

Settings → **Policies**. Use Shopify’s templates for refund, privacy, terms and
shipping, then edit the refund and shipping ones to match the FAQ on the site.
They appear at the bottom of checkout.

## 7. Connect Shopify to the site (15 min)

1. Shopify admin → **Sales channels** → add the **Headless** channel → create a
   storefront → copy the **Public access token**. (It’s designed to be public.
   Never paste the *private* token or an admin API key into the site.)
2. Get each poster’s **variant ID**: Products → open the poster → click its
   variant → the number at the end of the address bar (for example
   `.../variants/44123456789012` → `44123456789012`).
3. In `data/site.json`, paste each ID into its print's variant:
   `"shopify_variant_id": "44123456789012"`.
4. In the same file, under `shop`, set:
   ```json
   "status": "live",
   "shopify_domain": "your-store.myshopify.com",
   "storefront_token": "the public token"
   ```
   Add `contact_email` too if you want an email link on the shop.
5. Run `python3 tools/build.py`, commit and push. GitHub Pages updates in a
   minute or two.

## 8. Test, then launch

1. Shopify Settings → Payments → turn on **test mode**. On the live site, add a
   print to the cart, check out with Shopify’s test card (`4242 4242 4242 4242`,
   any future date, any CVC). Confirm the order shows up in Shopify and the
   print partner app (cancel it there so nothing prints).
2. Turn test mode **off**. Place one real order for yourself with a 100%-off
   discount code if you like, to see the whole path end to end.
3. Tell people. Ideas that work for poster shops:
   - Post the wall mockup and the live street sketch on Instagram, tag each city.
   - Pinterest pins of each poster (city-poster searches are huge there).
   - Ask Athens coffee shops or galleries to hang a framed set.
   - Later: list the same products on Etsy through the same print partner.

## Optional: your own domain

Buy `dylanriegert.com` (about $12/yr). In the repo’s **Settings → Pages**, add
it as a custom domain and follow GitHub’s DNS steps, then update `pages` in
`data/site.json` and rebuild. Every link on the site is relative, so nothing
else changes. A real domain looks far
better on a résumé and on a receipt.
