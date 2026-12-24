# arya_portfolio

Personal portfolio: plain HTML, CSS and JavaScript, no build step. GitHub Pages serves this repository as is. Live at https://arya020595.github.io/arya_portfolio/.

| Path | What it holds |
|---|---|
| `index.html` | Page structure, hero, case studies and leadership copy |
| `js/content.js` | Editable content: links, metrics, projects, experience, toolbox, screenshots |
| `js/main.js` | Rendering and interaction |
| `css/style.css` | All styles |
| `images/`, `fonts/` | Screenshots (WebP) and the self-hosted Nunito font |

## Add a screenshot

1. Put the WebP file in `images/`.
2. Add its path, width and height to `IMG` in `js/content.js`.
3. Reference its key in a project's `shots` list, in the same file.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.
