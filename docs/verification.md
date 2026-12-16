# How Langmail verifies a change

This page describes how the Langmail repositories show that a change works before it is merged and released. It is for the maintainer and for agents deciding what a change needs, and for anyone adding a consumer to the factory. The commands for one repository are in the **Verify** entry of its root `AGENTS.md` (`## Factory`), and the steps an agent follows are in `WORKFLOW.md` (Verify, Review, PR review loop). This page links them and does not repeat them.

## Principles

- **A claim needs a run.** A fix, a finding or an improvement counts once a check failed before the change and passes after it. `security-scan` files only findings whose proof ran, `deliver` proves a security fix with the issue's regression test, and `improve-context` records a red and then a green result for every change to agent context.
- **Test against real servers where the risk is.** Unit tests cover the logic. Where a repository depends on how a CalDAV, WebDAV or JMAP server behaves, its CI also runs tests against a real server that the job starts and throws away.
- **Agents test agent-facing changes.** A change to an MCP tool's name, description, schema or result is checked with an agent eval on `main` and on the branch, in every repository that has one, because unit tests do not show whether an agent still picks the right tool and how many calls it needs.
- **A check that did not run is reported as not run.** The PR description's Verification says what ran and what did not, and a check that did not run is never reported as passed (`WORKFLOW.md`, Ship). What happens to a check the session cannot run is in the Factory section's **Verify** and the `deliver` skill (Build).
- **A red check is fixed in the code.** Nobody deletes, skips or weakens a test, relaxes a lint rule or skips a git hook to get green (`WORKFLOW.md`, Verify; `scion-like-git` skill). Loosening a check is the maintainer's decision.
- **A recurring miss is fixed in the factory.** When a check let a defect through, the skill, workflow or review rule that allowed it changes here, so every repository gets the fix (`AGENTS.md`, Fix the factory).

## The layers a change passes

### 1. Git hooks, before each commit

Most repositories run a pre-commit hook that formats the staged files, scans them for secrets with gitleaks and typechecks or runs the repository's checks, and a `commit-msg` hook that checks the conventional commit message semantic-release computes the version from. The hooks are in each repository's `lefthook.yml` or `.husky/`.

### 2. Verify, run by the agent

The agent runs what the Factory section's **Verify** lists for the change and fixes what fails (`WORKFLOW.md`, Verify). Where a repository has a dev stack, starting it and checking its logs is part of this step.

### 3. CI on every pull request

CI repeats the checks so that nothing depends on a local run, and adds the ones that need a clean machine. Depending on the repository, that means lint and formatting, typecheck, unit tests, unused code, the build, generated files checked against their source, tests against throwaway servers, checks that the packed npm package installs and starts, and formal models such as a TLA+ model of sending. Every consumer of the factory also scans a pull request's commits for secrets with its `secret-scan.yml`. The branch ruleset requires only CI jobs and that secret scan (`docs/github-settings.md`), and the release job runs after the test jobs pass.

### 4. Agent evals, for agent-facing changes

An eval drives `claude -p` against the MCP server, checks the tool calls the agent made and what the server stored, and ends with one `result:` line that names the calls taken. The `deliver` skill (Build) says how to run one, compare `main` with the branch and report the result, and the `mcp-tool-design` skill (Verify with realistic phrasings) says why. Each repository's eval guide says what its evals need and which accounts they may reach.

### 5. Review

Review subagents read the change before the PR opens: one for a size-S change and three otherwise (`WORKFLOW.md`, Review). On the PR, the Claude review from the factory's reusable `review.yml` reads the repository's `REVIEW.md`, which says what counts as Important there and what to always check. It reports nothing CI enforces, and it treats "tests pass" in a PR description as no evidence. The PR review loop then checks each finding against the code and fixes the valid ones, within the limits in `WORKFLOW.md` (PR review loop).

### 6. Gates before merge

- `deploy-steps.yml` fails while a `- [ ] before merge:` step under `## Deploy` is unticked.
- `skills-check.yml` fails when a consumer's copy of a shared skill, `WORKFLOW.md`, `PRIO.md` or `labels.yml` differs from the factory release, or when its `AGENTS.md` lacks a Factory entry.
- A breaking change waits for the maintainer to approve the major release.

## Checks that run on a schedule

- `security-scan` looks for flaws, proves each finding with a failing test and files only proven ones. `security-recheck` proves filed findings again on the current code.
- `improve-context` finds one stale, repeated or contradicting piece of agent context and fixes it test first.
- `reach-audit` checks a public MCP server's repository and directory listings against the distribution standard and files an issue for each gap.

## How the factory verifies itself

The factory's own CI (`.github/workflows/ci.yml`) checks that no shared file names something private to the platform repository (`scripts/leak-check.sh`), tests the labels and reusable workflows (`scripts/*.test.mjs`) and installs the current commit into an empty consumer to check that every skill, `WORKFLOW.md`, `PRIO.md`, `labels.yml` and caller arrives as written. A release reaches the consumers only through a sync PR in each one, which merges once all its checks are green, so the PR here is the only review a change gets (`AGENTS.md`, How a change reaches the repos).
