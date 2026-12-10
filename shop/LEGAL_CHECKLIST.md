# FAÇADES — Legal & admin checklist

Plain-language checklist for selling prints as an individual in Athens, Georgia.
This is not legal advice. Before real sales, have someone qualified review the
site policies and this list (a small-business attorney, or a free legal clinic
if your university offers one for students).

## Already on the website

| Page | Covers |
| --- | --- |
| `legal/terms.html` | Terms of sale: who sells, age 18+, copyright and no-copying/no-AI-use, **non-affiliation with any city, landmark or building owner**, order acceptance and refusal, pricing errors, payment and chargebacks, disclaimer, liability cap, misuse, events outside your control, Georgia law, informal resolution then small claims / Athens-Clarke County courts, individual claims, severability |
| `shop/info.html` | Shipping & returns (part of the terms): timelines, 24-hour cancellation, **delay notice with option to cancel and get a prompt refund** (FTC Mail Order Rule), wrong-address resends, damaged/misprinted/lost replacements, porch-theft help, refunds, "contact me before a chargeback" |
| `legal/privacy.html` | What's collected, processors (Stripe, print partner, carrier, email, GitHub), EU/UK legal basis, retention (7 years for tax), access/correct/delete rights, California "no sale/share", Do Not Track/GPC, breach notice, children |
| `legal/cookies.html` | No cookies or trackers; the two local-storage items and why they're strictly necessary; Stripe's checkout cookies; consent before anything new is added |
| `legal/accessibility.html` | Accessibility statement with a help contact and an offer to take orders directly (reduces ADA-claim risk) |
| `legal/notice.html` | Seller identity, copyright, how to report copies, non-affiliation |
| Cart | "By checking out you agree to the terms of sale and shipping & returns policy" under the Check out button |

## Before the first sale (you have to do these)

- [ ] **Add a real contact email** to `data/site.json` → `contact_email`, then rebuild. Stripe and most consumer laws expect a working contact, and every policy page uses it. A free dedicated address (e.g. a studio Gmail) keeps your personal inbox private.
- [ ] **Register the trade name.** You're selling under a name that isn't your own ("Stamperia Façades" / "FAÇADES"), so Georgia requires a trade-name registration with the Clerk of Superior Court in your county (Athens-Clarke) within 30 days of starting business. Fees vary by county, roughly $150–175 (O.C.G.A. § 10-1-490).
- [ ] **Register for Georgia sales tax** (free, online at the Georgia Tax Center) and turn on Stripe Tax so it's collected at checkout. Georgia says anyone meeting the definition of a "dealer" must register, even if all sales are online.
- [ ] **Check the county/city business license.** Ask Athens-Clarke County about an occupation tax certificate for a home-based business.
- [ ] **Match Stripe to the site.** In Stripe → Settings → Public details, add the same business name, support email, and links to `terms.html`, `shop/info.html` (refunds) and `privacy.html`. Use the same refund policy wording.
- [ ] **Order a sample** from your print partner (or print one at home) so the paper, colour and packaging match what the site promises.
- [ ] **Keep records:** every order, refund, shipping receipt and expense, for at least 7 years. Payment processors report sales to the IRS (Form 1099-K), and you report the income on your own return (Schedule C).

## Worth doing soon

- [ ] **Liability shield:** a Georgia LLC separates personal assets from the business. Not required at this size, but it's the main structural protection against being sued personally.
- [ ] **Trademark search:** search USPTO for "FAÇADES" in posters/printed matter before investing heavily in the name. Federal registration is optional.
- [ ] **Copyright registration** of the six posters with the U.S. Copyright Office. Not required to own the copyright, but needed before suing over copies, and it unlocks statutory damages.
- [ ] **Product liability / small-business insurance**, once sales are regular.

## Notes on the artwork

- US copyright law lets you make pictures of buildings that are visible from public places (17 U.S.C. § 120(a)). All of the landmarks here are drawn by day and from general knowledge, not traced from photos.
- The Eiffel Tower's **night lighting** is protected in France. The Paris print shows it by day, so don't add a lit night version without checking.
- Keep the non-affiliation line in the terms and on the legal notice page.

## Review the policies when anything changes

Update `tools/build.py` (`legal_pages()`, `shop_info()`, `faq()`) and rebuild if you change print partner, prices, the cancellation window, countries you ship to, or add analytics, email marketing or framed prints.

### Sources
- Georgia trade-name registration, O.C.G.A. § 10-1-490: https://law.justia.com/codes/georgia/title-10/chapter-1/article-16/part-3/section-10-1-490/
- Georgia Secretary of State, First Stop Business Guide (sole proprietors register locally): https://sos.ga.gov/sites/default/files/2026-08/First_Stop_Business_Guide.pdf
- Georgia DOR, Sales and Use Tax Registration FAQ: https://dor.georgia.gov/taxes/business-taxes/sales-use-tax/sales-and-use-tax-registration-faq
- Example county trade-name fee ($175, Forsyth County): https://forsythclerk.com/RealEstate/TradeNameRegistration.aspx
