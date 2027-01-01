# Crest shared navigation — v1.0.0 (canonical source)

One navigation component for the three Crest web surfaces. This directory is
the **single source of truth**; the other surfaces vendor a snapshot at build
time (no mutable runtime CDN). Each surface deploys independently on its own
repo's normal pipeline.

| Surface | Repo | How it consumes this source |
|---|---|---|
| Main website | `Crest-IDE/Crest-IDE.github.io` | Bundled by Vite (`src/main.jsx` imports `nav.css`/`nav.js`) |
| Extensions website | `Crest-IDE/Extensions-Registry` | Vendored copies in `site/assets/nav.js` + `nav.css` (copied into `dist/` by `scripts/build_registry.py`); refresh with `scripts/sync-shared-nav.sh` |
| Cext Worker `/cli` | `Crest-IDE/Registry-Staging` | Same CSS/JS inlined into the `CLI_PAGE` template in `src/index.js` (same-origin only, always **after** the login script) |

## Versioning

`VERSION` in `nav.js` and the header comment in both files carry the version
(`1.0.0`). A vendored copy must match the canonical files byte-for-byte at
its recorded version. To update a vendored surface: copy the new canonical
files over, re-run that surface's build/tests, and deploy it independently.

## Mechanics (VitePress 2.0.0-alpha.21 parity)

Three-bar hamburger (staggered rest positions, 225°/135° open rotations,
`.25s` transitions, `.5s` background-color), full-screen mobile screen
(fade + `translateY(-0.5rem)` container rise, `18rem` column, `48rem`
breakpoint), desktop flyout dropdowns (`.1s` close / `.25s` open,
`translateY(-8px)` slide, chevron `rotate(90deg)`→`rotate(-90deg)` over
`.35s cubic-bezier(.4,0,.2,1)`), animated link underline, mobile accordions
(plus icon `rotate(45deg)`), Escape-closes with focus restored to the
trigger, link-click/route/resize close, background scroll lock + `inert`,
and a scoped `prefers-reduced-motion` collapse. Crest improvement over
upstream: clicking the screen backdrop (outside the 18rem column) also
closes the menu.

## Constraints for vendored copies

- Plain same-origin files only — never load this component from a mutable
  third-party CDN, and never on the Worker token page from anywhere but
  inline same-origin code.
- The JS builds DOM with `createElement`/`textContent` only (no markup
  injection) and contains no backticks, template placeholders, or closing
  script-tag sequences, so it can be embedded in the Worker template literal.
- Page must include `nav.css`; without JS the static markup (where a surface
  ships it) remains fully usable.

## Config

See the header comment in `nav.js` and `demo.html` for
`window.CrestNavConfig` (`brand`, `tag`, `homeHref`, `links` with optional
one-level `children`, `github`, `cta`, `active`). Cross-origin surfaces must
use absolute URLs. Static `.cn-nav`/`.cn-screen` markup in a page is wired
in place instead of being re-rendered.
