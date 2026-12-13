# FAÇADES: legal & IP launch review

Prepared December 10, 2026 for the FAÇADES print shop (sole proprietor, Athens, Georgia). Read it alongside `docs/LEGAL_CHECKLIST.md`, which it updates, and `docs/SHOPIFY_POLICIES.md`, which holds the policy texts to paste into Shopify.

> **This is not legal advice.** It is research and a plain-language summary from public sources, checked against this shop's own files. Fees and rules change, so check each linked official page before you pay or file. Items marked **⚖ Lawyer** are where a qualified person really should look. Free places to start: the UGA Small Business Development Center (free one-to-one business consulting, based in Athens) and UGA's student legal help services. Ask them whether they take small-business or IP questions.

---

## Do before the first sale

You can do all of this for roughly **$300–$450** in total. A trade name with its newspaper notice is about $171 plus the notice cost, the copyright group registration is $85, and the home-occupation form is $20. The occupation tax and the PO box (if you use one) come on top.

| # | What | Why | Cost | Time | Link |
|---|---|---|---|---|---|
| 1 | **Register the six posters with the US Copyright Office as one "Group of Unpublished Works" (GRUW). Do it *before* the first print is sold and *before January 5, 2027*.** | The six posters count as unpublished until a copy is sold. Up to 10 unpublished works by the same author can go on one application, and each is registered as a separate work. Registration is needed before you can sue over copies, and registering before infringement unlocks statutory damages and lawyer's fees. The fee rises on Jan 5, 2027. | **$85** now, **$130** from Jan 5, 2027 | About 1 hour online. The registration counts from the day the Office receives it, though the certificate takes months. | https://copyright.gov/about/fees.html · https://copyright.gov/rulemaking/group-unpublished/ |
| 2 | **Register the trade name "FAÇADES" with the Clarke County Clerk of Superior Court**, then publish the notice in the county legal organ once a week for 2 weeks. | Georgia requires anyone trading under a name that doesn't disclose the owner to register it (O.C.G.A. § 10-1-490). The current checklist mentions "Stamperia Façades". Register the name customers actually see, which is "FAÇADES". | About **$171** (confirm on 706-613-3190) plus a newspaper notice of roughly $40–80 | 1 visit plus 2 weeks of publication | https://georgia.gov/file-dba-doing-business |
| 3 | **Home Occupation Approval (Planning), then the Business Occupation Tax Certificate (Finance), Athens-Clarke County.** | ACC requires Planning approval of a home business *before* it issues the occupation tax certificate, and new businesses must apply before they start trading. If you rent, check that your lease allows a home business. If you live in UGA housing, ask Housing first. | **$20** home occupation fee. The tax depends on the number of owners and employees, so call Finance on 706-613-3050. | 1–2 weeks | https://www.accgov.com/841/Home-Business-Permits · https://accgov.com/138 |
| 4 | **Register for Georgia sales & use tax on the Georgia Tax Center**, then switch on tax collection in Shopify (Settings → Taxes and duties → United States → Georgia) and enter the number. | Posters are taxable goods, and any "dealer" must register even if every sale is online. The Athens-Clarke combined rate is **8%** in 2026. One vendor reports a new 1% local tax (to 9%) from Jan 1, 2027, so check that Shopify's rate matches DOR's rate chart. | **Free** | About 30 minutes. The number arrives by email in about 15 minutes. | https://dor.georgia.gov/how-register-sales-and-use-tax-account · https://dor.georgia.gov/taxes/business-taxes/sales-use-tax/sales-and-use-tax-registration-faq |
| 5 | **Fill in Shopify's store contact details and paste the five policies** from `docs/SHOPIFY_POLICIES.md`. | Shopify's rules and consumer law expect a business name, email, phone (if you have one) and a **physical address**. Use a PO box or virtual mailbox rather than your home address. Note that Shopify warns some disclosures don't accept PO boxes, so a virtual street-address mailbox is the safer option. | PO box or virtual mailbox, roughly $50–$150 a year (optional) | 1 hour | https://help.shopify.com/en/manual/compliance/legal/consumer-protection · https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos |
| 6 | **Make every product claim true.** "Archival matte fine-art paper with **pigment inks**" appears on `shop/info.html`, `shop/index.html` and in `tools/build.py` (FAQ). It is only true on a pigment printer (an Epson SureColor P-series, for example). Don't add "signed", "numbered" or "limited edition" unless every print really is (see §6). | Deceptive product claims break the FTC Act and Georgia's Fair Business Practices Act. Shopify also requires claims to be true. | Free | 15 minutes | https://help.shopify.com/en/manual/compliance/legal/consumer-protection |
| 7 | **Confirm in writing that you own the coursework.** Email your ARGD 4190 instructor or department to ask whether the course had any rights agreement, and keep the reply. Also check that any starter code or classmate contribution is either not in the final sketch or licensed to you. | UGA's IP policy says ordinary coursework is *not* a University assignment, so ownership normally stays with you. Exceptions are sponsored projects, specific assignments and significant use of University resources (§1). | Free | 1 email | https://research.uga.edu/documents/intellectual-property/ |
| 8 | **Bring the website's legal pages into line with Shopify.** `legal/privacy.html`, `legal/cookies.html` and `legal/terms.html` say "Stripe". If checkout moves to Shopify, change them in `tools/build.py` to Shopify / Shopify Payments and rebuild, so the site and Shopify say the same thing. | Two different policies about the same order are a consumer-protection risk and confuse customers. | Free | 30 minutes | — |
| 9 | **Check the licence of `assets/img/in-use/mockup-wall.jpg`.** If it came from a mockup template or stock site, confirm the licence allows commercial use on a shop website. | Mockup and stock licences often restrict commercial use, and that photo is someone else's copyright. | Free | 10 minutes | — |

