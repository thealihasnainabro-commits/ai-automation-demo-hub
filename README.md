# AI Automation Demo Hub

A static, single-page site that lets prospective clients explore how three AI workflows should behave:

- **Riviera**: hospitality voice agent
- **Patientdesk.ai**: dental front desk
- **Locata**: referral and authorization document validation

Each demo has six scripted test cases (four pass, two fail) with filters, expandable details and a step-by-step replay.

**All data and outcomes are synthetic.** There are no live integrations, no tests of the named companies' systems, and no affiliation with or endorsement by them. The site has no forms, API keys or AI calls.

## Technology

Plain HTML, CSS and JavaScript with no build step or dependencies. Archivo is self-hosted. Hosted on Netlify from `public/`.

## Run locally

Serve the `public` folder with any static server:

```bash
npx serve public
```

## Edit the scenarios

All scenarios live in `public/cases.js`. The page renders them, and counts on the result board update automatically. If the total changes, update "18" in `public/index.html`.
