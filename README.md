# Enquiry Checker

A small portfolio example for a print shop. It checks a fictional enquiry for four details (item, quantity, sizes and date). If something is missing, it drafts only the necessary questions for a staff member to review. It does not send messages or calculate prices.

## Try it locally

Clone or download the repository, then run from its root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000) and click **Load fictional sample**. The sample asks for quantity and deadline only. Enter a whole number from 1 to 10,000 and a date that is not in the past, then click **Check enquiry**. It should now say **Ready for review**.

## Test the rules

Requires Node.js 20 or newer. No install or credentials needed.

```sh
node --test checker.test.mjs
```

- `checker.mjs`: validation and draft generation, with no network access or side effects.
- `checker.test.mjs`: normal, missing, malformed and private-input cases.
- `index.html`: a browser UI that uses the same rules; no tracking, storage or external dependencies.

This is a standalone demo, not Infinity's production Quote Desk and not customer evidence. Use fictional information only. The checks are deterministic so staff can see why an enquiry was flagged.
