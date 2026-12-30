# Portfolio: Suraj Vaghela

A static portfolio site that walks recruiters through five projects without making the
underlying repositories public. Plain HTML, CSS and JavaScript: no framework, no build step,
no dependencies.

Live at **https://svog23.github.io/Portfolio/**

**Projects covered:** Troop · Vouchlist · ModelMarketplace · unrot · Kivo

## Design

The profile puts Suraj’s role, prior employers, availability, resume and contact links
beside his projects. On smaller screens the profile comes first, with section links
always available in the header.

- Five project descriptions lead with the product and its results, followed by technical
  details, tools and public links where available.
- Work history, education, certifications and skills follow the projects.
- Georgia headings, IBM Plex Sans text and thin rules separate sections. Blue highlights
  links and the resume download in both themes.
- Content is visible immediately, with no motion or JavaScript required. The theme follows
  the system until a visitor chooses a preference.

## Files

```
index.html                    the whole page
assets/styles.css             tokens, layout, light/dark themes
assets/main.js                theme preference and footer year
assets/suraj-vaghela.jpg      profile portrait
.nojekyll                     serve files as-is (skips Jekyll processing)
.github/workflows/pages.yml   deploys to GitHub Pages on push to main
```

### Portrait

Replace `assets/suraj-vaghela.jpg` with a
square image (roughly 600×600 or larger) using that exact filename.

## Local preview

No build step. Open `index.html` directly, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publishing

Deployment is automated. `.github/workflows/pages.yml` publishes the repository root to GitHub
Pages on every push to `main` (and on manual dispatch), with the Pages source set to
*GitHub Actions*.

To serve from a custom domain, add a `CNAME` file containing the domain and point a DNS record at
GitHub Pages.

## Editing

- **Content**: inline in `index.html`; each project is one `<article>` in `#work`.
- **After editing CSS or JS**: bump the `?v=` value on the `styles.css` and `main.js` links in
  `index.html` (any new string works, such as today's date). Browsers cache these files, and a
  visitor who gets new HTML with an old stylesheet sees a broken layout.
- **Colour and type**: edit the theme variables at the top of `assets/styles.css`.
- **Adding a project**: copy an article in `#work` and update both its ID and heading link.
