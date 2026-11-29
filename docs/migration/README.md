# Next.js → Astro migration

## Architecture and content

The static site now uses Astro 7.4.13, scoped Astro component CSS, shared CSS custom properties, build-time Shiki 4.6.0 highlighting and vanilla browser enhancements. No React, hydration runtime, client-side highlighter, content collections, schemas or runtime server remain. `build.format: 'file'` preserves Netlify's existing clean `.html` URLs.

The seven public routes, 300 section/method anchors (including case), section/method ordering and 278 implementations are preserved. All library/vanilla/spec files and method notes are unchanged. The loader deterministically sorts the existing directories; Markdown uses the same 9.1.0 renderer and `typographer`/HTML options as the original wrapper. Its unused Markdown extensions were removed only after exact output comparison. Displayed export removal retains the original transformation. CodeSandbox tools, dependency pins and both reference files are unchanged.

Jest configuration and the contribution CLI remain in CommonJS. Node.js 24 LTS and Yarn Classic are used for development, CI and Netlify. CI checks linting, tests, production output and static content. Sitemap XML is generated as a static Astro endpoint, replacing the Netlify sitemap plugin. Public images, robots.txt, manifest and icons are byte-identical.

## Dependency review

- Removed runtime packages: `next`, `react`, `react-dom`, `styled-components`, `react-highlight`, `react-modal`, `react-scroll-up`, `is-mobile`, `react-simple-linkify`.
- Removed development packages: `eslint-config-next`, `eslint-config-react-tools`, `require-markdown`, `serve`, `codecov`.
- Added build dependencies: `astro`, `shiki`, `markdown-it`. Markdown retains its original resolved version; Lodash **4.17.21** and date-fns **3.5.0** retain their exact pins.
- Astro preview replaces the separate static server. The official Codecov CI action uploads the existing Jest reports, replacing a legacy uploader that previously ran after every local test command.
- Retained Axios for contribution/CodeSandbox requests; glob, Cheerio and CodeSandbox for contribution and validation tooling; gh-got/readme-filename/replace-in-file for contributor updates; SWC/Jest/jsdom/date-mock for the unchanged tests; Husky/lint-staged/Prettier/ESLint for contribution checks; new.css for the existing visual foundation. Removed one obsolete ESLint import-rule suppression from the CLI after removing the Next.js lint plugin.

## Measurements

Measured locally from `production` at `9f48044fec53053208ac4c337bda7b8af7103ed8` and the migrated production export. Raw bytes use filesystem file lengths, not allocation blocks. Installed packages count root packages, expanding scopes; platform-specific optional packages and nested package counts can vary by host.

| Metric | Next.js | Astro |
| --- | ---: | ---: |
| Direct runtime dependencies | 12 | 3 |
| Direct development dependencies | 23 | 21 |
| Total direct dependencies | 35 | 24 (−31.4%) |
| Installed root/scoped packages | 774 | 765 |
| Exported files | 43 | 20 |
| Complete export, bytes (including public assets) | 3,798,711 | 2,971,388 (−21.8%) |
| JavaScript files in export, bytes | 1,396,516 | 0 |
| Homepage executable JS, raw / gzip bytes | 395,218 / 126,978 | 650 / 446 |
| Library-page executable JS, raw / gzip bytes | 1,354,324 / 404,582 | 3,132 / 1,464 |
| Lodash HTML, gzip bytes | 69,508 | 65,321 |
| date-fns HTML, gzip bytes | 23,057 | 24,430 |

Astro currently inlines all executable scripts; zero emitted `.js` files does **not** mean zero browser JavaScript. Payload measurements include all script sources referenced by each HTML page (including Next.js legacy `nomodule` polyfills), plus executable inline scripts, excluding serialized JSON. Gzip figures sum each script compressed independently; actual browser transfer depends on compression, legacy support and caching. Lazy CodeSandbox code and iframe contents are excluded. The transitive package count decreases only modestly: the current Astro build toolchain accounts for most remaining packages. Raw library HTML is larger because every comparison and hidden test is rendered at build time; total output and total initial browser payload decrease.

Single local runs: original build 12.29 s under its original Node 18.15.0; Astro build approximately 3.5–4 s under Node 24.22.3. These are observations, not a controlled benchmark. Machine-readable values are in [metrics.json](./metrics.json).

## Validation

