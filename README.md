# AI Automation Demo Hub

A static, single-page demo library containing 36 authored synthetic scenarios across three proposed workflows:

- **Riviera** — hospitality voice agent (12 scenarios)
- **Patientdesk.ai** — dental front desk (12 scenarios)
- **Locata** — referral and authorization document validation (12 scenarios)

Each scenario preserves the supplied source fields: `id`, `category`, `difficulty`, `input`, `expected`, and `risk`. The site provides topic and difficulty filters.

## Evidence boundary

All scenario data is synthetic and written in advance. The website does not run an AI model, execute tests, assign pass/fail outcomes, or connect to external systems. No product belonging to Riviera, Patientdesk.ai, or Locata was accessed or evaluated. These examples are workflow concepts only, not vendor benchmarks or performance claims.

The scenario payload is embedded in `public/cases.js` as compressed JSON and decoded in the browser. The explorer UI is in `public/app.js`; the static page and styling are in `public/index.html` and `public/styles.css`.

The original seven-file POC execution pack is not published as a download in this repository.

## Local preview

Serve the `public` directory with any static file server. There is no build step or dependency installation.

## Netlify

The site publishes from `public/`. `netlify.toml` retains a production build hold (`ignore = "exit 0"`). Do not remove that hold without explicit approval. The current client-review URL is a deploy preview, not the production site.
