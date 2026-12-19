# Contributing to BURGBERI

Thanks for considering a contribution.

## Before you start

1. Check existing issues and pull requests to avoid duplicate work.
2. For a substantial change, open an issue first to discuss the proposed approach.
3. Do not include real customer records, credentials, API tokens, production database exports, or private business information.

## Development setup

The application source is in `repo/BurgBeri/`.

```bash
cd repo/BurgBeri
npm ci
```

Create a local `.env` file based on `.env.example`, configure a disposable PostgreSQL database, and apply the schema:

```bash
npm run db:push
npm run dev
```

Never use a production database for local development or verification.

## Making changes

- Keep changes focused and explain the user-visible or operational impact.
- Follow the existing TypeScript and React patterns.
- Validate API input on the server; do not rely on client-side validation alone.
- Avoid logging passwords, session identifiers, tokens, customer details, or response bodies containing personal data.
- Keep secrets out of source control and examples.
- Update the README when setup steps, environment variables, or features change.

## Checks

Before opening a pull request, run:

```bash
npm run check
npm run build
```

If a change affects database behavior, test it against a disposable database and describe the migration or schema impact. The repository does not currently provide a complete automated integration test suite, so include manual verification steps where appropriate.

## Pull requests

A useful pull request includes:

- A concise summary of the problem and solution.
- Related issue links, if any.
- Screenshots for visible UI changes.
- Commands executed and their results.
- Database or environment changes.
- Known limitations and follow-up work.

Keep pull requests small enough to review. Do not claim checks passed unless you ran them and can provide the result.

## Commit messages

Use clear, action-oriented messages. A lightweight convention is encouraged:

- `feat: add order filtering`
- `fix: validate checkout input`
- `docs: clarify local setup`
- `chore: update development tooling`

By contributing, you confirm that you have the right to submit the code and related materials under the project's applicable licensing terms. Contributions to the original project code and documentation are intended to be distributed under the MIT License in `LICENSE`. Third-party materials remain subject to their own terms; do not submit material you do not have permission to contribute.