- Before and after: **278 test suites / 305 tests pass**. ESLint passes. Jest configuration and all executable examples remain unchanged.
- Original production build succeeds under Node 18.15.0. Migrated production build and `yarn install --frozen-lockfile` succeed under Node 24.22.3.
- Exact comparison with original Next.js page-props snapshots: every introduction/footer, section/method ordering, notes, resources and library/vanilla/spec display string matches. Notes add only external-link `rel` attributes.
- `yarn check:static` validates all seven routes, 278 implementations, displayed source/spec text, anchors, sandbox links, metadata, sitemap and byte-identical assets. Netlify's publish directory and clean-URL file layout are verified locally; no Netlify deploy was performed.
- Chromium checks all seven routes and 300 anchors at **1440×1000** and **390×844**, in light/dark modes. Representative deep links exercise capitalization. No application page or console errors; no viewport overflow.
- Browser interactions: original untrimmed case-insensitive prefix matching, global/individual tests (including forced visibility after toggling global tests), clipboard warning, system theme/persistence, storage-denied fallback, native dialog open/close/Escape/backdrop, keyboard focus containment/restoration, scroll locking/restoration, scroll-to-top. JavaScript-disabled content, tests, theme preference and ordinary CodeSandbox links remain readable/usable.
- 28 route screenshots: **25 pixel-identical**, maximum difference **0.056%**, using pixelmatch threshold 0.1 with antialiasing ignored. Eight additional anchored code screenshots were visually inspected: matching layout and content, with expected Shiki token-color differences (up to 2.99% differing pixels). See representative [desktop before](./screenshots/before-desktop.png), [desktop after](./screenshots/after-desktop.png), [mobile dark before](./screenshots/before-mobile-dark.png), [mobile dark after](./screenshots/after-mobile-dark.png).
- axe WCAG A/AA comparison on Lodash in both themes: no new violation types; missing document language, the unlabeled GitHub link and keyboard access to overflowing code are corrected. Search also gains an explicit accessible label. Remaining legacy contrast/empty-content-link findings are described below. This is an automated comparison and targeted keyboard check, not a complete accessibility certification.
- CodeSandbox definition generation succeeds for all 276 methods with existing URLs. Third-party iframes were stubbed during interaction checks to make focus and dismissal deterministic; live third-party availability is not asserted. No sandboxes were created or modified.

Complete local screenshots, differences and logs are in ignored `artifacts/migration/`; they are not required for the production build. Browser checks used isolated Playwright/Chromium and axe tooling in `/tmp`, without introducing browser-test dependencies into the repository.

## Intentional differences

- Native links/page navigation and an anchor to the top replace client routing and scroll animation. Search remains a prefix filter.
- Shiki uses local xcode/hybrid-inspired palettes; token boundaries/colors differ slightly from highlight.js. Shared token classes keep generated HTML smaller. No external theme stylesheet is fetched.
- Native dialog supplies focus containment and Escape dismissal; links remain usable without dialog support or JavaScript. Body scroll is restored after dismissal.
- Initial theme follows saved preference or the system before paint, including when storage is unavailable. JavaScript-disabled pages follow the system preference and show all tests; unavailable JavaScript controls are hidden.
- Accessible landmarks, document language, search/dialog/iframe/badge names, focusable code regions and test-control state are added. Existing sandbox links use real hrefs for progressive enhancement; two methods with no stored sandbox URL omit the previously broken modal trigger.
- Metadata/social image defaults to the production origin when Netlify environment variables are absent. Existing assets and titles are preserved.

## Pre-existing issues and remaining limits

- Next.js 12 fails on the host's Node 26 (`SlowBuffer.prototype` inside bundled jsonwebtoken). Baseline verification used the repository's original Node 18; the migrated site uses supported Node 24 LTS.
- The old local Codecov uploader could not reach codecov.io in the sandbox. Local test results are valid; coverage delivery was not verified. Upload now occurs in CI.
- Existing CodeSandbox URLs are absent for `date-fns/01-interval/areIntervalsOverlapping` and `date-fns/01-interval/isWithinInterval`. Regenerating definition URLs differs from 92 checked-in reference strings, despite unchanged generation code, content and library pins. The reference files are preserved rather than regenerating external sandboxes as part of this migration.
- The original palette has contrast failures, especially dark comment tokens, and two method notes contain empty links. axe reports light-mode violations decreasing from 71 contrast nodes/3 unnamed links to 1/2, and dark-mode contrast nodes from 1391 to 1101. These source-content/palette issues remain for separate work.
- Safari/Firefox, a physical mobile device, live CodeSandbox/YouTube service behavior, Netlify deployment and remote CI completion have not been validated locally. The existing CodeSandbox workflow is preserved with updated Node setup.
