# KoroDev site

A small static portfolio website built with plain HTML, CSS/SCSS, and vanilla JavaScript. The only build step is compiling SCSS to CSS with `sass`; there is no bundler, backend, test suite, or linter.

## Cursor Cloud specific instructions

- Dependencies (`sass`) are installed via `npm install` (already run by the startup update script). `node_modules` is gitignored.
- There are no tests, lint, or production build steps in this repo — `package.json` only defines the `sass` watch script.
- Development workflow (two long-running processes, run in separate terminals/tmux sessions):
  - Compile SCSS in watch mode: `npm run sass` (runs `sass -w scss:css`, watching `scss/` → `css/`). For a one-off compile use `npx sass scss:css`.
  - Serve the static site: any static file server from the repo root, e.g. `python3 -m http.server 8000`, then open `http://localhost:8000/index.html`.
- The generated `css/*.css` and `css/*.css.map` files are committed; running the sass compile regenerates them. Edit styles in `scss/`, not `css/`.
