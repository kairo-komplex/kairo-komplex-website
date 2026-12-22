# Kairo Komplex

An open-source artist profile for Kairo Komplex, built as a lightweight static site.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy

The included GitHub Actions workflow deploys the site to GitHub Pages when changes are pushed to `main`. Enable **Settings → Pages → Build and deployment → GitHub Actions** in the repository if Pages is not already enabled.

The canonical URL, sitemap, and robots directives use:
`https://kairo-komplex.github.io/kairo-komplex-website/`

## Discoverability

The page includes descriptive metadata, semantic HTML, structured data, a sitemap, and a `robots.txt` that permits search and AI crawlers. These signals make the site easier to discover, but do not guarantee that any particular search engine or AI assistant will index or refresh it.

## License

Released under the MIT License. See [LICENSE](LICENSE).
