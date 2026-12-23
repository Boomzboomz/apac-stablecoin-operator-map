# APAC Institutional Stablecoin & Tokenised MMF Operator Map

APAC Institutional Stablecoin & Tokenised MMF Operator Map with product comparison and developments log.

A standalone static web page mapping institutional stablecoin and tokenised money market fund operators active in APAC. It compares ten operators on licensing, scale, rails and investor access, charts tokenised Treasury scale, and keeps a filterable log of public developments and news from February 2025 to December 2026, with JSON export.

## Features

- Operator comparison table with inline detail panels.
- Hard filters by category, APAC jurisdiction and access tier, plus keyword search. Filters are pass or fail; nothing is scored, weighted or ranked.
- SVG chart of tokenised Treasury and yield product scale.
- Developments and news log, filterable, with JSON export.
- Sources and methodology footer with links to every cited source.

## Run locally

No build step or dependencies. From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

## Tests

Regression tests use Node's built-in test runner (Node 18+), with no dependencies:

```bash
node --test
```

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content |
| `styles.css` | Layout, components and local font loading |
| `tokens.css` | Shared design tokens (colours, type, spacing) |
| `app.js` | Data, filters and rendering |
| `suite-utils.js` | Shared CSV, URL-state, toast, date and print helpers |
| `tests/` | Regression tests (`node --test`) |
| `fonts/` | Inter and Source Serif 4 (SIL Open Font License), served locally so the page works offline |

## Data and sources

All data is as of **21 Dec 2026** and comes from public sources listed in the "Sources and methodology" section at the bottom of the page. Each source is labelled Official (a regulator, standard-setter or industry body), Issuer (the company concerned) or secondary (trade press, industry guides and data aggregators).

Stablecoin figures are tokens in circulation and fund figures are assets or on-chain value. They measure different things and are not ranked against each other.

## Privacy

The page makes no network requests after loading. It keeps a short activity log of filters and rows shown or opened in your browser's local storage only; the log is never sent anywhere and can be cleared from the page.

## Disclaimer

All data in this repository is public market and regulatory information. It is provided for information only and is not legal, regulatory, tax or investment advice. Rules and figures change; check the cited sources before relying on anything here.
