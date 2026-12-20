# EditManageShop website

This folder is a complete, self-contained static site for GitHub Pages.
It has no build step and loads nothing from the internet: HTML, CSS, the
language script, icons and real screenshots are all local.

## What is here

```
index.html                     landing page (English, with a Persian switch)
404.html                       not-found page
favicon.ico                    browser tab icon at the site root
robots.txt                     allows search engines
assets/styles.css              page design
assets/site.js                 English/Persian switch, lightbox, copy button
assets/icon.png, favicon.ico   app icon
site.webmanifest               web app manifest
assets/og-image.png            social sharing image (1200 x 630)
assets/screenshots/            screenshots taken from the Windows build
downloads/EditManageShop-1.0.0-win64.zip
                               the Windows app (exe + readme)
.nojekyll                      tells Pages to serve the files as they are
```

`doc/` (singular) is the internal project documentation; `docs/` (plural) is
this public site. They serve different purposes.

## Publish on GitHub Pages

### Option A — deploy from a branch (no workflow)

1. Push the project to GitHub, including this `docs/` folder.
2. Open the repository, then **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/docs**, then **Save**.
5. Wait for the first deployment. The site appears at
   `https://<username>.github.io/<repository>/`.

GitHub only offers the repository root or `/docs` for branch deployments,
which is why the site lives in `docs/`.

### Option B — deploy with GitHub Actions

If Pages is set to **GitHub Actions**, add this workflow as
`.github/workflows/pages.yml`:

```yaml
name: Deploy website

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs
      - id: deployment
        uses: actions/deploy-pages@v4
```

## The download file

`downloads/EditManageShop-1.0.0-win64.zip` contains `EditManageShop.exe` and
`README.txt`, but **not** `shop.db`: the app creates a starter database on
first run, so no real shop data is published.

The ZIP is about 4.6 MB. GitHub warns about files over 50 MB and rejects files
over 100 MB, so this one is fine. For a smaller repository, upload the ZIP to a
GitHub **Release** instead, delete it from `downloads/`, and change the two
download links in `index.html` (the hero button points to `#download`; the
actual link is in the download panel).

After replacing the ZIP, update the hash shown on the page:

```powershell
Get-FileHash docs\downloads\EditManageShop-1.0.0-win64.zip -Algorithm SHA256
```

Put the new value inside `<code id="zipHash">` in `index.html`, and keep the
version number in the filename, the page text and `README.txt` in step.

## Custom domain and previews

- **Custom domain:** none is configured right now; the site is published at
  `https://alishadan.github.io/`. To serve it at `ngarsh.ir` again, add a
  `CNAME` file containing `ngarsh.ir`, point the domain's DNS at GitHub Pages,
  and set the domain in **Settings → Pages**. GitHub then issues the TLS
  certificate, after which **Enforce HTTPS** can be turned on.
- **Canonical URL:** once the address is known, add
  `<link rel="canonical" href="https://example.com/">` to `index.html` and make
  the `og:image` / `twitter:image` values absolute URLs, because some social
  previews do not resolve relative paths.
- **Local preview:** run `python -m http.server 8000 --directory docs` and open
  `http://localhost:8000/`.

## Editing

- All English copy is in `index.html`; the Persian copy is the `FA` object in
  `assets/site.js`.
- The language choice is stored under `editshop.site.lang` in localStorage.
- Colours are defined once at the top of `assets/styles.css`: canvas `#fbfbfb`,
  ink `#161616`, muted `#6b6b6b`, hairlines `#e4e4e4`, accent blue `#2563eb`.
- The layout follows a minimal terminal-style template (numbered sidebar,
  monospace headings, hairline sections, dark download panel). Everything is
  local: no web fonts, scripts or images are loaded from other sites.
- Screenshots are cropped 1748-pixel-wide PNGs captured from the real desktop
  build.
- The contact details live in the footer's About column: English in
  `index.html` (`footer.emailLabel`, `footer.phoneLabel`,
  `footer.messengersLabel`, `footer.websiteLabel`), Persian in
  `assets/site.js`.
