# chetanaditya2902.github.io

Personal portfolio of Chetan Aditya Dasari, Full Stack Engineer. Live at https://chetanaditya2902.github.io/

A static site with no build step, served by GitHub Pages.

## Structure

```
.
├── index.html            # Page content and meta tags
├── 404.html              # Shown by GitHub Pages for unknown URLs
├── assets/
│   ├── css/style.css     # All styles; colour tokens at the top (light + dark)
│   ├── js/main.js        # Theme toggle, copy-email, case study expand
│   └── img/
│       ├── favicon.svg
│       └── og-image.png  # 1200×630 preview card for LinkedIn, Slack, WhatsApp
└── README.md
```

## Editing

- **Colours:** change the tokens in the `:root` block at the top of `assets/css/style.css`. Dark mode values sit right below it.
- **Content:** everything lives in `index.html`, one `<section>` per part of the page.
- Light and dark themes follow the system setting, with a toggle in the nav that remembers the choice.

## Preview locally

Open `index.html` in a browser, or run a local server (needed for the 404 page's absolute paths):

```
python -m http.server 8000
```
