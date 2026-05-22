---
name: Zaller Family and Cosmetic Dentistry Website
description: Full 6-page dental practice website built from scratch in /Users/aidankaufman/Desktop/Zaller Site
type: project
---

A complete static HTML/CSS/JS website for Zaller Family and Cosmetic Dentistry.

**Pages:** index.html (home), team.html, services.html, new-patients.html, financial.html, restorative.html

**Tech:** Vanilla HTML5 + CSS3 + vanilla JS — no frameworks. Google Fonts (Inter + Playfair Display), Font Awesome 6.4 icons via CDN.

**Color scheme (matched to logo):**
- Primary teal: `#2BB5AD` (tooth arc in logo)
- Primary dark teal: `#1E9490`
- Secondary purple: `#8876C0` (tooth body in logo)
- Secondary dark purple: `#7260A8`
- Hero/page banners: gradient teal → purple (matches logo perfectly)

**Images already in /images/:**
- `logo.png` — actual logo (white bg, square)
- `Office.png` — exterior photo of the office (used in hero)

**Image placeholders still needed:**
- office-interior.jpg, dentist-team.jpg, patient-smile.jpg, restorative-dentistry.jpg
- Team member photos (doctor-zaller.jpg, team-member-2..5.jpg)

**Form:** `index.html#contact` — new patient inquiry form, connected to `#contactForm` in main.js. To go live: add `action="https://formspree.io/f/YOUR_ID" method="POST"` and remove `e.preventDefault()` in main.js.

**Why:** Built for the practice to replace or establish a professional web presence. Site is ready to drop into Netlify, GitHub Pages, or any static host.
