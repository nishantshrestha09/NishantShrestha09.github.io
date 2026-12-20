# ⚡ Nishant Shrestha — NFC Digital Identity & Innovation Portfolio

Premium futuristic single-page portfolio for **Nishant Shrestha**, Robotics
Instructor / Inventor from Biratnagar, Nepal. Opens instantly when someone taps
his **NFC Ring**. Also serves as emergency information profile.

**Live site (after GitHub Pages):** https://nishantshrestha09.github.io

## Sections
Hero (NFC identity + Save Contact vCard + Share) • About • Innovation Journey •
Featured AI Electric Bike • Project Library (filter + detail modal) • R&D •
Technical Skills • Instructor & Workshops • Achievements • Gallery • Socials •
Emergency Profile • Contact

## Tech
Pure HTML/CSS/JS — no build step, fast loading, mobile-first, dark navy +
electric blue, glassmorphism, scroll animations.

## ✏️ How to update content

| What | Where |
|---|---|
| Photo | Real photo lives at `images/me.jpeg` — used in hero, emergency card & gallery. Replace that file to update everywhere |
| Bike photo | `images/bikee.jpg` (original) + `images/bikee-opt.jpg` (1200w web copy) — used in carousel, project card & gallery. Re-run optimize after replacing the original |
| Projects | Add/edit entries in `js/projects.js` (`window.PROJECTS`) |
| Gallery photos | `window.GALLERY` in `js/projects.js` |
| Social links | `CONFIG.socials` in `js/script.js` — currently `#` placeholders except GitHub |
| Emergency contact / medical info | `CONFIG.emergencyPhone`, `bloodGroup`, `allergies`, etc. in `js/script.js`. Number stays hidden until tapped. ⚠️ Anything committed to GitHub is public — only add a number you are OK sharing |
| Email | `CONFIG.email` in `js/script.js` + mailto in `index.html` |

## 🚀 GitHub hosting (free GitHub Pages)
This repo **must be named exactly** `NishantShrestha09.github.io` under account
`NishantShrestha09` so the live URL is `https://nishantshrestha09.github.io`.

1. Create repo named `NishantShrestha09.github.io` (Public) on GitHub
   — or push instructions given by the developer.
2. Push this folder's contents to `main`.
3. Settings → Pages → Source: `main` branch, `/ (root)` → Save.
4. Wait ~1 min, visit the URL.
5. Program your NFC ring/tag with that URL (NFC Tools / TagWriter app).

## 🔒 Privacy notes
- No family phone numbers or exact home address are in the code by default.
- Emergency contact is hidden behind a tap-to-reveal button.
- NFC tap does **not** detect accidents or auto-notify anyone.
