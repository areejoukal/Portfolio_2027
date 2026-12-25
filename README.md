# Areej Oukal — Portfolio Website

الموقع الشخصي لأريج عوكل — مطوّرة Full Stack

**Live site:** https://areejoukal.github.io/Portfolio_2027/

Personal portfolio and client website of **Areej Oukal**, a Full Stack
developer who builds complete web applications — from the interface to the
database — with Laravel and React.

## Features

- Arabic (default) and English with RTL/LTR layouts
- Light and dark themes
- Three selected projects with live demos and source code
- Accessible forms, keyboard support and reduced-motion support
- Self-hosted fonts, responsive images and a strict Content Security Policy
- Olive and gold identity, name-and-title header (no logo), skills and freelance-platform sections

## Tech Stack

Plain HTML, CSS and JavaScript with no build step.

## Project Structure

```
index.html        Page content (Arabic source text)
css/styles.css    Design tokens and styles
js/theme.js       Theme and direction before first paint
js/en.js          English copy
js/main.js        Language, theme, menu and contact form
brand/            Favicon and identity notes (no logo: name + job title)
images/           Project covers, portrait and social image
files/            CV (PDF)
```

Fonts (IBM Plex Sans Arabic + IBM Plex Mono) load from Google Fonts.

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

The repository has a `CNAME` file for `areej.is-a.dev`.

## Contact

- Email: areejoukal@gmail.com
- WhatsApp: https://wa.me/972599574129
- GitHub: https://github.com/areejoukal
- LinkedIn: https://www.linkedin.com/in/areejoukal
- Instagram: https://instagram.com/areejoukal
- Mostaql: https://mostaql.com/u/areejoukal
- Khamsat: https://khamsat.com/user/areejoukal
