# Contributing to AgentZuno

You can help by testing a workflow or integration, improving a setup guide, or submitting a focused fix.

## Help test

Use the [getting started guide](docs/getting-started.md) to set up a disposable installation with fictional records. Use dedicated test accounts and mailboxes when connecting an external service.

- **Core app:** Submit a sample request, then verify that the requester can find it and the assigned agent can pick it up. Note which roles and database engine you used.
- **Integrations:** Pick one documented connection and try its setup and one supported action end to end. Record which provider and action you tested, and where setup, receipt, or delivery succeeded or stopped. Some connections still need live validation. [Integration guide](docs/integrations.md)
- **Documentation:** Follow a setup guide from a fresh installation and flag unclear steps, missing prerequisites, or outdated instructions.

Search [existing issues](https://github.com/danthedevman/agentzuno/issues) before opening one. Add your findings to an existing issue if it covers the same scenario. Otherwise, use the [GitHub issue chooser](https://github.com/danthedevman/agentzuno/issues/new/choose) to report a bug or share a test result, including a successful run. Include the commit or version, environment, steps, and expected and observed results.

Keep credentials, private workspace data, and personal information out of reports, screenshots, logs, and fixtures. Use the private reporting process for suspected vulnerabilities. [Security reporting](SECURITY.md)

## Submit a change

1. Fork the repository and create a branch for one change. For a larger change, open an issue first so the scope can be discussed.
2. Follow the [local development guide](docs/local-development.md) and [repository conventions](AGENTS.md). Use the [roles guide](docs/roles-and-features.md) if your change affects permissions.
3. Add behavioral tests when behavior changes. Run the checks below and the API or browser checks relevant to your change. For storage or security changes, verify against both MongoDB and PostgreSQL using disposable services. [Testing guide](docs/testing.md)
4. Open a pull request against the upstream repository. Explain what changed and how you verified it. Include desktop and mobile screenshots for relevant UI changes and identify any checks you skipped.

```sh
npm run format
npm run format:check
npm run build
npm run test:ui
git diff --check
```

AI-assisted contributions are welcome. Review the generated code, understand its behavior, and test it before submitting.
