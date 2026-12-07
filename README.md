# GridTech 2026

Public website for GridTech 2026 (10–11 December 2026, Leo Moggie Convention Centre, TNB Platinum Campus, Bangsar).

Live at **https://gridtech.com.my/** (Cloudflare Pages project `gridtech2026`, auto-deploys from `main`). `www.gridtech.com.my` redirects there with a 301 (Cloudflare redirect rule, path and query kept). Backups that stay up: https://gridtech2026.pages.dev/ and the GitHub Pages site.

- `index.html` shows the GridTech 2026 portal (a Google Apps Script web app) full-screen. To point it at a new deployment, change `EXEC_URL` in `js/wrapper.js`.
- Deep links: `?page=agenda`, `speakers`, `vvip`, `presentation`, `venue`, `resources`, `register`.
- `offline.html` is a self-contained copy of the portal that also works without internet.

Designed & Developed by D&I BP Grid.

## Moving to Cloudflare Pages

The site is ready for Cloudflare Pages, which works with a private GitHub repo and adds security headers.

1. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git → pick this repo, branch `main`.
2. Build settings: Framework preset **None**, build command **empty**, output directory **/**.
3. Deploy, then open the `*.pages.dev` address and check the portal loads.
4. Custom domains: `gridtech.com.my` and `www.gridtech.com.my` are set up (DNS on Cloudflare, nameservers set at the registrar).
5. Once it works, the repo can be made private and GitHub Pages turned off.

`_headers` holds the security headers (HSTS, content security policy, no framing, nosniff, referrer and permissions policies). If `EXEC_URL` ever points somewhere other than `script.google.com`, add that address to `frame-src` in `_headers`.

The font (Plus Jakarta Sans, SIL Open Font License) is stored in `fonts/`, so the pages make no Google Fonts requests. The wrapper's styles and script are in `css/wrapper.css` and `js/wrapper.js`; `EXEC_URL` now lives in `js/wrapper.js`.
