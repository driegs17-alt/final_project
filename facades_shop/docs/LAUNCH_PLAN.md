# FAÇADES launch plan (written December 10, 2026)

*Six cities and the colours they are built from.* This plan goes from no sales to first sales in the next 14 days, then builds a repeatable path to profit with almost no budget. Prices and costs come from `docs/PRICING.md`. Sources are listed at the end. Where a figure is my own assumption rather than a sourced number, it is marked **(assumption)**.

---

## 0. Before anything else: three facts that shape the plan

1. **The shop cannot take money yet.** `data/site.json` has `"status": "preview"`, and every `stripe_link` and `shopify_variant_id` is empty. Until that changes, all marketing is wasted. Day 1 fixes it.
2. **Christmas is 15 days away, and the prints are made to order.** USPS recommends sending by **Thu Dec 17 (Ground Advantage)**, **Fri Dec 18 (Priority Mail)** and **Sat Dec 19 (Priority Mail Express)** for delivery by Dec 25 in the lower 48 ([USPS](https://www.usps.com/holiday/holiday-shipping-dates.htm), [USPS release](https://about.usps.com/newsroom/national-releases/2026/0922-usps-recommends-2026-holiday-mailing-shipping-dates.htm)). Printing, drying and packing take 1–2 days, so the realistic cut-offs are:

   | Order placed | Ships | How | Message on site |
   |---|---|---|---|
   | by **Mon Dec 14, 11:59 pm** | by Wed Dec 16 | Ground Advantage (free, as normal) | "Order by Dec 14 for Christmas" |
   | Tue Dec 15 – Wed Dec 16 | by Thu Dec 17 | Priority Mail, you pay the upgrade (about $5 extra **(assumption)**) | "Last call: Dec 16, upgraded shipping on us" |
   | Dec 17 – Dec 24 | after the holiday | Gift card plus a printable "a print is on its way" card | "Too late to ship? Gift a print" |
   | Athens, any day to Dec 23 | — | Local pickup or hand delivery (free in Shopify) | "Athens: pick up in town until Dec 23" |

3. **Your best first customers already know you.** A new shop has no reviews, no search ranking and no Pinterest history. In the first two weeks, the money comes from your own network, Athens, and gift buyers on a deadline. Pinterest and SEO pay off from January.

---

## 1. The 14-day launch sprint

Ordered within each day by expected revenue per hour. Each task is about an hour or less. Day 1 is Thu Dec 10, 2026.

### Day 1 — Thu Dec 10: make it possible to buy
- **(60 min) Go live on Shopify.** Basic plan (monthly; check the current trial offer on [shopify.com/pricing](https://www.shopify.com/pricing)). Create 6 print products and the set, using the copy and meta tags in section 5. Turn on Shopify Payments. Shipping: one free US rate; add **local pickup** for Athens. Point the site at Shopify per `docs/SHOP_SETUP.md`, set `"status": "live"`, run `python3 tools/build.py`. Place a real $45 order to yourself, then refund it.
- **(20 min) Add an announcement bar:** "Order by Dec 14 for Christmas delivery · Free US shipping · Every launch print signed and numbered."
- **(15 min) Create the Shopify gift card product** ($45 and $210 denominations). Native gift cards are on every plan, and you can turn on recipient email and a send date ([Shopify Help](https://help.shopify.com/en/manual/products/gift-card-products/overview), [recipient fields](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-gift-card-recipient-fields)).

### Day 2 — Fri Dec 11: your own network (highest revenue per hour of the whole plan)
- **(45 min) Personal messages to 30–40 people:** family, friends, classmates, ARGD faculty, past employers. One by one, not a group blast. Script: *"I just opened my first print shop: six cities drawn in code, each in the five colours the place is built from. If you need a Christmas gift, orders by Monday the 14th arrive in time. [link] It would mean a lot if you shared it."* Expect 3–6 orders **(assumption)**.
- **(30 min) Instagram launch:** carousel post (wall mockup first, then the six posters, then a palette slide), a Reel (idea 1 in section 2), and three Stories with a link sticker to the shop. Put the shop link in bio.

### Day 3 — Sat Dec 12: Athens, in person
- **(60 min) Visit Indie South's Holiday Hooray** at General Time, listed for Dec 12–13 with 150+ makers ([TheCraftMap](https://www.thecraftmap.com/calendar/2026/12/ga), [Visit Athens](https://www.visitathensga.com/blog/post/holiday-markets-in-athens/); confirm dates with the organiser). You're not vending. Bring 20 small cards with a QR code, talk to makers and shop owners who stock local work, and ask how to get into the spring market.
- **(30 min) Shoot real "in the room" photos:** two prints in cheap 11 × 17 frames, on a real wall, in daylight. One wide shot and one close-up of the paper texture. These become your best-converting product images and Pinterest pins.

### Day 4 — Sun Dec 13: urgency plus Pinterest groundwork
- **(30 min) Stories and a short Reel:** "24 hours left to order for Christmas." Show you packing a tube.
- **(45 min) Pinterest business account:** claim the website, connect the Shopify Pinterest app so the catalogue makes product pins ([Shopify](https://shopify.com/pinterest)). Create 5 boards: *Charleston Wall Art*, *European City Prints*, *Gallery Wall Ideas*, *Travel Gift Ideas*, *Generative Art*. Publish the first 6 pins from section 2.

### Day 5 — Mon Dec 14: cut-off day
- **(20 min) Last-call post, Stories and personal follow-ups** to everyone who replied "maybe" on Day 2.
- **(40 min) Athens cafés and shops walk-in**, with 2 framed prints under your arm. Pick 4–5 places that already hang local art (check their walls first). Ask: "Could I hang a framed set for January–February? A small card with a QR code beside it, and you keep 20% of anything sold through your code." Create one discount code per venue (e.g. `CAFE-NAME`, 0% off) to track sales.

### Day 6 — Tue Dec 15: switch to "gift a print"
- **(45 min) Design a one-page printable PDF:** "A FAÇADES print is on its way to you," with the six thumbnails, so last-minute buyers have something to wrap. Send it automatically with the gift card email, or attach it manually.
- **(15 min) Update the announcement bar:** "Last call for Christmas: order by Dec 16, upgraded shipping on us · Athens pickup until Dec 23."

### Day 7 — Wed Dec 16: email capture
- **(40 min) Set up Shopify Forms** (free) as a popup with the welcome offer from section 3, plus the welcome automation and abandoned-checkout automation from section 4. Abandoned-checkout emails are always free, and automations share the 10,000 free monthly emails ([Shopify Help](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)).
- **(20 min) Install Judge.me** (free plan: unlimited review requests, photo reviews) ([Judge.me](https://judge.me/app/photo-and-video-reviews)).

### Day 8 — Thu Dec 17: Reddit and process content
- **(40 min) First Reddit post** (angle 1 in section 2) in r/p5js or r/generative, after reading the sidebar rules.
- **(20 min) Post Reel idea 2** (seed reveal).

### Day 9 — Fri Dec 18: Etsy as a second storefront
- **(60 min) List the 7 products on Etsy by hand** ($0.20 each). Same photos and titles as the Pinterest pins. You don't need a sync app: prints are made to order, so stock never runs out. Etsy takes about 10–12% per sale in base fees ([Crosslist](https://crosslist.com/blog/etsy-review), [Printful](https://printful.com/blog/how-much-does-etsy-take-per-sale)).

### Day 10 — Sat Dec 19: Charleston
- **(30 min) r/Charleston angle** (angle 3 in section 2), if the sidebar allows it.
- **(30 min) Shortlist 8 Charleston shops** that stock local or regional art and paper goods (e.g. Celadon on upper King Street; check each one's current stock online) ([Charleston CVB](https://www.charlestoncvb.com/plan-your-trip/shopping~205/specialty-shops~1167/?)). Don't pitch them now; they're in peak season. Pitch on Jan 5.

### Day 11 — Sun Dec 20: Pinterest batch
- **(45 min) Publish the remaining 4 pins** plus 6 more using the new room photos. Pinterest says titles and descriptions should lead with the main topic, use natural search phrases, and video pins should show the result in the first seconds ([Pinterest SEO tips](https://create.pinterest.com/blog/pinterest-seo-tips/)).

### Day 12 — Mon Dec 21: UGA and press
- **(40 min) Short pitch emails (you send them)** to The Red & Black, Flagpole's arts section, the Lamar Dodd School of Art news contact and the Grady/ARGD social accounts: "UGA design student turns six cities into generative posters." Attach the wall mockup and one process GIF.
- **(20 min) Ask your ARGD professor** if the class or department would share the post.

### Day 13 — Tue Dec 22: reviews and thank-yous
- **(30 min) Handwritten thank-you cards** for every order shipped so far (put them in the tube). Ask early buyers personally for a photo of the print on their wall, offering 15% off their next print.
- **(20 min) Reel idea 6** (packing an order).

### Day 14 — Wed Dec 23: look at the numbers and plan January
- **(30 min) Fill in the weekly dashboard** (section 6) for the first time.
- **(30 min) Plan January:** a "new city by request" Instagram poll (section 7), Faire setup, Charleston pitches on Jan 5, and a Valentine's / honeymoon theme from Jan 20.

**After the sprint (January):** Faire listing and Faire Direct link (Jan 4), Charleston pitches (Jan 5), Athens Farmers Market and Indie South spring applications, 3 pins a day, 2 Reels a week.

---

## 2. Channel plan

| Channel | Why | What to post | Cadence | Metric to watch |
|---|---|---|---|---|
| **Personal network** | Fastest money, people buy from people they know | One-to-one messages, not group blasts | Once at launch, one follow-up | Orders using the `FRIENDS` tracking code |
| **Instagram (dylan.riegertt)** | Your existing audience; Reels get the most reach for artists ([Artblr](https://www.artblr.com/blog/how-artists-are-using-tiktok-and-instagram-reels-to-sell-their-paintings-in-2025), [LumaPrints](https://www.lumaprints.com/blog/webinar-leveraging-tiktok-and-instagram-reels-for-creative-sellers/)) | Process Reels, carousels of palettes, Stories with link stickers | 3 Reels a week in the sprint, then 2; Stories daily | Link-sticker taps, sessions from Instagram (Shopify) |
| **TikTok** | Same Reels, a different audience; generative "watch it draw itself" videos fit the format | Cross-post the Reels, native text overlay | 3 a week (reuse Reels) | Profile visits, link clicks |
| **Pinterest** | People search there for wall art and city prints, and pins keep sending traffic for months; Pinterest is now mostly a sales channel ([Shopify](https://shopify.com/pinterest), [Gelato](https://www.gelato.com/blog/pinterest-for-artists)). 11 × 17 is almost exactly Pinterest's 2:3 pin shape. | Product pins (via catalogue), room shots, palette pins, short video pins | 1–3 fresh pins a day, batched weekly | Outbound clicks, saves, sessions from Pinterest |
| **Etsy** | Buyers who already search Etsy for "Charleston print" | The 7 listings with keyword titles | List once, refresh photos monthly | Views, favourites, orders |
| **Email (Shopify Email)** | Turns one-time visitors into buyers later, and it's free to 10,000 emails/month | Section 4 | Welcome flow + 2 campaigns a month | Signup rate, revenue per email |
| **Athens local** | Real walls, real people, no algorithm | Framed prints in cafés, markets, UGA | Venues in Jan; markets in spring | Sales by venue code |
| **Charleston** | Rainbow Row is the most searchable print in the series; 4.5 hours away | Wholesale via Faire Direct, one pitch per shop | 8 pitches on Jan 5, follow up once | Wholesale orders |
| **Reddit** | Creative coding communities like process; local subs like local makers | Section 2 Reddit angles | 1 post a week at most | Upvotes, comment questions, sessions from reddit.com |
| **Faire (wholesale)** | 0% commission on retailers you bring through your Faire Direct link ([Faire](https://www.faire.com/support/articles/360031800672)); 15% on marketplace reorders | Listing with the set and singles at wholesale | Set up in January | Retailer sign-ups, first order |

### 10 Pinterest pins (title + description)

Link each one to its product page. Use the room photo where you have one, and the poster alone otherwise.

1. **Charleston Rainbow Row Print: Pastel Wall Art Poster**
   Rainbow Row on East Bay Street, drawn in five Charleston colours: Rainbow Row coral, Battery butter, Harbor haze, Spanish moss and Charleston green. A Charleston print for a Southern home, a Lowcountry wedding gift or a souvenir of a weekend downtown. Archival matte 11×17, free US shipping.
2. **Charleston Wall Art: Rainbow Row in a Gallery Wall**
   Charleston art print shown on a real wall. Pastel Charleston houses with St. Michael's steeple and the Ravenel Bridge. Fits a standard 11×17 frame. A Charleston SC gift for anyone who loves the Holy City.
3. **Amsterdam Canal Houses Print: Dutch Architecture Poster**
   The Herengracht's gabled canal houses in canal green, brick umber, gable black, herring grey and sash white. Amsterdam wall art for travel lovers, with the Westerkerk tower. Archival 11×17 print.
4. **Lisbon Azulejo Print: Alfama Travel Poster**
   Lisbon's tiled facades in Azulejo blue, Alfama ochre and Telha terracotta, with São Jorge Castle. A Lisbon poster for a Portugal honeymoon or trip memory. Archival matte 11×17, free US shipping.
5. **Paris Architecture Print: Haussmann Building Poster**
   Boulevard Haussmann in Lutetian limestone, zinc roof grey and balcony iron, with the Eiffel Tower and Sacré-Cœur. Minimal Paris wall art, French apartment decor. 11×17 archival print.
6. **Havana Cuba Poster: Colourful Habana Vieja Print**
   Old Havana's arcades in Malecón turquoise, faded coral and tobacco gold, with El Capitolio and El Morro. Tropical colourful wall art. Archival 11×17 print.
7. **Jaipur Pink City Print: India Travel Wall Art**
   Jaipur's Pink City in terracotta, marigold and Hawa Mahal rose, with Nahargarh Fort. Warm boho wall art and an India travel poster. Archival matte 11×17.
8. **City Prints Gallery Wall Set of 6: Travel Poster Set**
   Six city prints in one set: Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur. A ready-made travel gallery wall in matching 11×17 prints. $210 for all six, free US shipping.
9. **Travel Gift for Couples: Print of Your Honeymoon City**
   Honeymooned in Lisbon or Paris? Met in Charleston? A city print in the colours of the place is a gift that goes on the wall, not in a drawer. Anniversary gift ideas, wedding gift wall art.
10. **Generative Art Print: City Facades Drawn With Code (video pin)**
    A 10-second clip of the p5.js sketch drawing a street, ending on the finished print. Generative art, creative coding, modern architecture art print by a UGA graphic design student.

### 10 Instagram / TikTok ideas, with hooks

| # | Idea | Hook (first 2 seconds, on-screen text) |
|---|---|---|
| 1 | Screen recording of the sketch drawing Charleston, cut to the print on a wall | "I taught my code to draw Rainbow Row." |
| 2 | Same city, 6 different seeds flashing by, landing on seed 1670 | "Every number draws a different street. This one is the year Charleston was founded." |
| 3 | Eyedropper on a real photo of each city, then the palette chip with its name | "Where 'Azulejo blue' actually comes from." |
| 4 | Split screen: real Rainbow Row photo / your print | "Charleston locals, did I get the colours right?" (invites comments) |
| 5 | Six prints laid out on the floor, hands rearranging them into a gallery wall | "How to hang a 6-print gallery wall in 11×17." |
| 6 | Packing an order ASMR: print, tissue, signature, number, tube | "Packing order No. 001 of my first print shop." |
| 7 | "Guess the city from 5 colours": palette only, reveal after 3 seconds | "Guess the city from five colours." |
| 8 | The code bug that made a building float (a funny failed render) | "My generative art, before it worked." |
| 9 | Gift angle (Dec 15–24): gift card plus printable card | "Too late to ship? Here's the last-minute gift that still looks thoughtful." |
| 10 | "Which city next?" poll with 4 candidate palettes (Savannah, Athens, Mexico City, Kyoto) | "You pick the next city. I'll draw it live." |

Keep videos raw and quick. Candid posts beat polished ones in 2025 ([Artblr](https://www.artblr.com/blog/how-artists-are-using-tiktok-and-instagram-reels-to-sell-their-paintings-in-2025)). Tag the city's location on every post.

### 5 Reddit / community angles that respect self-promotion rules

Reddit rules are set per subreddit; many follow a roughly 10% self-promotion ratio, some ban it outright, and r/Art banned an artist for mentioning prints in 2025 ([Redship](https://redship.io/blog/reddit-self-promotion-rules-2026)). Read each sidebar first, give the useful part in the post, and put the shop link only in a comment if the rules allow it, or only when someone asks.

1. **r/p5js / r/creativecoding: technique post.** "How I generate city facades from a seed: gables, balconies and shutters as functions." Share code snippets and a GIF. No link in the post.
2. **r/generative: the seed series.** Show 12 seeds of one city in a grid and explain the parameters. Mention it became a print series only if asked.
3. **r/Charleston: colour feedback.** "I built a palette from Rainbow Row for a design project. Locals, what did I miss?" Real question, real answers; it feeds the next print.
4. **r/AthensGA (r/Athens is mostly Greece): local maker.** Only on the subreddit's promo thread or a weekly "local business" thread, if it has one. "UGA design student, made a print series; Athens pickup available."
5. **r/somethingimade / r/graphic_design:** "My first print series, from p5.js sketch to archival print." Focus on the process and the paper test, and answer questions about printing at home.

---

## 3. Offers

### Unit economics used throughout

Self-printed, from `docs/PRICING.md`: paper and ink $5.84 per print, tube $1.75–2, postage $6.80 for one print, about $8.50 for 2–3, about $10 for 6 **(assumption for 2–6)**, Shopify Payments 2.9% + 30¢ ([Shopify pricing](https://www.shopify.com/pricing)).

| Order | Price | Cost delivered | Profit | Margin |
|---|---|---|---|---|
| 1 print | $45 | $16.00 | **$29.00** | 64% |
| 1 print, 10% off | $40.50 | $15.86 | $24.64 (−$4.36) | 61% |
| Set of 6 | $210 | $53.43 | **$156.57** | 75% |
| Set of 6, 10% off | $189 | $52.82 | $136.18 (−$20.39) | 72% |
| **Any 3 for $120** (new) | $120 | $31.80 | **$88.20** | 74% |
| Any 2 for $85 (optional) | $85 | $24.95 | $60.05 | 71% |
| 1 print on Etsy | $45 | $14.39 + Etsy fees $4.73 | $25.88 (about $19 if Etsy Offsite Ads made the sale) | 58% |
| Wholesale (Faire Direct, 0%) | $22.50 | about $8 **(assumption: bulk shipping)** | about $14.50 | 64% |

### Recommended launch offer (Dec 10 – Dec 31): no discount on price, add value and urgency instead

**"The Founding Edition: the first 100 prints are hand-signed and numbered /100, each comes with a free handwritten gift note, and Christmas delivery if you order by Dec 14."**

Why: the deadline already does the work of a discount, and you keep the full $29 per print. Numbering costs nothing and makes early buyers feel like collectors. Combine it with the **"Any 3 for $120"** bundle (an automatic Shopify discount: buy 3 singles, pay $120). It gives a step between $45 and $210, and it beats three separate orders on profit, because they all ship in one tube.

For your own network only: a `FRIENDS` code for 10% off, valid 72 hours. It's mainly a tracking code.

### Email welcome offer

**10% off your first order, excluding the set** (it's already $60 off). Popups that offer a discount convert about twice as well as those that don't, and 10–15% is the usual ecommerce level ([Popupsmart](https://popupsmart.com/blog/popup-conversion-benchmark-report), [Wisepops](https://wisepops.com/blog/welcome-popup)). Going to 20% can lower signups, not raise them ([Shopify Community](https://community.shopify.com/t/raising-the-discount-from-10-to-20-dropped-signup-rates-in-our-client-data/666659)). Cost: $4.36 per single print, and $29 still drops to $24.64. Code: `WELCOME10`, one use per customer, expires 14 days after signup.

From January, test a no-discount alternative: **"Get the six palettes as free phone wallpapers"** (see section 7). It costs nothing per order, and it suits people who aren't ready to buy.

### AOV ideas, in order of value

1. **Any 3 for $120.** As above.
2. **Gift note (free) and gift wrap (+$6):** tissue, ribbon and a card cost about $1, so you make about $5. Use the Shopify cart note for the message.
3. **"Pairs well with" on each product page:** Charleston ↔ Havana (colourful coasts), Paris ↔ Amsterdam (Europe), Lisbon ↔ Jaipur (tile and ornament). Use Shopify's built-in "complementary products" (Search & Discovery app, free).
4. **Frame guidance, not frames (for now):** shipping framed glass yourself is risky and heavy. Say clearly: "Fits any standard 11 × 17 frame." Sell framed later through a print partner (section 7).
5. **Upgrade the set:** offer the set signed with one matching sequential number across all six ("Set No. 7 of 25"). Cost $0, more perceived value.

---

## 4. Email plan (Shopify Email, free tier)

Free up to 10,000 emails a month on any paid plan; abandoned-checkout emails don't count ([Shopify Help](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)). Build these in **Marketing → Automations**. Use the six poster thumbnails as images.

### Welcome series (trigger: subscribes through the Shopify Forms popup or footer)

**Email 1: immediately**
- Subject: *Your 10% off, and six cities*
- Preview: *Code inside. Charleston to Jaipur.*
- Body:
  > Hi,
  > Thanks for signing up. Here's 10% off your first print: **WELCOME10** (valid 14 days).
  > FAÇADES is six streets: Charleston, Amsterdam, Lisbon, Paris, Havana and Jaipur. Each is drawn in code and coloured with five colours taken from the place, like Rainbow Row coral or Azulejo blue.
  > Every print is archival matte, 11 × 17 in, printed to order, signed by hand and shipped free in the US.
  > [See the six prints]
  > Dylan

**Email 2: day 3**
- Subject: *Why Charleston is seed 1670*
- Preview: *How a number becomes a street.*
- Body:
  > Every FAÇADES print starts as a number. I wrote a p5.js sketch that builds a street from it: how tall each house is, where the shutters go, which of the five colours each wall gets.
  > Charleston's number is 1670, the year the city was founded. Amsterdam's is 1275, its first charter. Lisbon's is 1755, the year it started rebuilding after the earthquake.
  > [GIF: the sketch drawing Charleston]
  > Which city would you want to see next? Reply and tell me. I read every one.
  > Your 10% code WELCOME10 still works for 11 more days. [Shop the prints]

**Email 3: day 7**
- Subject: *The city you'd hang first*
- Preview: *Where you met, honeymooned, or want to go.*
- Body:
  > Most people buy a FAÇADES print for one of three reasons: a city they've lived in, a trip they don't want to forget, or a gift for someone who went there.
  > Want a gallery wall? **Any 3 prints are $120**, or all six are $210 (save $60), shipped in one tube.
  > Your code WELCOME10 ends in 7 days.
  > [Choose your cities]

### Abandoned checkout (Shopify's native template, sent 1 hour after, then optional at 24 hours)

- Subject: *Your print is waiting*
- Preview: *Printed to order when you're ready.*
- Body:
  > Hi,
  > You left [product] in your cart. Nothing is printed until you order, so it's still yours to finish.
  > Free US shipping, archival matte, signed by hand.
  > [Return to your cart]
  > Questions about size or framing? It fits any standard 11 × 17 frame. Just reply to this email.
  > Dylan

Second email (24 hours, only if needed): subject *Still thinking about [city]?*, same body plus one line: "Ordering for a gift? Add a free handwritten note at checkout." Don't add a discount. People learn to wait for one.

### Post-purchase review request (Judge.me free, or a Shopify Email automation 14 days after fulfillment)

- Subject: *How does [city] look on your wall?*
- Preview: *A photo helps more than you'd think.*
- Body:
  > Hi [first name],
  > Your print should have arrived by now. I hope it made it safely out of the tube.
  > If you have one minute, a short review (and, even better, a photo of it on your wall) helps a one-person shop more than anything else. [Leave a review]
  > As thanks, here's 15% off your next print: **THANKYOU15**.
  > Dylan

---

## 5. SEO

Keep each product's URL handle short: `/products/charleston-rainbow-row-print`, `/products/amsterdam-canal-houses-print`, and so on. Use the target keyword in the H1, the first sentence, and the image alt text ("Charleston Rainbow Row print, 11×17, in a white frame").

| Page | Target keyword | Meta title (≤60) | Meta description (≤155) |
|---|---|---|---|
| Home | generative city prints | FAÇADES: Generative City Prints by Dylan Riegert (48) | Six city prints drawn in code, each in five colours taken from the place. Charleston to Jaipur. Archival 11×17 in, $45, free US shipping. (137) |
| Collection: the series | city architecture prints | City Architecture Prints: Six Streets \| FAÇADES (47) | Shop six generative city facade prints: Charleston, Amsterdam, Lisbon, Paris, Havana, Jaipur. Archival matte 11×17 in, $45 each, free US shipping. (146) |
| No. 01 Charleston | Charleston Rainbow Row print | Charleston Rainbow Row Print, 11×17 \| FAÇADES (45) | Rainbow Row on East Bay Street in five Charleston colours, from Rainbow Row coral to Charleston green. Archival matte 11×17 print, free US shipping. (148) |
| No. 02 Amsterdam | Amsterdam canal houses print | Amsterdam Canal Houses Print, 11×17 \| FAÇADES (45) | Herengracht canal houses with step and bell gables, in canal green, brick umber and sash white. Archival matte 11×17 print, free US shipping. (141) |
| No. 03 Lisbon | Lisbon azulejo print | Lisbon Azulejo Print, Alfama Poster 11×17 \| FAÇADES (51) | Alfama's tiled fronts in Azulejo blue, Alfama ochre and Telha terracotta, with São Jorge Castle. Archival 11×17 print, free US shipping. (136) |
| No. 04 Paris | Paris architecture print | Paris Haussmann Architecture Print 11×17 \| FAÇADES (50) | Boulevard Haussmann in limestone, zinc roof and balcony iron, with the Eiffel Tower and Sacré-Cœur. Archival matte 11×17 print, free US shipping. (145) |
| No. 05 Havana | Havana Cuba poster | Havana Cuba Poster, Habana Vieja Print \| FAÇADES (48) | Habana Vieja's arcades in Malecón turquoise, faded coral and tobacco gold, with El Capitolio. Archival matte 11×17 print, free US shipping. (139) |
| No. 06 Jaipur | Jaipur Pink City print | Jaipur Pink City Print, 11×17 Poster \| FAÇADES (46) | The Pink City in terracotta, marigold and Hawa Mahal rose, with Nahargarh Fort. Archival matte 11×17 print by Dylan Riegert, free US shipping. (142) |
| The complete series (set) | city prints set of 6 / gallery wall set | Set of 6 City Prints, Gallery Wall Set \| FAÇADES (48) | All six city prints, Charleston to Jaipur, in one tube: a ready-made gallery wall. Archival matte 11×17 in. $210, save $60, free US shipping. (141) |

Character counts are in brackets; all were checked. In the Shopify admin, type a plain `|` (the backslashes above are only for the Markdown table). Use the same keyword as the Etsy listing title.

Quick wins: write 150–250 words per product page (the street, the palette names, the landmark, the seed's meaning, paper and size); add alt text to every image; give the home page a single H1 with "city prints".

---

## 6. Weekly KPI dashboard

Every Monday, 15 minutes in **Shopify Analytics → Reports**, copied into one spreadsheet row:

| Number | Where in Shopify | Why |
|---|---|---|
| Sessions | Overview | Is anyone coming? |
| Sessions by referrer (Instagram, Pinterest, Direct, Etsy, Reddit) | "Sessions by referrer" | Which channel to double down on |
| Conversion rate, and the funnel (added to cart → reached checkout → purchased) | "Online store conversion over time" | Where people drop off |
| Orders and AOV | Overview | Bundles working? |
| Sales by product | "Sales by product" | Which cities to push and pin |
| Discount code use (`WELCOME10`, `FRIENDS`, venue codes) | "Sales by discount" | Which offer and venue pays |
| New email subscribers | Customers → segment "Subscribed" | List growth |
| Returning customer rate | "Returning customer rate" | From month 2 |
| Pinterest outbound clicks, Etsy views | Pinterest Analytics / Etsy Stats | Leading indicators |

### Targets (these are targets, not forecasts; assumes about 1.5% conversion **(assumption)**)

| | Month 1 (Dec 10 – Jan 9) | Month 2 (Jan 10 – Feb 9) | Month 3 (Feb 10 – Mar 9) |
|---|---|---|---|
| Sessions | 1,200 | 1,000 | 1,600 |
| Conversion rate | 1.5% | 1.3% | 1.5% |
| Orders (all channels) | 18 | 13 | 24 |
| AOV | $65 | $70 | $70 |
| Revenue | about $1,170 | about $910 | about $1,680 |
| Gross profit (about 68%) | about $800 | about $620 | about $1,140 |
| Email subscribers (total) | 120 | 200 | 320 |
| Reviews (total) | 5 | 10 | 18 |
| Wholesale accounts | 0 | 1 | 3 |

January is slow for gifts, so Pinterest and email have to carry month 2. Valentine's and the honeymoon angle drive month 3. At about 25 orders a month, follow `docs/PRICING.md` and move single prints to a print partner.

### Break-even

- Fixed costs a month: Shopify Basic $39 (monthly billing; $29 a month if paid yearly) ([Shopify pricing](https://www.shopify.com/pricing)), domain about $1, Judge.me $0, Shopify Email $0, Etsy listings $1.40 every 4 months. **Total about $41 a month.**
- Profit per single print: $29. **Break-even is 2 prints a month** (41 ÷ 29 = 1.4). One set covers almost 4 months.
- Counting your time at $15/hour and 20 minutes per order ($5), it's still 2 prints a month.
- One-off costs aren't in that: paper is bought in boxes of 20 ($78), so keep at least one box in stock, and the printer is assumed to be one you already have.
- A realistic profit goal: **$500 a month = about 17 single prints, or about 8 orders at a $70 AOV plus one set.**

---

## 7. Future products (using the work you already have)

Ranked by profit per hour of effort.

| Rank | Product | Effort | Price / profit | Why |
|---|---|---|---|---|
| 1 | **New cities by request** (start with **Savannah** and **Athens, GA**, then a poll winner) | Low: new palette, landmarks and seed in the same sketch, about 1 day each | $45, $29 profit; also the reason for a "new drop" email and post | Athens sells locally and to every UGA graduate and parent; Savannah sits next to Charleston for Southern buyers. Each new city is a new Pinterest keyword. Release them as limited drops. |
| 2 | **"Your date as the seed"** custom print: any city, generated from a wedding date, a "met" year, a birthday | Low: change the seed, check it, print | $75, about $59 profit | It plays to the generative idea (a number becomes a street), suits the honeymoon and anniversary market, and can't be copied by Etsy sellers. Wedding and anniversary gifts are a big part of the personalised city print market ([Notonthehighstreet](https://www.notonthehighstreet.com/agiftofhappiness/product/personalised-relationship-milestones-map-print-classic-worldwide-edition), [Etsy example](https://www.etsy.com/listing/864698146)). |
| 3 | **Phone wallpapers (the six palettes)** | Very low: export 6 crops | Free lead magnet, or $6 digital | Grows the email list without discounting. |
| 4 | **Postcard set of 6** (5 × 7 in) | Low: print 4 per sheet at home | $18, about $12 profit | A cheap entry product for markets, cafés and wholesale; a gift add-on at checkout. |
| 5 | **Larger size 18 × 24** through a print partner | Medium: re-crop masters, test a print | $85, about $45 profit | Higher AOV with no self-printing time, but check the paper quality first (`docs/PRICING.md`). |
| 6 | **Framed prints** through a print partner | Medium: test and photograph a sample | $135–150, about $50–60 profit | The upsell buyers ask for most, without you shipping glass. |
| 7 | **Wholesale set for Charleston and Athens shops** via Faire | Medium: Faire listing, line sheet, follow-ups | $22.50 per print wholesale, about $14.50 profit | Steady repeat orders, but lower margin and more printing time. |
| 8 | **Custom city commission** (any city, own palette) | High: research, drawing, revisions | $150+, but many hours | Do it only as a portfolio piece or a premium; don't put it on the menu yet. |

---

## Sources

- USPS 2026 holiday dates: https://www.usps.com/holiday/holiday-shipping-dates.htm and https://about.usps.com/newsroom/national-releases/2026/0922-usps-recommends-2026-holiday-mailing-shipping-dates.htm
- Shopify pricing: https://www.shopify.com/pricing ; https://www.nerdwallet.com/article/small-business/shopify-pricing
- Shopify Email allowance: https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing
- Shopify abandoned checkout: https://apps.shopify.com/built-in-features/abandoned-checkout-recovery
- Shopify gift cards: https://help.shopify.com/en/manual/products/gift-card-products/overview ; https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-gift-card-recipient-fields
- Pinterest for Shopify sellers: https://shopify.com/pinterest ; https://www.gelato.com/blog/pinterest-for-artists ; https://create.pinterest.com/blog/pinterest-seo-tips/
- Instagram / TikTok for artists: https://www.artblr.com/blog/how-artists-are-using-tiktok-and-instagram-reels-to-sell-their-paintings-in-2025 ; https://www.lumaprints.com/blog/webinar-leveraging-tiktok-and-instagram-reels-for-creative-sellers/
- Etsy fees: https://printful.com/blog/how-much-does-etsy-take-per-sale ; https://crosslist.com/blog/etsy-review ; https://blog.marmalead.com/etsy-fees-explained/
- Shopify–Etsy sync apps (not needed for made-to-order): https://apps.shopify.com/shopupz-inventory ; https://apps.shopify.com/etsy-integration-dpl
- Faire Direct and commission: https://www.faire.com/support/articles/360031800672 ; https://www.faire.com/forbrands
- Popup and welcome offer benchmarks: https://popupsmart.com/blog/popup-conversion-benchmark-report ; https://wisepops.com/blog/welcome-popup ; https://www.omnisend.com/blog/email-popup-statistics/ ; https://community.shopify.com/t/raising-the-discount-from-10-to-20-dropped-signup-rates-in-our-client-data/666659
- Reviews: https://judge.me/app/photo-and-video-reviews ; https://apps.shopify.com/judgeme
- Reddit self-promotion: https://redship.io/blog/reddit-self-promotion-rules-2026
- Athens markets: https://www.visitathensga.com/blog/post/holiday-markets-in-athens/ ; https://www.thecraftmap.com/calendar/2026/12/ga
- Charleston shops: https://www.charlestoncvb.com/plan-your-trip/shopping~205/specialty-shops~1167/?
- Personalised city print market: https://www.notonthehighstreet.com/agiftofhappiness/product/personalised-relationship-milestones-map-print-classic-worldwide-edition ; https://www.etsy.com/listing/864698146
