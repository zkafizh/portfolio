# Muhammad Azka Hafizh — Portfolio

Personal portfolio website showcasing my journey as an Informatics student at President University, software developer, and IoT enthusiast.

## 🌐 Live Site
**https://zkafizh-portfolio.vercel.app**

## 📋 Sections
- **Hero** — Introduction, CTAs, social links
- **About** — Personal statement + key metrics (GPA, experience, projects, certificates)
- **Education** — President University (S.Kom, GPA 3.63) + MAS Darunnajah
- **Experience** — Teacher at Darul Ma'rifah Islamic Boarding School
- **Projects** — 7 featured projects:
  - **QR Flow** — Automated lead-generation prototype with dynamic QR codes (WhatsApp/Email deep-linking)
  - **Gas Leak Alert** — IoT safety system (ESP32 + MQ-6) with real-time mobile notifications
  - **Web Portfolio** — This website
  - **Khutbatul Arsy Camp** — Event operations & competition coordination
  - **Art Arena** — Public relations & proposal seeking
  - **Zahirul Ma'ala Comparative Study** — Fundraising lead
  - **Sports, Arts & Scouts Week** — PR & invitation management
- **Skills & Certificates** — Marketing & Digital Sales, Software Development + 8 certificates
- **Languages** — Arabic, English (TOEFL 583, English Domestic Excellent)
- **Contact** — Email, phone, LinkedIn, Instagram, location + functional contact form

## 🛠 Tech Stack
- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Grid/Flexbox, animations, dark/light mode
- **Vanilla JS** — Mobile menu, scroll spy, reveal animations, form handling, back-to-top
- **Fonts** — Space Grotesk (display), JetBrains Mono (mono)
- **No frameworks, no build step** — Single-file deployment

## 🔧 Under the Hood
Everything ships in one `index.html` — hand-written HTML, CSS and JavaScript served straight from the repository root. No framework, no build step, no `package.json`: the file you read in this repo is the file the browser gets.

**By the numbers**
- 1 file, 0 dependencies, 0 build steps
- 8 sections, 7 project cards, 8 certificates, 3 languages, all static markup
- ~155 lines of vanilla JS in a single `'use strict'` closure

**Details worth a look**
- **Dark by default.** The light theme only wakes up on `prefers-color-scheme: light`, and the accent deepens from `#00d4aa` to `#00a888` there so contrast survives a pale background.
- **Scroll effects that stay cheap.** Reveal animations run on one `IntersectionObserver` that unobserves each element as soon as it appears, and every scroll listener is registered `passive`.
- **Reduced motion is a real path, not a slower one.** `prefers-reduced-motion: reduce` sets the transition durations to `0ms` and turns smooth scrolling off entirely.
- **The mobile menu keeps its state honest.** `aria-expanded` flips with the panel, Escape closes it, and body scroll locks while it is open.
- **Nav clicks land where you expect.** Anchor scrolling subtracts the sticky header height before jumping, then moves focus to the target.
- **Contact form, no backend.** It posts to Formspree (form `mgakrlgk`) over AJAX, with `aria-live` regions carrying the success and error states.
- **One deliberate omission.** Hero parallax is skipped because `::before` / `::after` cannot be selected for animation — the source says so in a comment.

Every number on the page comes from the actual resume: GPA 3.63, TOEFL 583, 8 certificates, 7 shipped projects.

## 📁 Project Structure
```
portfolio/
├── index.html       # Complete website (single file)
├── IMG_7475.JPG     # Profile photo
└── README.md        # This file
```

## 🚀 Local Development
```bash
# Just open index.html in a browser
# Or serve locally:
npx serve .
# Python: python -m http.server 8000
```

## 📄 License
MIT — Feel free to use as reference for your own portfolio.

---

**Connect with me:**
- 📧 hafizhziyad@gmail.com
- 💼 [LinkedIn](https://linkedin.com/in/zkafizh)
- 📸 [Instagram](https://instagram.com/zkafizh)
- 📍 Bekasi, West Java, Indonesia