# Experiment 6: Express.js Server Serving HTML via `fs` Module

## Objective
Create an Express.js server that reads separate HTML files using Node.js's `fs` module and serves them across routes `/`, `/about`, and `/contact` (plus a `404` fallback).

## Routes
- `GET /` — Serves `views/index.html`
- `GET /about` — Serves `views/about.html`
- `GET /contact` — Serves `views/contact.html`

## How to Run
```bash
npm install
npm start
```
Server runs at `http://localhost:3006`.
