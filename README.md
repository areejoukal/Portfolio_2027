# Areej Oukal — Portfolio Website

الموقع الشخصي لأريج عوكل — مطورة Full Stack

**Live site:** https://areej.is-a.dev/

Personal portfolio and client website of **Areej Oukal**, a Full Stack
developer with two years of experience who builds complete web applications — from the interface to the
database — with Laravel and React.

## Features

- **Bilingual Arabic / English** with full RTL/LTR layout flipping
  (Arabic is the default; the visitor's choice is remembered)
- **Light and dark themes**, remembered across visits
- **Fully responsive** design for mobile, tablet, and desktop,
  including a slide-in mobile menu
- **SEO/GEO-ready**: meta tags, Open Graph / Twitter cards, JSON-LD structured
  data (Person, WebSite, ProfessionalService, FAQPage), `robots.txt`,
  `sitemap.xml`, and `llms.txt` for AI discovery systems
- **Burgundy identity** (#6E1F3A on white/neutral gray, dark #121214),
  flat colors with no gradients, wavy section dividers, name-and-title
  header with no logo
- **Sections**: hero with audience paths (client / recruiter / developer),
  about, skills (frontend / backend / database / tools plus soft skills),
  selected projects as mini case studies filtered by All / Full Stack /
  Frontend / Backend / Landing Page, services, freelance platforms
  (Mostaql / Khamsat), work process, FAQ, and contact
- **Contact form** with project-type, budget, and timeline fields,
  plus direct email and WhatsApp links
- **Downloadable CV** (PDF)
- Accessible markup: semantic HTML, ARIA labels, keyboard-friendly
  navigation, reduced-motion support

## Tech Stack

Plain, dependency-free front-end — no build step:

- HTML5
- CSS3 (custom properties, flat burgundy palette, wavy section dividers)
- Vanilla JavaScript (theme/language switching, i18n dictionary,
  project filtering, scroll animations, form handling)
- Google Fonts: Tajawal + IBM Plex Sans Arabic + IBM Plex Mono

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
│   ├── favicon.svg             # Burgundy favicon
│   ├── profile1.webp           # Portrait photo
│   └── work-*.webp             # Project covers (Loqma / NEXT / Mihwar)
├── files/
│   └── Areej-Oukal-CV.pdf      # Downloadable CV
├── CNAME                       # Custom domain: areej.is-a.dev
├── robots.txt
├── sitemap.xml
├── llms.txt                    # AI discovery summary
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

Deployed with **GitHub Pages** from the `main` branch of this repository,
served on the custom domain **https://areej.is-a.dev/** (see `CNAME`).
Canonical/OG URLs point to the same domain.

## Contact

- Email: areejoukal@gmail.com
- WhatsApp: https://wa.me/972599574129
- GitHub: https://github.com/areejoukal
- LinkedIn: https://www.linkedin.com/in/areejoukal
- Instagram: https://instagram.com/areejoukal
- Mostaql: https://mostaql.com/u/areejoukal
- Khamsat: https://khamsat.com/user/areejoukal