## Do in the first 90 days

| What | Why | Cost | Link |
|---|---|---|---|
| **Get an EIN** (free, online, minutes) and give it to Shopify, Prodigi/Printful and any wholesale buyer instead of your SSN. | Not required for a sole proprietor with no employees, but it keeps your SSN off forms. | Free | https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online |
| **Set up bookkeeping and a separate bank account.** Track sales, tax collected, paper, ink, postage and Shopify fees. | You owe self-employment tax (15.3%) once net self-employment earnings are $400 or more, plus federal income tax and Georgia's flat 4.99% (2026). Make quarterly estimated payments if you'll owe $1,000 or more. Shopify sends a 1099-K only above $20,000 *and* 200 transactions, but the income is taxable either way. | Free to about $15/mo | https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes · https://irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000 · https://dor.georgia.gov/taxes/important-tax-updates |
| **File Georgia sales tax returns** on the schedule GTC gives you, *including zero returns*. | Missing a return costs penalties even when no tax is due. | Free | https://gtc.dor.ga.gov |
| **Decide on the trademark plan.** Use "FAÇADES™" now. Don't file a federal application yet (§3). | The name is likely to be refused as descriptive, and the $350+ fee isn't refunded. | Free | — |
| **Add a copyright notice to the prints themselves**: `© 2026 Dylan Riegert` in the bottom margin or on the back of each print, and in each product description. | Notice defeats an "innocent infringer" defence and tells buyers who owns the art. | Free | https://www.copyright.gov/circs/circ03.pdf |
| **If you start an email list**: use Shopify Email or Klaviyo with a consent checkbox, your postal address (PO box is fine) in every email, and one-click unsubscribe honoured within 10 business days. | CAN-SPAM. Penalties run up to $53,088 per email. | Free | https://www.ftc.gov/business-guidance/resources/CAN-SPAM-act-compliance-guide-business |
| **Accessibility pass on the Shopify theme**: alt text for every poster, contrast, keyboard checkout. Keep the "I'll take your order directly" offer from `legal/accessibility.html`. | Lowers ADA demand-letter risk (§6). | Free | https://www.w3.org/WAI/standards-guidelines/wcag/ |
| **Ask for a general-liability / home-business insurance quote.** Homeowner's and renter's policies usually exclude business activity. | Cheaper protection than an LLC at this size (§5). | About $15–40/mo | — |
| **Keep a "making-of" file for each poster**: sketch versions, seeds, dates, any reference images with their sources. | It proves authorship and backs up the terms' statement that the landmarks were "drawn from general knowledge and not traced from photographs". Make sure that statement is literally true. | Free | — |

