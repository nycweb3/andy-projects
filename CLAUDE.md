# CLAUDE.md

Static rebuild of Andy's product-management portfolio (originally on Squarespace at andyh.squarespace.com). English copy, no build step, framework or package manager.

## Running it

```bash
python3 -m http.server 8766
```

Poppins loads from Google Fonts, so previews need network access.

## Layout

- `index.html`: project grid (4:3 covers in `images/projects/<slug>-cover.*`).
- `about.html`: bio plus a grid of school/employer logos from `images/about/`; the portrait has class `portrait`.
- `projects/<slug>.html`: one page per project: title, lede, image carousel (`images/projects/<slug>-N.*`), detail bullets, and a previous/next pager.
- `css/site.css`: all styles; design tokens on `:root`. Add new styles before the `@media` blocks.
- `js/site.js`: mobile menu toggle and carousels (any `.carousel` with `.track`, `.prev`, `.next`, `.dots`).

Header and footer markup is repeated in every page: change it in all eight files together. Project order is the order of the cards in `index.html`; keep each project page's previous/next links in step with it when adding, removing or reordering projects.

## Things to keep in mind

- `projects/ai-testing-automation.html` is behind a soft code lock: an inline `<head>` script adds `.locked` unless `localStorage` holds the page's `data-key`, and `js/site.js` compares the SHA-256 of the entered code with the form's `data-hash`. To change the code, put the new code's SHA-256 in `data-hash` (`printf 1234 | shasum -a 256`). To lock another page, copy its `<head>` script, `.gate` section and `noindex` meta with a new key. It is not real security: the images and repo stay public.

- All links are relative, so the site works from a GitHub Pages project URL or any static host.
- Never put an email address in the pages, source or commit messages. Commits use the GitHub noreply address.
