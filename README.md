# SHIKSHAKUL Daycare & School — Frontend Website (v1)

First complete frontend for SHIKSHAKUL. Backend/admin dashboard will be added in a later stage.

## How to open
- Double-click `index.html`, **or** serve the folder: `python3 -m http.server 8000` then open `http://localhost:8000`
- Works offline except Google Fonts (falls back to system fonts) and the Google Map embed.

## Design
- Owner's brand palette: cream `#F5E6D9`, orange `#F68C34`, yellow `#FFD43B`, sky blue `#38A1F3`, green `#7ED957`, peach `#FFB096`, purple `#B993FF`.
- Content sits in a centred rounded cream box with a soft blurred multi-colour gradient on all four sides (thin frame on mobile).
- Playful kindergarten structure: photo-led hero, oversized rounded headings, pill nav/buttons, rounded cards, generous spacing.
- Only actual school photos are used. Photos were re-selected from the owner-provided 376-photo Annual Day set (plus the earlier classroom/student photos for everyday school life). The cultural lamp/prayer photo appears **exactly once** (Events). No photo is repeated across sections except the logo.

## ⚠️ Must replace before launch (owner data)
All editable values live in **`SCHOOL_CONFIG` at the top of `script.js`**:
1. `whatsappNumber` — set to the school owner's number `919310456968` (country code + number, no `+`/spaces). Every WhatsApp button, form and call link updates automatically.
2. `phoneDisplay` — `+91 93104 56968`.
3. `erpPortalUrl` — **PASTE ERP PORTAL LINK HERE** when the portal is live (e.g. `"https://portal.shikshakul.in"`). Until then it stays `""` and the Parent Portal button shows "Parent Portal Coming Soon". This one config value is the only place to change.
4. **Programs & curriculum (DRAFT for owner approval)** — 5 age bands in the `PROGRAMS` data structure at the top of `script.js`: Daycare & Creche 1–2, Playgroup 2–3, Nursery 3–4, LKG 4–5, UKG 5–6. Ages 1–3 = care/play foundation; ages 3–6 = NEP 2020 Foundational Stage play-based curriculum, no formal exams. Each card has a **View Curriculum** button opening a large detail modal (domains, typical day, outcomes, progress sharing). Owner confirmed (2026-12-28) classes run till UKG, so UKG (5–6 years) is a final program. Owner to still confirm: exact age cut-off date, timings and curriculum details. Edit everything in `PROGRAMS` only. Program **timings** are indicative labels (flexible/morning), not confirmed clock times. **No fees/prices and no fee payment on this public website** (owner instruction, 2026-12-28); fee payment happens only inside the separate ERP Parent Portal after parent login.
5. `reviews` — sample design reviews with generic "Parent" labels. Replace with real parent reviews (with permission).
6. `notice` — admissions banner text.
7. **Logo** — `assets/logo-shikshakul.jpg` was cropped cleanly from the owner's Canva screenshot and sits in a black badge. Replace with the transparent PNG/SVG original when the owner shares it.
8. Confirm final spelling **SHIKSHAKUL** (logo) vs Sikshakul (old site). Site uses SHIKSHAKUL.

## Features built
- Sticky pill header + mobile menu, admissions notice banner
- Hero with real photo, trust badges, floating cards/shapes
- Why parents choose us, About, Programs: 5 age-wise cards (Daycare 1–2, Playgroup 2–3, Nursery 3–4, LKG 4–5, UKG 5–6), each with **View Curriculum** opening a large NEP-aligned curriculum detail modal (full-screen on phone, Esc/backdrop close)
- **Program finder**: enter child's age → suggested program → enquiry
- A Day at Shikshakul (daily rhythm), Gallery with filters + lightbox (keyboard arrows/Esc)
- Events (Mother's Day, cultural lamp lighting, Annual Day), Parent reviews
- Admissions steps + **admission enquiry form → WhatsApp** (formatted message, validation)
- **Parent Portal / ERP section**: explains existing parents log in to the separate ERP portal to pay fees, download receipts and see notices. Button link comes from `erpPortalUrl` in `script.js`; while empty it shows "Parent Portal Coming Soon". **No fee payment on this public website.**
- Quick-query chips (Admission/Timings/Visit/Transport/Documents) + free-text WhatsApp query
- FAQ accordion, Location with Google Maps embed + directions link
- Floating WhatsApp button (desktop) + sticky mobile action bar (Call / WhatsApp / Admission)
- Scroll-reveal animations, responsive desktop/tablet/mobile, focus states, alt text, semantic HTML

## WhatsApp automation — now vs later
**Now (frontend):** admission enquiry, quick query and visit buttons open WhatsApp with a neatly formatted, ready-to-send message to the owner number. Fee payment is NOT on this site — it will live in the separate ERP Parent Portal.
**Later (ERP stage):** separate ERP Parent Portal (parent OTP login, fee payment via Razorpay/UPI, receipts, notices) + one admin dashboard managing both website content and ERP. Paste the portal URL into `erpPortalUrl` in `script.js` when live. Secret keys must never be placed in frontend code.

## Extra ideas for next stages
- ERP Parent Portal with online fee payment + downloadable receipts (separate from this public site)
- One admin dashboard (website content + students/fees/notices) with Supabase + Cloudflare Pages hosting
- Hindi/English language toggle
- Admission form saved to database + email/WhatsApp alerts to owner
- Event calendar, holiday list, downloadable prospectus PDF
- Real Google reviews integration, Instagram feed
- Transport route enquiry, birthday/celebration booking

## Files
```
index.html   styles.css   script.js   README.md
assets/  logo/favicon + optimised WebP school photos (hero, about, events, gallery)
```
Images are optimised WebP (~70–230 KB each), lazy-loaded below the fold.
## Sharing / all-device use
- `SHIKSHAKUL-website-single-file.html` (provided alongside this ZIP) is a single self-contained file: CSS, JS and all photos are embedded inside it. Send that one file on WhatsApp/email and it opens on phone, tablet/iPad and laptop without the assets folder. Google Fonts and the Google Map still need internet; everything else works offline.
- Do not send only `index.html` from this folder — without `styles.css`, `script.js` and `assets/` it will look broken, especially on phones.