---

## Findings

### 1. Copyright in the artwork

**Who owns ARGD 4190 coursework?** You, almost certainly. UGA's Intellectual Property Policy (research.uga.edu) says the following.
- §II.B: "a faculty member's or student's general obligation to produce scholarly and creative works" is **not** a work for hire or a specific University assignment.
- §II.D: ownership stays with the Originator when there was no significant use of University resources, no sponsored agreement and no specific University assignment. The Originator bears the burden of showing this applies.
- §II.C: if **significant University resources** were used, ownership is *shared*. Office space, library access and stand-alone computers generally don't count. University funding, paid time, support staff and similar do.
- The policy sits under the Board of Regents policy (USG Policy Manual §6.3), which generally vests student-developed IP in the student.

**For this shop:** a p5.js sketch written for a class assignment, with no grant, no sponsor and no paid University help, falls under §II.D, so you own it. Item 7 above is still worth the one email, to get confirmation in writing. **⚖ Lawyer** (or UGA Legal Affairs) only if the course had a sponsor or industry partner, if you used University-paid resources beyond ordinary lab access, or if a classmate or instructor contributed code or design that's in the final posters. One more check: if you made the masters or mockups with UGA-licensed software (an Adobe Creative Cloud education seat, for example), read that licence's commercial-use terms. p5.js itself is free.

**Does the p5.js LGPL licence affect the posters?** No. The LGPL (v2.1) governs the p5.js *library code*: if you distribute a modified p5.js, you must share that modification. It gives no rights in what your program draws. The FSF's GPL FAQ explains that a program's output is generally not covered by the program's licence unless the output copies parts of the program itself. Your PNG and print files don't. The p5.js site's separate Creative Commons licence covers its documentation, not the library or your output.
- Sources: https://p5js.org/copyright/ · https://www.gnu.org/licenses/gpl-faq.html#GPLOutput

**Human authorship.** The Copyright Office registers works by human authors. Algorithmic art from code *you* wrote, with your choice of seed, palette, composition and curation, is a normal registrable visual work. If any part was generated by an AI image tool, it must be disclosed and excluded on the application. Ask a lawyer if that applies.

**How to register.** Every option is filed online at copyright.gov (eCO).
- **Best now: Group Registration of Unpublished Works (GRUW).** It covers up to 10 unpublished works by the same author and claimant, with each registered as a separate work. It costs **$85** until **January 4, 2027**, then **$130**. Putting a picture on a website is display, not publication. Publication happens when a copy is distributed (sold), so file before the first sale. Upload a digital copy of each poster as the deposit.
- **If you sell first: Group Registration for Two-Dimensional Artwork (GR2D)** (new; effective Feb 17, 2026). It covers up to 20 *published* 2-D works first published in the **same calendar year**, for $85 now. I couldn't confirm the fee after Jan 5, 2027. A launch that straddles New Year would split the posters into two groups.
- **Optional:** register the p5.js sketch's source code as a computer program (Single Application, $45, rising to $55 in 2027). This protects the code, not the prints.
- **Timing benefit:** works registered before infringement, or within 3 months of first publication, qualify for statutory damages and lawyer's fees (17 U.S.C. § 412).
- Sources: https://copyright.gov/about/fees.html · https://copyright.gov/rulemaking/group-unpublished/ · https://copyright.gov/newsnet/2025/1078.html · https://copyright.gov/newsnet/2026/1100.html · https://authorsguild.org/?p=56431

