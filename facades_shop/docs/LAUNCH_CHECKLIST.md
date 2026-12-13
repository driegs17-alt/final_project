# FAÇADES launch checklist

Updated December 10, 2026. This merges the store build with four research reports in this folder:
`LEGAL_IP_REVIEW.md`, `SHOPIFY_POLICIES.md`, `FULFILMENT_PLAN.md`, `LAUNCH_PLAN.md` and
`COMPETITIVE_STRATEGY.md`. None of this is legal or tax advice.

## Already done in Shopify

- 7 products, live on the Online Store and Shop channels: six prints at $45, and *The Complete Series*
  at $210 (shown against $270). Each has written copy, its five-colour palette, SEO title and
  description, alt text, a cost per item (for profit reports), a weight and a SKU.
- Product photos use the 1100 × 1700 web files, not the large files, so nobody can download a
  printable copy from the product pages.
- The collection *The Series* (`/collections/the-series`), in series order.
- Pages: *About* (`/pages/about`) and *Shipping & FAQ* (`/pages/shipping-faq`).
- The main and footer menus rebuilt around them.
- The Horizon theme restyled to the brand: paper `#F1E8D3`, ink `#1B1A15`, Instrument Serif headings
  and Inter text, a new homepage, a "More from the series" row on every product page, a
  free-shipping bar, no country or language pickers, and plain-spoken email signup copy.
  **The theme is saved but not published.** Visitors still see the old version until you publish it.

## Blockers: before the first real order

1. **Publish the theme** (Online Store → Themes → Horizon → Publish), or tell Claude to do it.
2. **Deal with the old "Digital product".** It is active at **$0.00** and holds the six large poster
   files (2000 px). Anyone who finds it can download all six for free. Archive it (or delete its
   files).
3. **Make the print files.** `facades_print_masters/` doesn't exist and the p5.js source isn't in
   the project. The largest files are 2000 × 3091 px (about 182 ppi at 11 × 17). Re-export
   **3300 × 5100 px, sRGB** for every city. Printful and other printers need these.
4. **Activate Shopify Payments** (Settings → Payments), with Shop Pay and Apple/Google Pay. This
   needs your SSN and bank details, so only you can do it.
5. **Shipping:** Settings → Shipping and delivery → one US rate, **Free, $0**. Package: a
   3 × 3 × 18 in tube, 0.6 lb. Remove any other rates. (See `FULFILMENT_PLAN.md`.)
6. **Fulfilment:** install the **Printful** app and connect the seven products to the Enhanced Matte
   Poster 11 × 17 using the new master files. That costs about $11.01 plus $4.99 shipping, which
   leaves **about $27.39 profit per print** and about $130 per set. Order one sample for yourself first.
   - If Printful prints, the poster footer line "Designed & printed by Dylan Riegert" isn't true.
     Change it to "Designed by".
7. **Taxes:** register for Georgia sales tax (free, Georgia Tax Center), then switch on collection in
   Shopify → Settings → Taxes. Athens-Clarke is 8%.
8. **Policies:** paste the five texts from `SHOPIFY_POLICIES.md` into Settings → Policies, and fill in
   the `[PLACEHOLDERS]`. Use a virtual mailbox for the business address, not your home.
9. **Store name:** Settings → General → change "FACADES print shop" to **FAÇADES** (it appears in the
   header, footer, emails and checkout).
10. **Test order:** turn on test mode, buy one print, check it reaches Shopify and Printful, cancel it,
    and turn test mode off.

## Legal and IP (from `LEGAL_IP_REVIEW.md`)

- **Copyright:** register the six posters as a *group of unpublished works* ($85) **before the first
  sale and before January 5, 2027**, when the fee goes up to $130.
- **Brand:** "Façades" describes the product, so federal registration would probably be refused.
  Use **FAÇADES™** and skip the $350+ filing for now. Run your own check at tmsearch.uspto.gov.
- **Landmarks:** low risk. Buildings seen from public places are fine to draw. Keep the Paris print in
  daylight, since the Eiffel Tower's night lighting is protected.
- **Coursework:** UGA treats ordinary coursework as the student's. Get it in writing with one email to
  your instructor.
- **Local:** Athens-Clarke home-occupation approval ($20), then the occupation tax certificate.
  Register the trade name with the Clarke County Clerk (about $171, plus a newspaper notice).
- **Claims:** say "pigment inks" or "archival" only if they're true for the printer you use
  (Printful's Enhanced Matte uses pigment inks). Say "signed" or "numbered" only if every print is.

## First two weeks of selling (from `LAUNCH_PLAN.md`)

- **Christmas cut-off:** orders by **December 14** arrive by Ground Advantage in time. After December 17,
  sell "gift a print": a Shopify gift card and a printable card.
- **Day 2:** send personal messages to 30–40 people you know. This has the best return per hour.
- **Content:** process videos ("I taught my code to draw Rainbow Row") on Instagram and TikTok, and
  Pinterest pins (11 × 17 is almost exactly Pinterest's 2:3 shape). The plan has 10 pins and 10
  post ideas written out.
- **Local:** Athens markets and cafés hanging a framed set, with a discount code for each venue so you
  can track sales.
- **Offer:** no price cuts. Consider an **"Any 3 for $120"** bundle (about $88 profit against $29 for one
  print), and 10% off for email signups, excluding the set.
- **Proposed in the plan, not set up, needs your decision:** a "Founding Edition", with the first 100
  hand-signed and numbered /100. Only do this if you'll really sign and number each one, which
  isn't possible if Printful ships them straight to the customer.

## Break-even

Shopify Basic costs about $39–41 a month. At about $27 profit per print, **2 prints a month covers
it**. Each print after that is about $27 profit, and each set about $130.
