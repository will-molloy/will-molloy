# Changelog

## [1.2.2](https://github.com/will-molloy/will-molloy/compare/v1.2.1...v1.2.2) (2026-12-04)


### 🐛 Bug Fixes

* allow the RUM beacon to report to cloudflareinsights.com ([8464798](https://github.com/will-molloy/will-molloy/commit/8464798798572a8aaaa2ccc9af7995f9cac6d9cd))


### ♻️ Refactoring

* build the Content-Security-Policy in a shared module ([7f282bd](https://github.com/will-molloy/will-molloy/commit/7f282bd2f8a86c5d032a0f6064868499aac0aa83))


### ✅ Tests

* report each mismatched header and check the CSP separately ([b2daa1a](https://github.com/will-molloy/will-molloy/commit/b2daa1aa1d28bfce9aacff05a7c9d18a618d717a))
* smoke test production with Playwright after each release ([c6baa0e](https://github.com/will-molloy/will-molloy/commit/c6baa0e8fd90d7ef3854f4a7b36137816174a6a2))
* smoke test production with Playwright after each release ([#214](https://github.com/will-molloy/will-molloy/issues/214)) ([1a9ed66](https://github.com/will-molloy/will-molloy/commit/1a9ed66d94e5efc6ef432399e9f56aa958683089))
* summarise the smoke test results in the job summary ([ddc91d3](https://github.com/will-molloy/will-molloy/commit/ddc91d37fc5d8c9a65aa2167546ec2969008d30c))


### 👷 CI

* group JS dependency updates in Renovate ([3ea658a](https://github.com/will-molloy/will-molloy/commit/3ea658a7d5455af2eb0f52853cd344fbb462c547))
* rename tests/ to e2e-tests/ so Renovate updates its dependencies ([#216](https://github.com/will-molloy/will-molloy/issues/216)) ([fa0cef4](https://github.com/will-molloy/will-molloy/commit/fa0cef41fed3cffbf02c88c8218537433fdc682d))

## [1.2.1](https://github.com/will-molloy/will-molloy/compare/v1.2.0...v1.2.1) (2026-12-03)


### 🐛 Bug Fixes

* allow the Cloudflare RUM beacon in the Content-Security-Policy ([#212](https://github.com/will-molloy/will-molloy/issues/212)) ([a232033](https://github.com/will-molloy/will-molloy/commit/a232033aa3f0015de589ff0fd828528a62fee6c7))

## [1.2.0](https://github.com/will-molloy/will-molloy/compare/v1.1.0...v1.2.0) (2026-12-03)


### ✨ Features

* change the scenery with the visitor's time of day ([c233b9d](https://github.com/will-molloy/will-molloy/commit/c233b9d2a0010cc046b2c6b04d616824320afe04))
* enlarge the link logos with the viewBox ([12e4f44](https://github.com/will-molloy/will-molloy/commit/12e4f44b75713385c2c1dafe7214c2e3d6dc11ea))
* generate the background scenery and change it with the time of day ([#209](https://github.com/will-molloy/will-molloy/issues/209)) ([6e124a2](https://github.com/will-molloy/will-molloy/commit/6e124a29242f4a419ae88b41c7f8118dcdcbc5b9))
* replace the background photos with a generated SVG landscape ([f3af365](https://github.com/will-molloy/will-molloy/commit/f3af3652404f74329d51939eb24b8853f1187b6e))
* send security headers from Cloudflare Pages ([e09b2a1](https://github.com/will-molloy/will-molloy/commit/e09b2a10fb971a0ab811e36512c225af611eff4c))


### ⚡ Performance

* inline the Lato font as a data URL ([25aff54](https://github.com/will-molloy/will-molloy/commit/25aff54b4082108c4d9608e604c2b550a974b10f))


### 👷 CI

* deploy to Cloudflare Pages instead of GitHub Pages ([c5c1118](https://github.com/will-molloy/will-molloy/commit/c5c111833ae9abc5ce225923e9683a8dad698ba1))
* deploy to Cloudflare Pages with security headers ([#210](https://github.com/will-molloy/will-molloy/issues/210)) ([6c09bdd](https://github.com/will-molloy/will-molloy/commit/6c09bddd3ae3c6c5f2ac8ab653d2678a4a541b6b))
* disable the README card animations ([c7a0045](https://github.com/will-molloy/will-molloy/commit/c7a0045114b26039522af48c362b6c986d1f9f8c))
* generate the README stats cards weekly onto a stats branch ([#207](https://github.com/will-molloy/will-molloy/issues/207)) ([290e749](https://github.com/will-molloy/will-molloy/commit/290e749fd4709d6f94d56023d7caf6415cdd4b30))
* keep the readme-stats branch history and flatten its files ([e0be120](https://github.com/will-molloy/will-molloy/commit/e0be120641a43d39fc0724e2cecea98e88249861))
* rename the README cards workflow and branch to readme-stats ([40c8c7b](https://github.com/will-molloy/will-molloy/commit/40c8c7b543d3bb7bdcdd1aa395f37789a13e4bb2))
* weight the top languages by size and exclude mirror repos ([ada4f1c](https://github.com/will-molloy/will-molloy/commit/ada4f1c806184fe78fd5151758bc54f3282f3ef0))

## [1.1.0](https://github.com/will-molloy/will-molloy/compare/v1.0.1...v1.1.0) (2026-12-01)


### ✨ Features

* add a canonical link and Person structured data for search ([8c6615a](https://github.com/will-molloy/will-molloy/commit/8c6615ab269b93961a17b6383bda0ab25d188f23))
* add Open Graph tags for link previews ([4983ba4](https://github.com/will-molloy/will-molloy/commit/4983ba49a80e6c09df243683d69062ea9b0a216f))
* block AI crawlers in robots.txt ([999be62](https://github.com/will-molloy/will-molloy/commit/999be62a2def4056690e4e0c2631ba86d361fef6))
* highlight the icon links on keyboard focus ([abfa87d](https://github.com/will-molloy/will-molloy/commit/abfa87d63dcfbc09ffdb804fdf7fa5a2bfd73239))


### 🐛 Bug Fixes

* darken the icon outlines to meet contrast guidelines ([6466a68](https://github.com/will-molloy/will-molloy/commit/6466a68ae0598ae3f6381ee9c92e25528a3173ab))
* fit the page to the visible viewport on mobile ([b39486c](https://github.com/will-molloy/will-molloy/commit/b39486c1bd481fe3cd65f2d8aec7fe75eaa6be7f))
* name the icon links for screen readers ([28ef5a1](https://github.com/will-molloy/will-molloy/commit/28ef5a10e2f6650ccc1bf22b2330bebf5e9daa88))
* round the focus outline around the icon links ([3a9a79c](https://github.com/will-molloy/will-molloy/commit/3a9a79c08513c1fbfd8a2d67c824fd7143a7925c))
* size the background to the page width so Windows shows no horizontal scrollbar ([32d3914](https://github.com/will-molloy/will-molloy/commit/32d39146307649f854a8dd044c7a0b3a4ab6b8b3))


### 📝 Documentation

* backfill the changelog for v1.0.0 and v1.0.1 ([44e0da1](https://github.com/will-molloy/will-molloy/commit/44e0da1d3c6450eb46659ad22dfeaf25fc5dd207))
* swap the README build and Codecov badges for the release badge ([c448196](https://github.com/will-molloy/will-molloy/commit/c448196a7d66c80505438fc51025bf57b78bfbe3))


### ♻️ Refactoring

* replace the React app with a static page ([8a38d99](https://github.com/will-molloy/will-molloy/commit/8a38d99f347aa4989d491c37b6a4a085b53d5f98))
* replace the React app with a static page ([#205](https://github.com/will-molloy/will-molloy/issues/205)) ([cb173d1](https://github.com/will-molloy/will-molloy/commit/cb173d1a5a16f806e310eff69af748cf11f0c520))


### ⚡ Performance

* shrink the favicon and touch icon ([ff037d3](https://github.com/will-molloy/will-molloy/commit/ff037d332527897ef23180e2202bb00564124f3f))
* subset Lato to the page's text ([94fb64b](https://github.com/will-molloy/will-molloy/commit/94fb64b50462637f6d4aa2d6a03160fe2a3bdf34))


### 👷 CI

* release with release-please and lint commits with commitlint ([7639351](https://github.com/will-molloy/will-molloy/commit/7639351b7c1034ef16e3efb971a3a8080e5b0824))

## [1.0.1](https://github.com/will-molloy/will-molloy/compare/v1.0.0...v1.0.1) (2023-07-10)

* Automate release/tag and codecov tweak ([d6a6f89](https://github.com/will-molloy/will-molloy/commit/d6a6f896b4d23908a5b33793443671d9f669f2ac))

## [1.0.0](https://github.com/will-molloy/will-molloy/releases/tag/v1.0.0) (2023-06-11)

* Initial release
