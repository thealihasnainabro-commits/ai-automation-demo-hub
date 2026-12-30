# AI Automation Demo Hub

A static site presenting 36 authored synthetic scenarios across three proposed AI workflows: Riviera hospitality voice agent (12), Patientdesk dental front desk (12), and Locata referral/document validation (12).

Each scenario preserves the supplied POC fields: id, category, difficulty, input, expected, and risk. The site provides topic and difficulty filters. It does not execute tests, call AI models, or assign pass/fail results.

All scenario data is synthetic. No named company's product was tested, and no live integrations or performance claims are made. The source POC's run_eval.py is preserved unchanged as a keyword-triage aid requiring human review; it is not a pass/fail evaluator.

## Files
- public/index.html, public/styles.css, public/app.js, public/cases.js — website
- public/downloads/all-36-synthetic-scenarios.json — combined scenario records
- public/downloads/*-scenarios.json — per-company records
- public/downloads/original-poc-source/ — original POC source and evidence notes

## Deploy
Static site; publish directory is public. netlify.toml retains a production build hold (ignore = "exit 0"). Do not remove it without explicit approval.
