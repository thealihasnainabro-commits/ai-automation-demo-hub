# Notes for agents

Static site, no framework, no build step. Netlify publishes `public/`.

- `public/index.html`: page copy, demo introductions, evidence-boundary notice, contact links
- `public/cases.js`: all synthetic scenarios (`window.DEMOS`); loaded before `app.js`
- `public/app.js`: renders the explorers and result board; filters, replay, deep links (`#rv-02`)
- `public/styles.css`: all styling; tokens in `:root`

## Rules to keep

- Never present outcomes as real results. Every demo keeps its synthetic and non-affiliation notices.
- No forms, personal data collection, API calls, keys or trackers.
- Outcomes are hard-coded in `cases.js`, never random or computed.
- A case's `outcome` must agree with its `checks`: any `false` check means `fail`.
- "Pass" means the workflow behaved as expected, even if the document was rejected.
- Yellow (`--notice`) is reserved for synthetic-evidence notices and focus rings.
- Pass and fail always carry an icon and text, not color alone.
- `cases.js` strings are inserted as HTML. Keep that file trusted and hand-written.
