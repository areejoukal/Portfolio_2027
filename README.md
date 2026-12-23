# Areej Oukal — Portfolio Website

الموقع الشخصي لأريج عوكل — مطوّرة Full Stack

**Live site:** https://areejoukal.github.io/Portfolio_2027/

Personal portfolio and client website of **Areej Oukal**, a Full Stack
developer who builds complete web applications — from the interface to the
database — with Laravel and React.

## Features

- **Bilingual Arabic / English** with full RTL/LTR layout flipping
  (Arabic is the default; the visitor's choice is remembered)
- **Light and dark themes**, remembered across visits
- **Fully responsive** design for mobile, tablet, and desktop,
  including a slide-in mobile menu
- **SEO-ready**: meta tags, Open Graph / Twitter cards, JSON-LD structured
  data (Person, WebSite, ProfessionalService), `robots.txt`, `sitemap.xml`
- **Sections**: hero, about, skills (frontend / backend / database / tools
  plus soft skills), selected projects with filtering, services, freelance
  platforms (Mostaql / Khamsat), work process, FAQ, and contact
- **Contact form** with project-type, budget, and timeline fields,
  plus direct email and WhatsApp links
- **Downloadable CV** (PDF)
- Accessible markup: semantic HTML, ARIA labels, keyboard-friendly
  navigation, reduced-motion support

## Tech Stack

Plain, dependency-free front-end — no build step:

- HTML5
- CSS3 (custom properties, flat colors, curved section dividers)
- Vanilla JavaScript (theme/language switching, i18n dictionary,
  project filtering, scroll animations, form handling)
- Google Fonts: Tajawal + IBM Plex Sans Arabic

## Project Structure

```
Portfolio_2027/
├── index.html                  # Single-page site (Arabic default content)
├── css/
│   └── styles.css              # All styles, light/dark themes, responsive rules
├── js/
│   ├── LTR.js                  # Arabic/English translation dictionary
│   └── script.js               # Interactions: theme, language, menu, filters, form
├── images/
│   ├── logo.svg                # "A Infinity" logo
│   ├── favicon.svg             # Favicon
│   ├── profile1.webp           # Portrait photo
│   └── صورة عرض *.webp         # Project cover images (لُقمة / NEXT / محور)
├── files/
│   └── Areej-Oukal-CV.pdf      # Downloadable CV
├── robots.txt
├── sitemap.xml
└── google0da21a8d94236371.html # Google Search Console verification
```

## Run Locally

No build tools needed. Either open `index.html` directly in a browser, or
serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

Deployed with **GitHub Pages** from the `main` branch of this repository:
https://areejoukal.github.io/Portfolio_2027/

The custom domain `areej.is-a.dev` intentionally stays on the older
repository for now, so this repo deliberately has **no `CNAME` file**.
Canonical/OG URLs already point to `https://areej.is-a.dev/` so the domain
can be moved here later without content changes.

## Contact

- Email: areejoukal@gmail.com
- WhatsApp: https://wa.me/972599574129
- GitHub: https://github.com/areejoukal
- LinkedIn: https://www.linkedin.com/in/areejoukal
- Instagram: https://instagram.com/areejoukal
- Mostaql: https://mostaql.com/u/areejoukal
- Khamsat: https://khamsat.com/user/areejoukal
