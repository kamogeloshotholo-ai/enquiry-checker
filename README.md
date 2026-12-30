# Enquiry Checker

Enquiry Checker is a small, deterministic helper for print-shop and signage enquiries. It flags missing item, quantity, sizes and required-by date, then generates only the questions a staff member needs to review. It is designed as a local, fictional-data example for learning and reuse.

**No credentials, dependencies, network requests, AI calls, tracking, customer records or messages are sent.** This public sample is separate from Infinity Enterprise Automations' production Quote Desk.

## Quick start

Requirements: Python 3 for the local browser demo; Node.js 20+ for the tests and module. No package installation needed.

```sh
git clone https://github.com/kamogeloshotholo-ai/enquiry-checker.git
cd enquiry-checker
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). Click **Load fictional sample**. The checker asks for quantity and deadline only. Enter a whole number from 1 to 10,000 and a valid date today or later. **Check enquiry** should report **Ready for review**. Staff still decide whether and how to quote; the tool neither sends a reply nor calculates prices.

## Use the core checker in your own local workflow

```js
import { reviewEnquiry } from './checker.mjs';

const result = reviewEnquiry({
  item: 'Branded T-shirts',
  quantity: '20',
  size: 'S, M and L',
  neededBy: '2027-02-19',
}, '2027-02-01');

console.log(result);
// { state: 'Ready for review', missing: [], draft: null }
```

The second argument is the caller's current calendar date in YYYY-MM-DD. It is explicit so tests remain deterministic. A malformed reference date throws a TypeError.

| Field | Accepted input |
| --- | --- |
| item | String containing at least one non-whitespace, non-format character |
| quantity | Whole number or digits-only string, 1–10,000 (outer whitespace allowed) |
| size | String containing at least one non-whitespace, non-format character |
| neededBy | Valid YYYY-MM-DD, today or later |

The function returns a state, an ordered array of missing field names and either a fixed-question draft or null. Customer-supplied text is never inserted into the generated draft. In the browser, dates use the local calendar.

## Run tests

```sh
node --test checker.test.mjs checker.ui.test.mjs
```

The suite covers valid enquiries, missing fields, invisible-only text, invalid quantities and input types, calendar dates, boundary values and draft privacy. A separate simulated DOM test checks that editing invalidates previous output; it does not replace a real-browser test.

## Project structure

- `checker.mjs`: pure validation and draft generation without I/O.
- `checker.test.mjs`: executable Node.js unit tests.
- `checker.ui.test.mjs`: simulated form-event regression test.
- `index.html`: accessible local browser sample; no external dependencies.
- `CONTRIBUTING.md`: how to report or fix an issue safely.

## Contribute

Try a fictional enquiry and share a reproducible bug report or suggestion in GitHub Issues. Please use fabricated examples only and do not include customer details, business secrets, credentials or private production code. See [CONTRIBUTING.md](CONTRIBUTING.md) for the test and review workflow.

This example is not a full CRM, quote calculator, live AI receptionist or production customer system. It has no verified adoption or customer performance claims.

## Licence

This repository is licensed under the [MIT License](LICENSE). The licence covers the public Enquiry Checker source and documentation, not separate private Quote Desk software or assets.
