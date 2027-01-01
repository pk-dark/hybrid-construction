# Hybrid Constructions — Static Website

A responsive multi-page HTML, CSS and JavaScript website.

## Pages
- `index.html` — homepage, hero slider, service cards, featured work, process and NRI progress section
- `projects.html` — category filters and image lightbox
- `services.html` — six service descriptions and project workflow
- `about.html` — company story and principal architect profile
- `estimate.html` — interactive indicative construction budget calculator
- `contact.html` — contact details, WhatsApp enquiry form and map

## Run locally
1. Extract the ZIP.
2. Open the `hybrid-constructions-website` folder.
3. Double-click `index.html` to preview, or open the folder in VS Code and use Live Server.

No build tools, Node.js, paid API or database are required.

## Before publishing — important business checks
1. Confirm the business-approved spelling and address PIN code (623536 vs 623501 appears in the supplied brief).
2. Confirm the 4.9 rating and review count before displaying them publicly.
3. Replace Unsplash demonstration photos with actual Hybrid Constructions project photographs. Current project image captions describe the supplied portfolio; the images are placeholders and must not be represented as actual completed work.
4. Confirm the estimator's per-square-foot rates and floor multipliers with the company. Current values are illustrative only and are not a quotation.
5. Confirm official social profile URLs and map pin.
6. The contact form opens WhatsApp with the entered enquiry; it does not save data to a server.
7. `hybridconstructions.com` requires domain registration, DNS and hosting configuration before it can be used.

## Estimator rates
Edit the three radio values in `estimate.html`:
- Standard: ₹1,800 / sq. ft.
- Premium: ₹2,300 / sq. ft.
- Luxury: ₹3,100 / sq. ft.

Edit the range multipliers and floor factors in `assets/js/app.js` only after the business confirms its pricing method.
# hybrid-construction
