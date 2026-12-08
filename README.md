# GridTech 2026

Public website for GridTech 2026 (10–11 December 2026, Leo Moggie Convention Centre, TNB Platinum Campus, Bangsar), published with GitHub Pages.

- `index.html` shows the GridTech 2026 portal (a Google Apps Script web app) full-screen. To point it at a new deployment, change `EXEC_URL` in `js/wrapper.js`.
- Deep links: `?page=agenda`, `speakers`, `vvip`, `presentation`, `venue`, `resources`, `feedback`.
- `offline.html` is a self-contained copy of the portal that also works without internet.

Designed & Developed by D&I BP Grid.

## Moving to Cloudflare Pages

The site is ready for Cloudflare Pages, which works with a private GitHub repo and adds security headers.

1. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git → pick this repo, branch `main`.
2. Build settings: Framework preset **None**, build command **empty**, output directory **/**.
3. Deploy, then open the `*.pages.dev` address and check the portal loads.
4. Optional: add a custom domain (for example a TNB subdomain from ICT) under Custom domains.
5. Once it works, the repo can be made private and GitHub Pages turned off.

`_headers` holds the security headers (HSTS, content security policy, no framing, nosniff, referrer and permissions policies). If `EXEC_URL` ever points somewhere other than `script.google.com`, add that address to `frame-src` in `_headers`.

The font (Plus Jakarta Sans, SIL Open Font License) is stored in `fonts/`, so the pages make no Google Fonts requests. The wrapper's styles and script are in `css/wrapper.css` and `js/wrapper.js`; `EXEC_URL` now lives in `js/wrapper.js`.

## Survey results for organisers (`?page=admin`)

`https://gridtech.com.my/?page=admin` opens a passcode screen for the Event Survey & Feedback results. It is not in the menu, and the page holds no data: results load from the Apps Script functions only after the server checks the passcode. The delegates' feedback form is unchanged.

- Passcode: in the content Sheet's **Settings** tab, a row with `adminPasscode` in column A and the passcode in column B (at least 8 characters, 12 or more recommended). If that row is missing or empty, the Script Property `ADMIN_PASSCODE` is used instead. The passcode is read only on the server: the portal sends visitors only the named Settings it needs (registration links, programme PDF, cache time), never this row. Anyone with access to the Sheet can see the passcode. It is never stored in this repo or in the page. Changing it signs out everyone.
- After 5 wrong passcodes in 15 minutes the results page locks for 15 minutes (for everyone). A correct passcode opens a session that lasts 2 hours.
- The dashboard shows total responses, average rating per question, the attend-again split, the rating distribution and the latest comments (with any name, organisation and email the delegate chose to give). It refreshes every 45 seconds and has an Export CSV button with every response.
- The Apps Script files (`Code.gs`, new `Admin.html`) are kept with the other Apps Script source, outside this public repo. The offline copy has no results page.
