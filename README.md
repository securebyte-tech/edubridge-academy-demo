# EduBridge Academy — Website Demo

A responsive, static academy admissions landing-page demo designed for NexOrbit's portfolio. **EduBridge Academy is fictional** and not affiliated with Alpha Academy, Vital Academy, UNI Science Academy, Dr AQ Khan Academy, or Bright Star Academy.

## Get started

1. Download and extract the ZIP.
2. Open `index.html` in Chrome, Edge, or another modern browser. No build process or package installation is necessary.
3. Preview at desktop and mobile screen widths.
4. To publish to GitHub Pages, **create a new public repository** (for example `edubridge-academy-demo`), upload the files while preserving the `assets` folder, then go to **Settings → Pages → Deploy from a branch → main / (root) → Save**. Use the GitHub Pages URL for the demo; **do not** upload into NexOrbit's live site repository unless intentionally integrating it.

## Files

- `index.html` — accessible content and page structure
- `style.css` — all responsive styling
- `script.js` — mobile menu, program filters, program selection, and inquiry preview
- `assets/favicon.svg` — locally hosted illustrated favicon
- The Faculty section loads eight verified-loading illustrative Unsplash stock portraits as examples. These are not photos of academy staff.

## Functional interactions

- Navigation links and mobile hamburger menu
- Course category filters (`All`, `School`, `Intermediate`, `Entry tests`)
- Faculty showcase with eight fictional subject profiles, illustrative stock portraits and unverified qualification/experience placeholders
- Course-specific inquiry buttons auto-select the correct course
- Required-field validation and an inquiry preview modal
- Copy-to-clipboard button (with a local-file fallback)
- FAQs using native accessible `<details>` elements

## Privacy and marketing accuracy

- The demo **does not send, save, or upload** visitor information anywhere.
- The name, descriptions, teaching pathways, staff profile layouts and stock portraits are illustrative, not claims about an actual academy.
- All eight demo faculty names, teaching histories and qualifications are invented examples, and Unsplash portraits show unrelated people. Do not present any profile as a real teacher or employee; replace with academy-verified staff information and consented photos before deployment.
- It contains no fake testimonials, ranking statistics, examination results, real phone numbers, or invented course fees.
- The top banner identifies the site as a fictional portfolio demo. Do not remove that disclosure when presenting this unlicensed concept as a demo.
- The `robots` meta tag is `noindex, nofollow` to discourage indexing. This is **not a security or access-control mechanism** and does not guarantee that a public demo will stay out of search results.
- Fonts load from Google Fonts when the visitor has internet access; system fallback fonts work offline.
- There are no external libraries, trackers, backend services, or API calls.

## Customizing for a real client

Before deployment for an actual academy:

1. Obtain written approval to use its name, logo, imagery, address, phone number, and official course offerings.
2. Replace all example copy, metadata and the favicon with approved branding.
3. Verify all course names, fees, schedules, batch availability, teacher names, roles, qualifications, experience, and legal/privacy content. Obtain each teacher’s permission to publish their photo; replace all sample stock portraits with approved real faculty photos.
4. Select an approved inquiry channel (email, WhatsApp Business, or a privacy-conscious form service); configure its **verified** contact information. Do not silently collect personal data.
5. Add a real privacy notice if you collect admissions inquiries. Where appropriate, add consent language, anti-spam protection, retention rules, and response procedures.
6. Replace the demo banner only **after** the site is legitimately operated by that real institution and all claims are approved.
7. Use HTTPS, ensure the domain is controlled by the academy, and do a full mobile and accessibility review.

## Suggested portfolio description

> **EduBridge Academy — Concept Website**: A mobile-first admissions landing page for a fictional tuition academy. Includes academic program discovery, course filters, an accessible FAQ, and a privacy-safe inquiry preview. Built with HTML, CSS and vanilla JavaScript by NexOrbit.

## Scope and limitations

This is a **marketing and inquiry UI prototype**, not a live school management system. It does not implement accounts, payments, a student database, live admissions, server-side contact handling, or functional WhatsApp delivery. For real deployment, agree scope and maintenance terms with the client first.