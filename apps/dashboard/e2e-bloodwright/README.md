# Bloodwright tests

Browser tests of the dashboard and the sites it publishes, written in [Blood](https://github.com/anomalyco/blood)
with [Bloodwright](https://github.com/collective-sw/bloodwright). They run next to the Playwright specs in
[`../e2e`](../e2e) and do not replace them. In CI they have a workflow of their own,
[`bloodwright-e2e.yml`](../../../.github/workflows/bloodwright-e2e.yml).

| File | What it covers | Playwright spec with the same coverage |
|---|---|---|
| `auth_tests.blood` | Consent and field checks on sign-up, a wrong password, a returning user, a signed-out visitor | `auth-returning` |
| `sites_tests.blood` | Deploying a folder, a private site against a public one, deleting a site, keeping organizations apart | `deploy` |
| `single_file_tests.blood` | One `.jsx`, `.tsx`, `.html`, `.md`, `.csv` or `.mmd` file as a site, and a build that fails | `single-file-deploy` |
| `sdk_tests.blood` | The TypeScript SDK with an API key, through `sdk-deploy.mjs` | `sdk-deploy` |
| `oauth_tests.blood` | OAuth metadata, client registration and scopes | `oauth` |
| `invitation_tests.blood` | The secret in the link of a project invitation | `shared-invitation` |
| `organization_tests.blood` | An API key from creation to revocation, inviting a member and cancelling it | |
| `rooms_tests.blood` | Project rooms: finding the way, pickers, comments, proposals, late answers of the server | `room-directory`, `room-controls`, `room-comments` |

`app.blood` has what they share. The tests of a run share one account, and each makes its own sites in it. When
you change a Playwright spec, change its counterpart here too.

## Run

You need Blood 0.0.23, the Bloodwright 0.1.0 test runner and Chrome, on Linux or macOS. Bloodwright's
[getting started guide](https://github.com/collective-sw/bloodwright/blob/main/docs/getting-started.md) says
how to install them. The SDK and room tests also need Node, `pnpm install` and a built SDK
(`pnpm --filter @dropway/sdk build`). In this folder:

```sh
export BLOODWRIGHT_CHROME=/path/to/chrome-headless-shell
blood pkg fetch
bloodwright-test                          # against the running stack, see CLAUDE.md
bloodwright-test -c rooms.config.json     # the rooms, on a `next dev` that it starts itself
```

- `bloodwright-test show-report` opens the report of the last run. A failed test leaves a screenshot and a
  trace in `test-results/`.
- Use `bloodwright-test` and not `blood test`: the shared account and the config files need the runner.
- OAuth clients can be registered 5 times an hour from one address, and a run registers 2. After two runs in an
  hour, restart the `dashboard` container to begin anew.