**Notice to use.** Use `© 2026 Dylan Riegert` (© or "Copyright", year of first publication, owner's legal name). Put it on the website footer (already there), in product descriptions, and small on each print's margin or back. "All rights reserved" is harmless but has no legal force in the US. The "no AI training" line in `legal/notice.html` is a contractual statement, fine to keep.
- Source: https://www.copyright.gov/circs/circ03.pdf

### 2. Depicting buildings and landmarks

**Bottom line: low risk, as long as you keep the daytime Eiffel Tower, the non-affiliation line, and landmark names in descriptive use only.**

| Landmark | Issue | Risk |
|---|---|---|
| All six cities' streets and façades | 17 U.S.C. § 120(a): once a *building* is constructed in or visible from a public place, its architectural-work copyright doesn't stop pictures, paintings or other pictorial representations of it. Architectural works are only protected at all if built after Dec 1, 1990. | **Non-issue** |
| Eiffel Tower (1889), Sacré-Cœur, Westerkerk, São Jorge Castle, Elevador de Santa Justa (1902), El Capitolio (1929), El Morro, Nahargarh, Jantar Mantar, St. Michael's | All far older than any copyright term, so they're in the public domain. § 120(a) isn't even needed. | **Non-issue** |
| Ravenel Bridge (2005) | Bridges aren't "buildings" under the architectural-works rule, so there is no architectural copyright. Drawing it is free. | **Non-issue** |
| **Eiffel Tower at night** | The tower's operator (SETE) says the daytime image is free to use, but treats the **night lighting and sparkle** as a protected artistic work and requires authorization and a fee for commercial use of night images. Enforcement is rare and its reach in the US is unclear, but don't make a night or "sparkle" Paris print or mockup without a licence. | **Real but avoided.** The current print is by day. |
| Trademark claims on building images | In *Rock & Roll Hall of Fame v. Gentile* (6th Cir. 1998), the court lifted an injunction against a poster of the museum because the building's image wasn't shown to function as a trademark. Landmark owners rarely win these claims against art prints. | **Low** |
| "Rainbow Row" | A RAINBOW ROW mark for *furniture* (Class 20, Charleston Gardens) appears in aggregator records with an unclear, possibly dead, status. A "THE RAINBOW ROW" Class 35 mark belongs to someone else. "Rainbow Row coral" as a colour name describing what the print shows is descriptive fair use (15 U.S.C. § 1115(b)(4)). Don't make "Rainbow Row" a product or brand name. | **Low** |
| El Capitolio / Havana | No US trademark issue found. Selling US-made posters that depict Cuba raises no sanctions issue, because no Cuban-origin goods or payments are involved. | **Non-issue** |
| Palette names ("Charleston green", "Hawa Mahal rose") | Descriptive colour names inside product copy, not brands. A CHARLESTON GREEN filing exists, but descriptive use of a colour name doesn't infringe. | **Low** |

**One real risk to manage: reference photos.** Buildings are free to draw, but *photographs* of them are copyrighted. If any landmark outline was traced or closely copied from someone's photo, that could infringe the photographer's copyright. The terms say the landmarks were "drawn from general knowledge and not traced from photographs", so keep that literally true and keep your process files.

**If you ever ship to Europe:** France's freedom-of-panorama exception covers only non-commercial use, but every Paris landmark in the series is in the public domain anyway. The night-lighting rule matters more there.

- Sources: https://www.law.cornell.edu/uscode/text/17/120 · https://www.toureiffel.paris/en/business/use-image-of-eiffel-tower · https://law.justia.com/cases/federal/district-courts/FSupp2/71/755/2515490 · https://swanturton.com/chuck-gentile-demolishes-building-trade-mark-claim/ · https://trademarkdir.com/trademark/rainbow-row-78314623

### 3. The "FAÇADES" brand name (knockout check)

**What I searched:** web-indexed USPTO records (Justia and trademark aggregators) and shop and brand searches for "Facades", "Façades" and "Facade" in posters, prints and wall art. I could not query the USPTO's live database directly. **Run the official search yourself** before relying on this: https://tmsearch.uspto.gov. Search `facade*` and `façade*` in Classes 16, 20, 27 and 35, plus coordinated classes.

**What turned up:**
- **FACADES**, Reg. No. 1753308, for plastic wallcoverings (Class 27). **Cancelled** in 1999. Not a bar.
- **FACADES+**, Reg. No. 4616688 (The Architect's Newspaper), for architecture education and conference services and related training materials. **Live**, but for different services and buyers. Low conflict risk; don't use a "+" or a conference-style presentation.
- **Facades, Inc.** (furniture, Class 20), and FÁCIL FAÇADES and FLEXFACADES (building products). Different goods.
- **Unregistered uses in the same market:** UnderConsideration's "Facades Art Prints" poster series, 1861's "Façades de Montréal" art print, and many "facade print" listings on Desenio, AllPosters and Etsy.
- No live registration for FACADES on posters, prints or wall art showed up.

**Assessment:**
- **Infringement risk to you: low.** I found no live conflicting mark for the same goods.
- **Protectability: weak.** For prints that *depict building façades*, "FAÇADES" directly describes the goods' subject matter. The USPTO would very likely refuse it as **merely descriptive** (Lanham Act § 2(e)(1)), and the market already uses the word descriptively. You couldn't stop others using "facades" for facade prints.

**Recommendation:**
- **Do not file now.** The base application fee is **$350 per class** (2025 fee rule, still current). There's a **+$200 per class** surcharge if you don't use the USPTO ID Manual wording, and +$100 for missing information. Expect a descriptiveness refusal, and fees aren't refunded.
- **Use "FAÇADES™"** freely. ™ needs no registration. Never use ® unless registered.
- If the brand grows, ask a trademark lawyer **⚖ Lawyer** about one of these routes:
  - a distinctive composite, such as "FAÇADES by Dylan Riegert" with a stylized logo, which still requires a disclaimer of "FAÇADES";
  - the Supplemental Register after use;
  - registering after 5 years of substantially exclusive use (acquired distinctiveness).
- Your own name and the "No. 01–06" series styling are the more protectable assets.
- Sources: https://www.uspto.gov/trademarks/fees-payment-information/summary-2025-trademark-fee-changes · https://trademark.justia.com/861/85/facades-86185027.html · https://trademark.justia.com/741/67/facades-74167440.html · https://underconsideration.com/fpo/archives/2014/09/facades-art-prints.php · https://1861.ca/products/affiche-facades-de-montreal · https://www.uspto.gov/trademarks/search

### 4. Fonts (Instrument Serif, Inter, SIL OFL 1.1)

**Allowed.** The OFL FAQ confirms these uses:
- using OFL fonts in print publications, posters and logos;
- that you remain the copyright holder of artwork made with them;
- that embedding or referencing a font in a document does not change the document's licence;
- that hosting them as web fonts on a site, including a Shopify theme, is allowed.

The conditions:
- don't sell the font files by themselves;
- keep the licence with any font files you distribute (already in `assets/fonts/OFL-*.txt`; upload them to the theme's assets too);
- if you *modify* a font, don't use a Reserved Font Name for the modified version.

Attribution in the colophon is optional. The site already credits both.

- Sources: https://openfontlicense.org/ · https://tug.ctan.org/fonts/gentium/OFL-FAQ.txt

### 5. Business setup in Athens-Clarke County

- **Sole proprietor vs LLC.**
  - Sole proprietorship is automatic and free. You're personally liable for business debts and claims.
  - A Georgia LLC costs about **$100 (+$10 fee)** to form and **$50 a year** to renew (due by April 1, $25 late penalty). It shields personal assets from *business* debts, but not from claims about your *own* acts, such as copyright infringement you commit yourself. It also only works if you keep finances strictly separate.
  - At about 2–25 orders a month of low-risk paper goods, **stay a sole proprietor, plus insurance and good policies**. Revisit an LLC when sales pass about $10–20k a year, when you sell wholesale or consign to galleries, or when you hire help.
  - If you form an LLC *later*, the copyright stays yours unless you assign it in writing. **⚖ Lawyer/accountant** for the switch.
  - Sources: https://georgia.gov/register-llc-georgia-secretary-state · https://www.legalzoom.com/articles/how-much-is-an-llc-in-georgia
- **Trade name.** Required for "FAÇADES" (O.C.G.A. § 10-1-490). File at the Clarke County Clerk of Superior Court (325 E Washington St, Room 450). The fee is about **$171**, and the notice is published twice in the county legal organ. A 2026 bill (HB 158) would move this to a statewide GSCCCA registry from Jan 1, 2027. Its status is unclear, so ask the clerk.
  - Sources: https://georgia.gov/file-dba-doing-business · https://www.harborcompliance.com/agency/clarke-county-clerk-of-superiorstate-court · https://www.billtrack50.com/billdetail/1808069
- **Home business.** File a Home Occupation Application with ACC Planning ($20; 120 W Dougherty St; 706-613-3515; standards in Code § 9-15-16), then apply for the **Business Occupation Tax Certificate** with Finance (706-613-3050) before you start trading. It renews every year by April 1, with a 10% penalty if late.
  - Sources: https://www.accgov.com/841/Home-Business-Permits · https://accgov.com/138 · https://athensceo.com/news/2026/03/business-occupation-tax-renewal-applications-due-wednesday-april-1
- **Sales tax.** Register free on the Georgia Tax Center. Collect on Georgia-addressed orders (8% in Athens-Clarke in 2026; rates vary by delivery address, and Shopify computes them). You don't need to collect in other states until you meet their economic-nexus thresholds. Georgia's own is $100k or 200 transactions; most states are similar. Shopify flags when you get close.
  - Sources: https://dor.georgia.gov/how-register-sales-and-use-tax-account · https://www.salestaxhandbook.com/georgia/rates/clarke-county
- **EIN.** Free and optional for you (see the 90-day list).
- **Income and self-employment tax.**
  - Report the business on Schedule C, and pay SE tax on Schedule SE (15.3% on 92.35% of net earnings, once net SE earnings are $400 or more). You must file even if you're claimed as a dependent.
  - Georgia income tax is a flat 4.99% for 2026.
  - Shopify's 1099-K threshold is over $20,000 *and* over 200 transactions, but all income is reportable.
  - Keep records 7 years. A one-off session with a tax preparer before April is worth it (**accountant**, not lawyer).
  - Sources: https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes · https://dor.georgia.gov/taxes/important-tax-updates · https://irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000

### 6. Consumer-protection requirements

- **FTC Mail, Internet, or Telephone Order Merchandise Rule.**
  - You must have a reasonable basis to ship within the time you state ("printed in 2–5 business days"), or within 30 days if you state none.
  - If you can't meet it, you must notify the buyer *before* the deadline and offer the choice to consent to the delay or cancel for a prompt refund. Silence counts as consent only for a delay of up to 30 days; longer delays need express consent.
  - "Prompt" refund means within 7 working days for cash or check, and within one billing cycle for card charges.
  - `shop/info.html` already promises a delay notice and a cancel option. Keep the 2–5 day promise realistic around exams and holidays, or lengthen it.
  - Source: https://ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule
- **Refund policy disclosure.**
  - No federal law forces a returns policy, and I found no Georgia statute requiring a specific online refund-policy posting.
  - Shopify's terms and consumer-law guidance expect a clear policy covering the window, who pays return shipping, and how and when refunds are made.
  - A "no change-of-mind returns for made-to-order goods" policy is lawful if it is clearly disclosed *before* purchase. Shopify links it in the checkout footer, and your cart already shows the agreement line.
  - Georgia's Fair Business Practices Act (O.C.G.A. § 10-1-390 et seq.) prohibits deceptive practices generally, so honour exactly what the policy says.
  - Source: https://help.shopify.com/en/manual/compliance/legal/consumer-protection
- **Accessibility (ADA).**
  - Federal courts disagree on whether an online-only shop's website is a "public accommodation". The 11th Circuit (Georgia) held in 2021 that websites aren't, but that opinion was **vacated as moot**, so the law here is unsettled.
  - Small Shopify shops do receive demand letters.
  - The practical defence is the one you have: aim for WCAG 2.2 AA, use alt text for every poster, publish an accessibility statement, and offer to take orders by email.
  - **⚖ Lawyer** if a demand letter arrives. Don't ignore it and don't pay it without advice.
  - Sources: https://law.justia.com/cases/federal/appellate-courts/ca11/17-13467/17-13467-2021-04-07.html · https://www.hklaw.com/en/insights/publications/2022/01/11th-circuit-vacates-opinion-holding-that-websites-are-not-ada-public
- **Privacy policy.**
  - Required in practice. California's CalOPPA applies to any commercial site collecting personal information from California residents, whatever the size or location, and you ship to California.
  - It must say what you collect, who you share it with, how people can review or change it, and how you respond to Do Not Track.
  - On Shopify, *Shopify itself* collects checkout, device and usage data (including cookies for checkout, fraud prevention and, unless you turn them off, Shopify analytics). Name Shopify and Shopify Payments. Turn on Shopify's **Customer privacy** settings (cookie banner, and the "Your privacy choices" opt-out page if you ever run ads or pixels).
  - CCPA's heavier duties don't apply at your size (under the $25M+ revenue thresholds), but honouring access and deletion requests is good practice. The text in `SHOPIFY_POLICIES.md` does this.
  - Sources: https://www.iubenda.com/en/help/122078-caloppa/ · https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos
- **CAN-SPAM** (email list):
  - honest From and subject lines;
  - identify the email as an ad if it is promotional;
  - a valid postal address (a registered PO box is OK);
  - a clear unsubscribe honoured within 10 business days, with no conditions.
  - Only email people who ticked the marketing box (Shopify's "Email me with news and offers").
  - Source: https://www.ftc.gov/business-guidance/resources/CAN-SPAM-act-compliance-guide-business
- **Claims to avoid unless true:**
  - **"Pigment inks"** appears on `shop/info.html` (Paper & printing and FAQ) and in `tools/build.py`. It's true only on a pigment printer. On a dye-ink printer, say "archival matte paper" and drop "pigment". Also keep "archival" honest: acid-free paper and lightfast inks.
  - **"Signed", "numbered", "limited edition".** `docs/PRICING.md` calls the series "signed, numbered, archival". The live site doesn't say this, and it shouldn't unless it's true for every copy. Edition claims carry extra duties. California (Civ. Code § 1740 et seq.) and New York (Arts & Cultural Affairs Law art. 15, for prints over $100) require written disclosures for fine-print multiples, such as edition size, how the multiple was made and whether it's signed. Selling made-to-order open editions avoids all of this. If you later sell a signed, numbered edition, **⚖ Lawyer** for the disclosure sheet.
  - **"Made in USA"**: only if all or virtually all of it is, under the FTC Made in USA Labeling Rule.
  - **"Museum quality" or "lasts 100 years"**: only with a test rating (Wilhelm, for example) for your exact paper and ink.
  - **Fake urgency**: made-to-order means no "only 3 left" counters. Shopify bans misleading urgency.
  - **Reviews**: no reviews written by you, friends or family without disclosure. The FTC rule on fake reviews took effect in 2024 (16 CFR Part 465).
  - **"Free shipping"**: true now. Keep it true or update everywhere at once.
  - Sources: https://california.public.law/codes/civil_code_section_1742 · https://nysenate.gov/legislation/laws/ACA/15.01 · https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-323 · https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465

### 7. Shopify's own policies

Ready-to-paste texts are in **`docs/SHOPIFY_POLICIES.md`**: Refund, Privacy, Terms of service, Shipping and Contact information. They follow the existing `legal/*.html` and `shop/info.html` exactly:
- 2–5 business days printing, then 3–6 days shipping;
- 24-hour cancellation;
- delay notice with the option to cancel;
- 30-day damage, misprint or wrong-item replacement or refund, with no return needed;
- reprint of lost parcels;
- 14-day "delivered but missing" help;
- resend at the customer's postage if the address was wrong;
- no change-of-mind returns;
- refunds in 5–10 business days;
- US only;
- Georgia law and Athens-Clarke courts.

They name Shopify and Shopify Payments in place of Stripe. Fill in every `[PLACEHOLDER]` before pasting. **⚖ Lawyer** (optional but recommended): have the Terms' liability cap, class-action waiver and governing-law clause reviewed once, since those are the clauses most often challenged.

---

### Corrections to existing project files (for when you next edit)
- `docs/LEGAL_CHECKLIST.md` says the trade name is "Stamperia Façades". Register the name in actual use, "FAÇADES".
- The site's privacy, cookie and terms pages name Stripe. Update them to Shopify if checkout moves (see item 8).
- `docs/PRICING.md` says "signed, numbered". Remove it, or make it true and add the disclosures above.
