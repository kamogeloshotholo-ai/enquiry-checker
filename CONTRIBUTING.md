# Contributing to Enquiry Checker

Thank you for helping improve this small, local example. Contributions should help make quote-enquiry validation reliable, understandable and safe.

## Report a bug or suggest an improvement

Open an issue and include:

1. A short summary of the behaviour.
2. Your Node.js version or browser.
3. Steps to reproduce, using fictional values only.
4. What you expected and what actually happened.

Do not share actual customer enquiries, names, addresses, emails, phone numbers, credentials, private Quote Desk code or security-sensitive details.

## Propose a change

1. Fork or clone this public repository under its MIT licence.
2. Create a branch for one focused change.
3. If changing validation behaviour, add a failing test first.
4. Run `node --test checker.test.mjs checker.ui.test.mjs` and verify every test passes.
5. Explain the observed behaviour, fix, test result and any limitations in a pull request.

Keep the module dependency-free and free of network calls, storage, tracking and outbound messages. Do not remove the staff-review boundary or introduce customer-specific pricing. Keep actual production integrations and private code separate.

The maintainer will review issues and pull requests as capacity allows; no response time or acceptance is guaranteed.
